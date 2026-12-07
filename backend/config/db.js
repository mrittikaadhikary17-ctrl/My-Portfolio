import { MongoClient } from 'mongodb';

let client;
let connectionAttempt;

export async function getMessagesCollection() {
    const uri = process.env.MONGODB_URI?.trim();
    const databaseName = process.env.DATABASE_NAME?.trim();

    if (!uri || !databaseName) {
        throw new Error('MongoDB configuration is incomplete.');
    }

    if (!client) {
        client = new MongoClient(uri, {
            appName: 'hp-portfolio-contact-api',
            connectTimeoutMS: 5000,
            serverSelectionTimeoutMS: 5000
        });
    }

    if (!connectionAttempt) {
        connectionAttempt = client.connect().catch((error) => {
            connectionAttempt = undefined;
            throw error;
        });
    }

    await connectionAttempt;
    return client.db(databaseName).collection('messages');
}

export async function isMongoConnected() {
    if (!client || !connectionAttempt) return false;

    try {
        await connectionAttempt;
        const databaseName = process.env.DATABASE_NAME?.trim();
        if (!databaseName) return false;

        await client.db(databaseName).command({ ping: 1 });
        return true;
    } catch (error) {
        console.error('MongoDB health check failed:', error.name || 'UnknownError');
        return false;
    }
}

export async function closeMongoConnection() {
    if (!client) return;

    const activeClient = client;
    client = undefined;
    connectionAttempt = undefined;
    await activeClient.close();
}
