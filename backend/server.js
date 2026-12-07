import { createServer } from 'node:http';
import { closeMongoConnection, getMessagesCollection, isMongoConnected } from './config/db.js';
import { ContactRequestError, handleContactPost, sendJson } from './routes/contact.js';

const port = Number(process.env.PORT || 3000);
const allowedOrigins = new Set(
    (process.env.ALLOWED_ORIGINS || '')
        .split(',')
        .map((origin) => origin.trim())
        .filter(Boolean)
        .map(normalizeOrigin)
);

function normalizeOrigin(value) {
    let url;
    try {
        url = new URL(value);
    } catch {
        throw new Error('ALLOWED_ORIGINS must contain valid origins.');
    }

    if (
        (url.protocol !== 'http:' && url.protocol !== 'https:')
        || url.username
        || url.password
        || url.pathname !== '/'
        || url.search
        || url.hash
    ) {
        throw new Error('ALLOWED_ORIGINS entries must be HTTP(S) origins without paths.');
    }

    return url.origin;
}

function applySecurityHeaders(response) {
    response.setHeader('X-Content-Type-Options', 'nosniff');
    response.setHeader('X-Frame-Options', 'DENY');
    response.setHeader('Referrer-Policy', 'no-referrer');
    response.setHeader('Cache-Control', 'no-store');
    response.setHeader('Vary', 'Origin');
}

function applyCors(request, response) {
    const origin = request.headers.origin;
    if (!origin) return true;

    let normalizedOrigin;
    try {
        normalizedOrigin = new URL(origin).origin;
    } catch {
        return false;
    }

    if (!allowedOrigins.has(normalizedOrigin)) return false;

    response.setHeader('Access-Control-Allow-Origin', normalizedOrigin);
    response.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    response.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    response.setHeader('Access-Control-Max-Age', '600');
    return true;
}

async function handleRequest(request, response) {
    applySecurityHeaders(response);

    const pathname = new URL(request.url || '/', 'http://localhost').pathname;
    if (!applyCors(request, response)) {
        sendJson(response, 403, { error: 'Origin is not allowed.' });
        return;
    }

    if (request.method === 'OPTIONS' && ['/api/contact', '/api/health'].includes(pathname)) {
        response.writeHead(204);
        response.end();
        return;
    }

    if (request.method === 'GET' && pathname === '/api/health') {
        const databaseConnected = await isMongoConnected();
        sendJson(response, databaseConnected ? 200 : 503, {
            server: 'running',
            database: databaseConnected ? 'connected' : 'disconnected'
        });
        return;
    }

    if (request.method === 'POST' && pathname === '/api/contact') {
        try {
            await handleContactPost(request, response);
        } catch (error) {
            if (error instanceof ContactRequestError) {
                sendJson(response, error.statusCode, { error: error.message });
                return;
            }

            console.error('Contact message could not be saved:', error.name || 'UnknownError');
            sendJson(response, 503, { error: 'Unable to send your message right now. Please try again later.' });
        }
        return;
    }

    if (pathname === '/api/contact' || pathname === '/api/health') {
        response.setHeader('Allow', pathname === '/api/contact' ? 'POST, OPTIONS' : 'GET, OPTIONS');
        sendJson(response, 405, { error: 'Method not allowed.' });
        return;
    }

    sendJson(response, 404, { error: 'Not found.' });
}

if (!Number.isInteger(port) || port < 1 || port > 65535) {
    console.error('PORT must be an integer between 1 and 65535.');
    process.exit(1);
}

const server = createServer((request, response) => {
    void handleRequest(request, response).catch((error) => {
        console.error('Unhandled API request error:', error.name || 'UnknownError');
        if (!response.headersSent) {
            sendJson(response, 500, { error: 'An unexpected server error occurred.' });
        } else {
            response.destroy();
        }
    });
});

server.requestTimeout = 10_000;
server.headersTimeout = 12_000;
server.keepAliveTimeout = 5_000;

server.listen(port, () => {
    console.log(`Contact API listening on port ${port}.`);
    void getMessagesCollection()
        .then(() => console.log('MongoDB connection is ready.'))
        .catch(() => console.error('MongoDB is unavailable. Configure MONGODB_URI and DATABASE_NAME.'));
});

async function shutdown(signal) {
    console.log(`Received ${signal}; shutting down.`);
    server.close(async () => {
        try {
            await closeMongoConnection();
        } catch (error) {
            console.error('MongoDB shutdown failed:', error.name || 'UnknownError');
        }
    });
}

process.on('SIGINT', () => void shutdown('SIGINT'));
process.on('SIGTERM', () => void shutdown('SIGTERM'));
