(() => {
    const form = document.querySelector('.contact-form');
    if (!(form instanceof HTMLFormElement)) return;

    const submitButton = form.querySelector('button[type="submit"]');
    if (!(submitButton instanceof HTMLButtonElement)) {
        console.error('Contact form submit button was not found.');
        return;
    }

    const apiBaseUrl = document.querySelector('meta[name="contact-api-url"]')?.content.trim()
        || 'http://localhost:3000';
    const originalButtonText = submitButton.textContent;
    const sendingLabel = 'Sending your owl...';
    const sentLabel = 'Send Another Owl';
    let isSubmitting = false;
    let hasSent = false;

    const status = document.createElement('p');
    status.className = 'contact-form-status';
    status.hidden = true;
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    submitButton.insertAdjacentElement('afterend', status);

    const honeypot = document.createElement('input');
    honeypot.type = 'text';
    honeypot.name = 'website';
    honeypot.autocomplete = 'off';
    honeypot.tabIndex = -1;
    honeypot.setAttribute('aria-hidden', 'true');
    honeypot.style.cssText = 'position:absolute;left:-10000px;width:1px;height:1px;opacity:0;';
    form.append(honeypot);

    function showStatus(state, message) {
        status.dataset.state = state;
        status.textContent = message;
        status.setAttribute('role', state === 'error' ? 'alert' : 'status');
        status.hidden = false;
    }

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (isSubmitting) return;
        if (!form.reportValidity()) return;

        isSubmitting = true;
        submitButton.disabled = true;
        submitButton.setAttribute('aria-busy', 'true');
        submitButton.textContent = sendingLabel;
        status.hidden = true;

        let flight = Promise.resolve();
        try {
            if (typeof window.playContactOwlAnimation === 'function') {
                flight = Promise.resolve(window.playContactOwlAnimation(submitButton));
            }
        } catch (animationError) {
            console.error('Contact owl animation could not start.', animationError);
        }

        try {
            const endpoint = new URL('/api/contact', apiBaseUrl);
            const payload = Object.fromEntries(new FormData(form).entries());
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            let result;
            try {
                result = await response.json();
            } catch {
                throw new Error('The contact service returned an invalid response.');
            }

            if (!response.ok) {
                throw new Error(result.error || 'Your message could not be sent. Please try again.');
            }

            form.reset();
            showStatus('success', result.message || 'Your message was sent successfully.');
            hasSent = true;
            await flight.catch((animationError) => {
                console.error('Contact owl animation failed.', animationError);
            });
            submitButton.textContent = sentLabel;
        } catch (error) {
            console.error('Contact form submission failed.', error);
            showStatus(
                'error',
                error instanceof Error ? error.message : 'Your message could not be sent. Please try again.'
            );
            submitButton.textContent = hasSent ? sentLabel : originalButtonText;
        } finally {
            isSubmitting = false;
            submitButton.disabled = false;
            submitButton.removeAttribute('aria-busy');
        }
    });
})();
