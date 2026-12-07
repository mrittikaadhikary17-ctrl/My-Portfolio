// // import { getMessagesCollection } from '../config/db.js';

// // const rateLimitWindowMs = 15 * 60 * 1000;
// // const maxContactAttempts = 8;
// // const maxTrackedAddresses = 5000;
// // const attemptsByAddress = new Map();
// // const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// // export class ContactInputError extends Error {
// //     constructor(message) {
// //         super(message);
// //         this.name = 'ContactInputError';
// //         this.statusCode = 400;
// //     }
// // }

// // function cleanText(value) {
// //     return value
// //         .replace(/\r\n?/g, '\n')
// //         .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
// //         .trim();
// // }

// // function optionalText(value, fieldName, maxLength) {
// //     if (value === undefined || value === null || value === '') return '';
// //     if (typeof value !== 'string') {
// //         throw new ContactInputError(`${fieldName} must be text.`);
// //     }

// //     const cleaned = cleanText(value);
// //     if (cleaned.length > maxLength) {
// //         throw new ContactInputError(`${fieldName} is too long.`);
// //     }
// //     return cleaned;
// // }

// // function optionalProfileUrl(value, fieldName) {
// //     const cleaned = optionalText(value, fieldName, 2048);
// //     if (!cleaned) return null;

// //     let url;
// //     try {
// //         url = new URL(cleaned);
// //     } catch {
// //         throw new ContactInputError(`${fieldName} must be a valid URL.`);
// //     }

// //     if (url.protocol !== 'http:' && url.protocol !== 'https:') {
// //         throw new ContactInputError(`${fieldName} must use HTTP or HTTPS.`);
// //     }
// //     return url.href;
// // }

// // export function validateContactPayload(payload) {
// //     if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
// //         throw new ContactInputError('A JSON object is required.');
// //     }

// //     if (payload.website !== undefined && typeof payload.website !== 'string') {
// //         throw new ContactInputError('Invalid submission.');
// //     }
// //     if (payload.website?.trim()) {
// //         throw new ContactInputError('Invalid submission.');
// //     }

// //     const name = optionalText(payload.name, 'Name', 100).replace(/\s+/g, ' ');
// //     const email = optionalText(payload.email, 'Email', 254).toLowerCase();
// //     const subject = optionalText(payload.subject, 'Subject', 200).replace(/\s+/g, ' ');
// //     const message = optionalText(payload.message, 'Message', 500);

// //     if (!name) throw new ContactInputError('Name is required.');
// //     if (!email) throw new ContactInputError('Email is required.');
// //     if (!emailPattern.test(email)) throw new ContactInputError('Enter a valid email address.');
// //     if (!message) throw new ContactInputError('Message is required.');

// //     return {
// //         name,
// //         email,
// //         subject: subject || null,
// //         github: optionalProfileUrl(payload.github, 'GitHub profile'),
// //         linkedin: optionalProfileUrl(payload.linkedin, 'LinkedIn profile'),
// //         message
// //     };
// // }

// // export function consumeContactAttempt(address, now = Date.now()) {
// //     for (const [key, record] of attemptsByAddress) {
// //         if (record.expiresAt <= now) attemptsByAddress.delete(key);
// //     }

// //     const key = address || 'unknown';
// //     let record = attemptsByAddress.get(key);
// //     if (!record) {
// //         if (attemptsByAddress.size >= maxTrackedAddresses) {
// //             const oldestAddress = attemptsByAddress.keys().next().value;
// //             if (oldestAddress) attemptsByAddress.delete(oldestAddress);
// //         }
// //         record = { count: 0, expiresAt: now + rateLimitWindowMs };
// //         attemptsByAddress.set(key, record);
// //     }

// //     if (record.count >= maxContactAttempts) {
// //         return Math.max(1, Math.ceil((record.expiresAt - now) / 1000));
// //     }

// //     record.count += 1;
// //     return 0;
// // }

// // export async function saveContactMessage(contact) {
// //     const submittedAt = new Date();
// //     const collection = await getMessagesCollection();
// //     const result = await collection.insertOne({
// //         ...contact,
// //         submittedAt
// //     });

// //     return {
// //         id: result.insertedId.toString(),
// //         submittedAt
// //     };
// // }



// // // export async function sendEmailNotification(contact) {
// // //     const apiUrl = process.env.EMAIL_API_URL?.trim();
// // //     const apiKey = process.env.EMAIL_API_KEY?.trim();
// // //     const from = process.env.EMAIL_FROM?.trim();
// // //     const recipient = process.env.NOTIFICATION_EMAIL?.trim();
// // //     const configuredValues = [apiUrl, apiKey, from, recipient];

// // //     if (configuredValues.some(Boolean) && configuredValues.some((value) => !value)) {
// // //         console.warn('Email notification is partially configured and was skipped.');
// // //         return 'not_configured';
// // //     }
// // //     if (!configuredValues.every(Boolean)) return 'not_configured';

// // //     try {
// // //         const endpoint = new URL(apiUrl);
// // //         if (endpoint.protocol !== 'https:' && !['localhost', '127.0.0.1'].includes(endpoint.hostname)) {
// // //             throw new Error('Email API must use HTTPS.');
// // //         }

// // //         const text = [
// // //             `Name: ${contact.name}`,
// // //             `Email: ${contact.email}`,
// // //             ...(contact.github ? [`GitHub: ${contact.github}`] : []),
// // //             ...(contact.linkedin ? [`LinkedIn: ${contact.linkedin}`] : []),
// // //             ...(contact.subject ? [`Subject: ${contact.subject}`] : []),
// // //             '',
// // //             contact.message
// // //         ].join('\n');

// // //         const response = await fetch(endpoint, {
// // //             method: 'POST',
// // //             headers: {
// // //                 Authorization: `Bearer ${apiKey}`,
// // //                 'Content-Type': 'application/json'
// // //             },
// // //             body: JSON.stringify({
// // //                 from,
// // //                 to: [recipient],
// // //                 reply_to: contact.email,
// // //                 subject: contact.subject || `Portfolio contact from ${contact.name}`,
// // //                 text
// // //             }),
// // //             signal: AbortSignal.timeout(8000)
// // //         });

// // //         if (!response.ok) {
// // //             console.error(`Email notification failed after save (HTTP ${response.status}).`);
// // //             return 'failed';
// // //         }
// // //         return 'sent';
// // //     } catch (error) {
// // //         console.error('Email notification failed after save:', error.name || 'UnknownError');
// // //         return 'failed';
// // //     }
// // // }


// // export async function sendEmailNotification(contact) {
// //     const apiKey = process.env.RESEND_API_KEY?.trim();
// //     const recipient = process.env.NOTIFICATION_EMAIL?.trim();
// //     const from = process.env.EMAIL_FROM?.trim();

// //     if (!apiKey || !recipient || !from) {
// //         console.warn('Resend email notification is not configured.');
// //         return 'not_configured';
// //     }

// //     try {
// //         const { Resend } = await import('resend');
// //         const resend = new Resend(apiKey);

// //         const text = [
// //             `Name: ${contact.name}`,
// //             `Email: ${contact.email}`,
// //             ...(contact.github ? [`GitHub: ${contact.github}`] : []),
// //             ...(contact.linkedin ? [`LinkedIn: ${contact.linkedin}`] : []),
// //             ...(contact.subject ? [`Subject: ${contact.subject}`] : []),
// //             '',
// //             contact.message
// //         ].join('\n');

// //         const { error } = await resend.emails.send({
// //             from,
// //             to: [recipient],
// //             replyTo: contact.email,
// //             subject: contact.subject || `Portfolio contact from ${contact.name}`,
// //             text
// //         });

// //         if (error) {
// //             console.error('Resend notification failed:', error.message);
// //             return 'failed';
// //         }

// //         return 'sent';
// //     } catch (error) {
// //         console.error('Resend notification failed:', error.name || 'UnknownError');
// //         return 'failed';
// //     }
// // }


// (() => {
//     const form = document.querySelector('.contact-form');
//     if (!(form instanceof HTMLFormElement)) return;

//     const submitButton = form.querySelector('button[type="submit"]');
//     if (!(submitButton instanceof HTMLButtonElement)) {
//         console.error('Contact form submit button was not found.');
//         return;
//     }

//     const apiBaseUrl =
//         document.querySelector('meta[name="contact-api-url"]')?.content.trim()
//         || 'http://localhost:3000';

//     const originalButtonText = submitButton.textContent;
//     let isSubmitting = false;

//     const status = document.createElement('p');
//     status.className = 'contact-form-status';
//     status.hidden = true;
//     status.setAttribute('role', 'status');
//     status.setAttribute('aria-live', 'polite');
//     submitButton.insertAdjacentElement('afterend', status);

//     const honeypot = document.createElement('input');
//     honeypot.type = 'text';
//     honeypot.name = 'website';
//     honeypot.autocomplete = 'off';
//     honeypot.tabIndex = -1;
//     honeypot.setAttribute('aria-hidden', 'true');
//     honeypot.style.cssText =
//         'position:absolute;left:-10000px;width:1px;height:1px;opacity:0;';
//     form.append(honeypot);

//     function showStatus(state, message) {
//         status.dataset.state = state;
//         status.textContent = message;
//         status.setAttribute('role', state === 'error' ? 'alert' : 'status');
//         status.hidden = false;
//     }

//     form.addEventListener('submit', async (event) => {
//         event.preventDefault();

//         if (isSubmitting) return;
//         if (!form.reportValidity()) return;

//         // Launch the flying owl without interrupting form submission.
//         try {
//             window.playContactOwlAnimation?.(submitButton);
//         } catch (animationError) {
//             console.error('Owl animation failed.', animationError);
//         }

//         isSubmitting = true;
//         submitButton.disabled = true;
//         submitButton.setAttribute('aria-busy', 'true');
//         submitButton.textContent = 'Sending...';
//         status.hidden = true;

//         try {
//             const endpoint = new URL('/api/contact', apiBaseUrl);
//             const payload = Object.fromEntries(new FormData(form).entries());

//             const response = await fetch(endpoint, {
//                 method: 'POST',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify(payload)
//             });

//             let result;

//             try {
//                 result = await response.json();
//             } catch {
//                 throw new Error(
//                     'The contact service returned an invalid response.'
//                 );
//             }

//             if (!response.ok) {
//                 throw new Error(
//                     result.error || 'Your message could not be sent. Please try again.'
//                 );
//             }

//             form.reset();
//             showStatus(
//                 'success',
//                 result.message || 'Your message was sent successfully.'
//             );

//         } catch (error) {
//             console.error('Contact form submission failed.', error);

//             showStatus(
//                 'error',
//                 error instanceof Error
//                     ? error.message
//                     : 'Your message could not be sent. Please try again.'
//             );

//         } finally {
//             isSubmitting = false;
//             submitButton.disabled = false;
//             submitButton.removeAttribute('aria-busy');
//             submitButton.textContent = originalButtonText;
//         }
//     });
// })();


import { getMessagesCollection } from '../config/db.js';

// Rate limiting
const rateLimitWindowMs = 15 * 60 * 1000;
const maxContactAttempts = 8;
const maxTrackedAddresses = 5000;
const attemptsByAddress = new Map();

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Custom validation error
export class ContactInputError extends Error {
    constructor(message) {
        super(message);
        this.name = 'ContactInputError';
        this.statusCode = 400;
    }
}

// Clean user input
function cleanText(value) {
    return value
        .replace(/\r\n?/g, '\n')
        .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
        .trim();
}

// Validate optional text fields
function optionalText(value, fieldName, maxLength) {
    if (value === undefined || value === null || value === '') return '';

    if (typeof value !== 'string') {
        throw new ContactInputError(`${fieldName} must be text.`);
    }

    const cleaned = cleanText(value);

    if (cleaned.length > maxLength) {
        throw new ContactInputError(`${fieldName} is too long.`);
    }

    return cleaned;
}

// Validate GitHub and LinkedIn URLs
function optionalProfileUrl(value, fieldName) {
    const cleaned = optionalText(value, fieldName, 2048);

    if (!cleaned) return null;

    let url;

    try {
        url = new URL(cleaned);
    } catch {
        throw new ContactInputError(`${fieldName} must be a valid URL.`);
    }

    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
        throw new ContactInputError(`${fieldName} must use HTTP or HTTPS.`);
    }

    return url.href;
}

// Validate the submitted contact form
export function validateContactPayload(payload) {
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
        throw new ContactInputError('A JSON object is required.');
    }

    // Honeypot spam protection
    if (payload.website !== undefined && typeof payload.website !== 'string') {
        throw new ContactInputError('Invalid submission.');
    }

    if (payload.website?.trim()) {
        throw new ContactInputError('Invalid submission.');
    }

    const name = optionalText(payload.name, 'Name', 100)
        .replace(/\s+/g, ' ');

    const email = optionalText(payload.email, 'Email', 254)
        .toLowerCase();

    const subject = optionalText(payload.subject, 'Subject', 200)
        .replace(/\s+/g, ' ');

    const message = optionalText(payload.message, 'Message', 500);

    if (!name) {
        throw new ContactInputError('Name is required.');
    }

    if (!email) {
        throw new ContactInputError('Email is required.');
    }

    if (!emailPattern.test(email)) {
        throw new ContactInputError('Enter a valid email address.');
    }

    if (!message) {
        throw new ContactInputError('Message is required.');
    }

    return {
        name,
        email,
        subject: subject || null,
        github: optionalProfileUrl(payload.github, 'GitHub profile'),
        linkedin: optionalProfileUrl(payload.linkedin, 'LinkedIn profile'),
        message
    };
}

// Limit repeated submissions from the same IP address
export function consumeContactAttempt(address, now = Date.now()) {
    for (const [key, record] of attemptsByAddress) {
        if (record.expiresAt <= now) {
            attemptsByAddress.delete(key);
        }
    }

    const key = address || 'unknown';

    let record = attemptsByAddress.get(key);

    if (!record) {
        if (attemptsByAddress.size >= maxTrackedAddresses) {
            const oldestAddress = attemptsByAddress.keys().next().value;

            if (oldestAddress) {
                attemptsByAddress.delete(oldestAddress);
            }
        }

        record = {
            count: 0,
            expiresAt: now + rateLimitWindowMs
        };

        attemptsByAddress.set(key, record);
    }

    if (record.count >= maxContactAttempts) {
        return Math.max(
            1,
            Math.ceil((record.expiresAt - now) / 1000)
        );
    }

    record.count += 1;

    return 0;
}

// Save contact message to MongoDB
export async function saveContactMessage(contact) {
    const submittedAt = new Date();

    const collection = await getMessagesCollection();

    const result = await collection.insertOne({
        ...contact,
        submittedAt
    });

    return {
        id: result.insertedId.toString(),
        submittedAt
    };
}

// Send email notification using Resend
export async function sendEmailNotification(contact) {
    const apiKey = process.env.RESEND_API_KEY?.trim();
    const recipient = process.env.NOTIFICATION_EMAIL?.trim();
    const from = process.env.EMAIL_FROM?.trim();

    if (!apiKey || !recipient || !from) {
        console.warn('Resend email notification is not configured.');
        return 'not_configured';
    }

    try {
        const { Resend } = await import('resend');

        const resend = new Resend(apiKey);

        const text = [
            `Name: ${contact.name}`,
            `Email: ${contact.email}`,
            ...(contact.github ? [`GitHub: ${contact.github}`] : []),
            ...(contact.linkedin ? [`LinkedIn: ${contact.linkedin}`] : []),
            ...(contact.subject ? [`Subject: ${contact.subject}`] : []),
            '',
            contact.message
        ].join('\n');

        const { error } = await resend.emails.send({
            from,
            to: [recipient],
            replyTo: contact.email,
            subject: contact.subject || `Portfolio contact from ${contact.name}`,
            text
        });

        if (error) {
            console.error('Resend notification failed:', error.message);
            return 'failed';
        }

        return 'sent';

    } catch (error) {
        console.error(
            'Resend notification failed:',
            error.name || 'UnknownError'
        );

        return 'failed';
    }
}
