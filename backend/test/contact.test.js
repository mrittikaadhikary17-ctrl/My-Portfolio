import assert from 'node:assert/strict';
import test from 'node:test';
import {
    ContactInputError,
    consumeContactAttempt,
    sendEmailNotification,
    validateContactPayload
} from '../controllers/contactController.js';

const validPayload = {
    name: '  Mrittika   Adhikary ',
    email: 'Mrittika@example.com',
    github: 'https://github.com/example',
    linkedin: '',
    message: 'Hello\r\nPortfolio!'
};

test('validates and normalizes existing contact form fields', () => {
    assert.deepEqual(validateContactPayload(validPayload), {
        name: 'Mrittika Adhikary',
        email: 'mrittika@example.com',
        subject: null,
        github: 'https://github.com/example',
        linkedin: null,
        message: 'Hello\nPortfolio!'
    });
});

test('rejects missing required fields and malformed email addresses', () => {
    assert.throws(
        () => validateContactPayload({ ...validPayload, email: 'not-an-email' }),
        ContactInputError
    );
    assert.throws(
        () => validateContactPayload({ ...validPayload, message: ' \n ' }),
        ContactInputError
    );
});

test('rejects honeypot submissions and non-web profile URLs', () => {
    assert.throws(
        () => validateContactPayload({ ...validPayload, website: 'spam.example' }),
        ContactInputError
    );
    assert.throws(
        () => validateContactPayload({ ...validPayload, github: 'javascript:alert(1)' }),
        ContactInputError
    );
});

test('honors the per-address submission limit', () => {
    const address = `test-${Date.now()}`;
    for (let attempt = 0; attempt < 8; attempt += 1) {
        assert.equal(consumeContactAttempt(address), 0);
    }
    assert.ok(consumeContactAttempt(address) > 0);
});

test('leaves optional email notifications disabled when no provider is configured', async () => {
    const savedValues = {
        EMAIL_API_URL: process.env.EMAIL_API_URL,
        EMAIL_API_KEY: process.env.EMAIL_API_KEY,
        EMAIL_FROM: process.env.EMAIL_FROM,
        NOTIFICATION_EMAIL: process.env.NOTIFICATION_EMAIL
    };

    delete process.env.EMAIL_API_URL;
    delete process.env.EMAIL_API_KEY;
    delete process.env.EMAIL_FROM;
    delete process.env.NOTIFICATION_EMAIL;

    try {
        assert.equal(await sendEmailNotification(validPayload), 'not_configured');
    } finally {
        for (const [key, value] of Object.entries(savedValues)) {
            if (value === undefined) delete process.env[key];
            else process.env[key] = value;
        }
    }
});
