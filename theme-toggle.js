const themeButton = document.getElementById('theme-toggle');
const mobileNavButton = document.getElementById('mobile-nav-toggle');
const primaryNavigation = document.getElementById('primary-navigation');
const hallBackgroundFrame = document.getElementById('hall-background-frame');
const skillsFrame = document.querySelector(
    'iframe[title="3D Apothecary Skills"]'
);
const navigationLinks = Array.from(primaryNavigation?.querySelectorAll('a[href^="#"]') ?? []);
const navigationTargets = navigationLinks
    .map((link) => ({ link, target: document.getElementById(link.hash.slice(1)) }))
    .filter((entry) => entry.target);
const homeLink = navigationLinks.find((link) => link.hash === '#home');
const aboutLink = navigationLinks.find((link) => link.hash === '#about');
let currentTheme = 'night';
let showInitialHeroState = !window.location.hash && window.scrollY <= 1;
let scrollUpdatePending = false;
let pendingNavigationLink = null;
let pendingNavigationTimer = null;

function setMobileNavigationOpen(isOpen) {
    mobileNavButton?.setAttribute('aria-expanded', String(isOpen));
    mobileNavButton?.setAttribute('aria-label', `${isOpen ? 'Close' : 'Open'} navigation menu`);
    primaryNavigation?.classList.toggle('is-open', isOpen);
}

// function applyTheme(theme) {
//     currentTheme = theme;
//     const isDay = theme === 'day';

//     document.documentElement.dataset.theme = theme;
//     themeButton?.setAttribute('aria-label', `Switch to ${isDay ? 'night' : 'day'} mode`);
//     themeButton?.setAttribute('title', `Switch to ${isDay ? 'night' : 'day'} mode`);
//     themeButton?.setAttribute('aria-pressed', String(isDay));
//     hallBackgroundFrame?.contentWindow?.postMessage({ type: 'portfolio-theme', theme }, '*');


//     skillsFrame?.addEventListener('load', () => {
//         applyTheme(currentTheme);
//     });
// }
function applyTheme(theme) {
    currentTheme = theme;
    const isDay = theme === 'day';

    document.documentElement.dataset.theme = theme;

    themeButton?.setAttribute(
        'aria-label',
        `Switch to ${isDay ? 'night' : 'day'} mode`
    );

    themeButton?.setAttribute(
        'title',
        `Switch to ${isDay ? 'night' : 'day'} mode`
    );

    themeButton?.setAttribute('aria-pressed', String(isDay));

    hallBackgroundFrame?.contentWindow?.postMessage(
        { type: 'portfolio-theme', theme },
        '*'
    );

    skillsFrame?.contentWindow?.postMessage(
        { type: 'portfolio-theme', theme },
        '*'
    );
}
function setActiveNavigation(activeLinks) {
    const activeLinkSet = new Set(Array.isArray(activeLinks) ? activeLinks : [activeLinks]);

    navigationLinks.forEach((link) => {
        const isActive = activeLinkSet.has(link);
        link.classList.toggle('active', isActive);
        if (isActive) {
            link.setAttribute('aria-current', 'location');
        } else {
            link.removeAttribute('aria-current');
        }
    });
}

function updateActiveNavigationFromScroll() {
    if (pendingNavigationLink) {
        const target = document.getElementById(pendingNavigationLink.hash.slice(1));
        const navbarHeight = document.querySelector('.navbar')?.getBoundingClientRect().height ?? 0;
        const targetReached = !target
            || Math.abs(target.getBoundingClientRect().top - navbarHeight) <= 120
            || window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;

        if (targetReached) {
            window.clearTimeout(pendingNavigationTimer);
            pendingNavigationLink = null;
        } else {
            setActiveNavigation(pendingNavigationLink);
            return;
        }
    }

    if (window.scrollY <= 1) {
        setActiveNavigation(showInitialHeroState ? [homeLink, aboutLink].filter(Boolean) : homeLink);
        return;
    }

    showInitialHeroState = false;
    const navbarHeight = document.querySelector('.navbar')?.getBoundingClientRect().height ?? 0;
    const activationLine = window.scrollY + navbarHeight + Math.min(window.innerHeight * 0.25, 220);
    let activeTarget = navigationTargets[0];

    navigationTargets.forEach((entry) => {
        const targetTop = entry.target.getBoundingClientRect().top + window.scrollY;
        if (targetTop <= activationLine) {
            activeTarget = entry;
        }
    });

    setActiveNavigation(activeTarget?.link ?? homeLink);
}

themeButton?.addEventListener('click', () => {
    applyTheme(currentTheme === 'night' ? 'day' : 'night');
});

mobileNavButton?.addEventListener('click', () => {
    setMobileNavigationOpen(mobileNavButton.getAttribute('aria-expanded') !== 'true');
});

primaryNavigation?.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;

    const link = event.target.closest('a[href^="#"]');
    if (link instanceof HTMLAnchorElement) {
        showInitialHeroState = false;
        pendingNavigationLink = link;
        window.clearTimeout(pendingNavigationTimer);
        pendingNavigationTimer = window.setTimeout(() => {
            pendingNavigationLink = null;
            updateActiveNavigationFromScroll();
        }, 2000);
        setActiveNavigation(link);
        setMobileNavigationOpen(false);
    }
});

window.addEventListener('wheel', () => {
    pendingNavigationLink = null;
    window.clearTimeout(pendingNavigationTimer);
}, { passive: true });

window.addEventListener('touchstart', () => {
    pendingNavigationLink = null;
    window.clearTimeout(pendingNavigationTimer);
}, { passive: true });

window.addEventListener('scroll', () => {
    if (scrollUpdatePending) return;

    scrollUpdatePending = true;
    window.requestAnimationFrame(() => {
        scrollUpdatePending = false;
        updateActiveNavigationFromScroll();
    });
}, { passive: true });

window.addEventListener('hashchange', () => {
    const activeLink = navigationLinks.find((link) => link.hash === window.location.hash);
    if (activeLink) {
        if (pendingNavigationLink && pendingNavigationLink !== activeLink) {
            pendingNavigationLink = null;
            window.clearTimeout(pendingNavigationTimer);
        }
        showInitialHeroState = false;
        setActiveNavigation(activeLink);
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        setMobileNavigationOpen(false);
    }
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 900) {
        setMobileNavigationOpen(false);
    }
});

hallBackgroundFrame?.addEventListener('load', () => {
    applyTheme(currentTheme);
});

skillsFrame?.addEventListener('load', () => {
    skillsFrame.contentWindow?.postMessage(
        { type: 'portfolio-theme', theme: currentTheme },
        '*'
    );
});



if (window.location.hash) {
    const activeLink = navigationLinks.find((link) => link.hash === window.location.hash);
    if (activeLink) {
        showInitialHeroState = false;
        setActiveNavigation(activeLink);
    } else {
        updateActiveNavigationFromScroll();
    }
} else if (window.scrollY > 1) {
    updateActiveNavigationFromScroll();
} else {
    setActiveNavigation([homeLink, aboutLink].filter(Boolean));
}

applyTheme(currentTheme);
