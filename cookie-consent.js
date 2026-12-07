(() => {
    const storageKey = 'hp-portfolio-consent-v1';
    const footer = document.querySelector('.footer');
    const banner = document.createElement('dialog');
    banner.className = 'cookie-consent-banner';
    banner.id = 'cookie-consent-banner';
    banner.setAttribute('aria-labelledby', 'cookie-consent-title');
    banner.setAttribute('aria-describedby', 'cookie-consent-description');
    banner.innerHTML = `
        <div class="cookie-consent-topline">
            <span class="cookie-consent-brand">✦ HOGWARTS ✦</span>
        </div>
        <h2 class="cookie-consent-title" id="cookie-consent-title">🍪 Honeydukes Treats</h2>
        <p class="cookie-consent-description" id="cookie-consent-description">May we save this consent choice in local storage?</p>
        <div class="cookie-consent-actions">
            <button class="cookie-consent-button cookie-consent-accept" type="button" data-consent-choice="accepted">Accept All</button>
            <button class="cookie-consent-button cookie-consent-decline" type="button" data-consent-choice="declined">Decline</button>
        </div>
        <p class="cookie-consent-status" role="status" aria-live="polite" hidden></p>
    `;
    document.body.append(banner);

    const choiceButtons = Array.from(banner.querySelectorAll('[data-consent-choice]'));
    const status = banner.querySelector('.cookie-consent-status');
    let returnFocusTarget = null;

    const preferencesLink = document.createElement('a');
    preferencesLink.className = 'cookie-preferences-trigger';
    preferencesLink.href = `#${banner.id}`;
    preferencesLink.textContent = 'Cookie Preferences';
    preferencesLink.setAttribute('aria-label', 'Cookie Preferences');
    preferencesLink.setAttribute('aria-controls', banner.id);
    if (footer) footer.append(preferencesLink);

    let isMandatoryGate = false;

    function openBanner(trigger = null, mandatory = false) {
        if (banner.open) return;

        returnFocusTarget = trigger;
        isMandatoryGate = mandatory;
        status.hidden = true;
        status.textContent = '';
        if (mandatory) {
            banner.setAttribute('aria-modal', 'true');
            banner.showModal();
            document.documentElement.classList.add('cookie-consent-locked');
            document.body.classList.add('cookie-consent-locked');
        } else {
            banner.removeAttribute('aria-modal');
            banner.show();
        }
        choiceButtons[0].focus({ preventScroll: true });
    }

    function closeBanner() {
        banner.close();
        document.documentElement.classList.remove('cookie-consent-locked');
        document.body.classList.remove('cookie-consent-locked');
        if (returnFocusTarget?.isConnected) returnFocusTarget.focus({ preventScroll: true });
    }

    function saveChoice(choice) {
        try {
            window.localStorage.setItem(storageKey, choice);
            closeBanner();
        } catch (error) {
            console.error('Consent preference could not be saved in local storage.', error);
            status.textContent = 'Your choice could not be saved and may be asked again next time.';
            status.hidden = false;
        }
    }

    choiceButtons.forEach((button) => {
        button.addEventListener('click', () => saveChoice(button.dataset.consentChoice));
    });

    preferencesLink.addEventListener('click', (event) => {
        event.preventDefault();
        openBanner(preferencesLink);
    });
    banner.addEventListener('cancel', (event) => {
        event.preventDefault();
        if (!isMandatoryGate) closeBanner();
    });

    try {
        const savedChoice = window.localStorage.getItem(storageKey);
        if (savedChoice !== 'accepted' && savedChoice !== 'declined') {
            openBanner(null, true);
        }
    } catch (error) {
        console.error('Consent preference could not be read from local storage.', error);
        openBanner(null, true);
        status.textContent = 'Your choice could not be read from this browser.';
        status.hidden = false;
    }
})();
