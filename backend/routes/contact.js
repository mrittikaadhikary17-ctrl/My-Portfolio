import {
    consumeContactAttempt,
    ContactInputError,
    saveContactMessage,
    sendEmailNotification,
    validateContactPayload
} from '../controllers/contactController.js';

const maxRequestBytes = 8 * 1024;

export class ContactRequestError extends Error {
    constructor(statusCode, message) {
        super(message);
        this.name = 'ContactRequestError';
        this.statusCode = statusCode;
    }
}

export function sendJson(response, statusCode, payload) {
    if (response.writableEnded) return;

    const body = JSON.stringify(payload);
    response.writeHead(statusCode, {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': Buffer.byteLength(body)
    });
    response.end(body);
}

async function readJsonBody(request) {
    const contentType = request.headers['content-type'] || '';
    if (!/^application\/json(?:\s*;|$)/i.test(contentType)) {
        request.resume();
        throw new ContactRequestError(415, 'Content-Type must be application/json.');
    }

    const declaredLength = Number(request.headers['content-length']);
    if (Number.isFinite(declaredLength) && declaredLength > maxRequestBytes) {
        request.resume();
        throw new ContactRequestError(413, 'Request body is too large.');
    }

    const chunks = [];
    let size = 0;
    let tooLarge = false;

    for await (const chunk of request) {
        size += chunk.length;
        if (size > maxRequestBytes) {
            tooLarge = true;
            chunks.length = 0;
            continue;
        }
        if (!tooLarge) chunks.push(chunk);
    }

    if (tooLarge) throw new ContactRequestError(413, 'Request body is too large.');
    if (size === 0) throw new ContactRequestError(400, 'A JSON request body is required.');

    try {
        return JSON.parse(Buffer.concat(chunks).toString('utf8'));
    } catch {
        throw new ContactRequestError(400, 'Request body must contain valid JSON.');
    }
}

export async function handleContactPost(request, response) {
    const retryAfter = consumeContactAttempt(request.socket.remoteAddress);
    if (retryAfter > 0) {
        response.setHeader('Retry-After', String(retryAfter));
        throw new ContactRequestError(429, 'Too many submissions. Please try again later.');
    }

    const payload = await readJsonBody(request);
    let contact;
    try {
        contact = validateContactPayload(payload);
    } catch (error) {
        if (error instanceof ContactInputError) {
            throw new ContactRequestError(error.statusCode, error.message);
        }
        throw error;
    }

    const savedMessage = await saveContactMessage(contact);
    const emailNotification = await sendEmailNotification(contact);

    sendJson(response, 201, {
        success: true,
        message: 'Your message has been sent successfully!',
        id: savedMessage.id,
        submittedAt: savedMessage.submittedAt.toISOString(),
        emailNotification
    });
}
