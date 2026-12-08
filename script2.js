const education = [
  {
    year: '2024 – 2028',
    degree: 'Bachelor In Computer Application',
    institution: 'Swami Vivekananda Institute Of Modern Science, Kolkata',
    detail: 'Specialisation in Web Development. CGPA 8.30/10.',
  },
  {
    year: '2023 – 2024',
    degree: 'Higher Secondary (XII) — Science',
    institution: "West Bengal Council of Higher Secondary Education (WBCHSE)",
    detail: 'Physics, Chemistry, Biology & Computer Application.',
  },
  {
    year: '2021 – 2022',
    degree: 'Secondary School (Class X)',
    institution: 'West Bengal Board of Secondary Education (WBBSE)',
    detail: 'Bengali, English, Mathematics, Physical Science, Life Science, History, Geography',
  },
];

const projects = [
  {
    title: 'Steve X DemoDog — 2D Game',
    image: 'img/Hogwarts-page/project/steveXDemo.png',
    imageAlt: 'Preview of the SteveXdemo 2D survival game',
    stack: ['HTML', 'CSS', 'JavaScript'],
    description: 'A browser-based 2D survival game inspired by Stranger Things, challenging players to survive Hawkins and escape the Upside Down.',
    highlights: ['Keyboard-controlled 2D gameplay'],
    actions: [
      {
        label: 'PLAY GAME',
        href: 'https://steve-x-demodog.vercel.app/',
        kind: 'primary',
        external: true,
      },
      {
        label: 'GITHUB',
        href: 'https://github.com/mrittikaadhikary17-ctrl/steveXdemodog',
        kind: 'secondary',
        external: true,
      },
    ],
  },
  {
    title: 'Personal Portfolio',
    image: 'img/Hogwarts-page/project/portfolio.png',
    imageAlt: 'Preview of the Hogwarts-inspired personal portfolio',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'MongoDB Atlas', 'Three.js'],
    description: 'My personal developer portfolio showcasing projects, technical skills, and development work through an immersive, interactive experience.',
    highlights: ['Responsive portfolio experience', 'Interactive Hogwarts-inspired house themes'],
    actions: [
      { label: 'LIVE DEMO', href: '#home', kind: 'primary' },
      {
        label: 'GITHUB',
href: 'https://github.com/mrittikaadhikary17-ctrl/My-Portfolio',        kind: 'secondary',
        external: true,
      },
    ],
  },
  {
    title: 'Sethusphere',
    image: 'img/Hogwarts-page/project/Sethusphere.png',
    imageAlt: 'Preview of the Sethusphere CRM dashboard',
    stack: ['React', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Tailwind CSS'],
    description: 'My first major full-stack milestone, Sethusphere is a CRM application for managing contacts, interactions, tasks, groups, tags, and related information.',
    highlights: ['Contact and group management', 'Interaction tracking and task follow-ups'],
    actions: [{
      label: 'GITHUB',
      href: 'https://github.com/mrittikaadhikary17-ctrl/Sethusphere-contact-management-system',
      kind: 'primary',
      external: true,
    }],
  },
  {
    title: 'Home Automation',
    image: 'img/Hogwarts-page/project/HomeAtomation.png',
    imageAlt: 'Preview of the ESP32 home automation circuit',
    stack: ['ESP32', 'C/C++', 'Wokwi', 'IoT'],
    description: 'An ESP32-based IoT system for monitoring and controlling household devices through relay switching.',
    highlights: ['ESP32-powered device control', 'Relay-based home automation'],
    actions: [
      {
        label: 'GITHUB',
        href: 'https://github.com/mrittikaadhikary17-ctrl/SmartHomeAutomation-IoT',
        kind: 'primary',
        external: true,
      },
      {
        label: 'LINKEDIN',
        href: 'https://lnkd.in/p/dJpBaCxy',
        kind: 'secondary',
        external: true,
      },
    ],
  },
  {
    title: 'E-commerce Website',
    image: 'img/Hogwarts-page/project/E-Commerce.png',
    imageAlt: 'Preview of the e-commerce product storefront',
    stack: ['HTML', 'CSS', 'JavaScript'],
    description: 'A responsive e-commerce website with product listings, category navigation, and an interactive shopping flow.',
    highlights: ['Product browsing and category views', 'Interactive shopping cart'],
    actions: [
      {
        label: 'GITHUB',
        href: 'https://github.com/mrittikaadhikary17-ctrl/E-Commerce',
        kind: 'primary',
        external: true,
      },
      {
        label: 'LINKEDIN',
        href: 'https://lnkd.in/p/dpzMyUWX',
        kind: 'secondary',
        external: true,
      },
    ],
  },
];

const potionSkills = [
  { label: 'C', pct: 75, color: '#E57373', potion: 'Clarity Potion' },
  { label: 'HTML5', pct: 95, color: '#3178c6', potion: 'Sapphire Elixir' },
  { label: 'CSS3', pct: 88, color: '#68a063', potion: 'Verdant Brew' },
  { label: 'React.js', pct: 82, color: '#c084fc', potion: 'Amethyst Draft' },
  { label: 'Node.js', pct: 45, color: '#fb923c', potion: 'Ember Extract' },
  { label: 'Express.js', pct: 62, color: '#a78bfa', potion: 'Violet Current' },
  { label: 'MongoDB', pct: 68, color: '#47a248', potion: 'Verdant Vial' },
  { label: 'Java', pct: 65, color: '#f89820', potion: 'Phoenix Flame' },
  { label: 'PHP', pct: 60, color: '#777bb4', potion: 'Indigo Elixir' },
  { label: 'Python', pct: 70, color: '#fbbf24', potion: 'Sunfire Tonic' },
  { label: 'MySQL', pct: 72, color: '#4DA89C', potion: 'Crimson Serum' },
  { label: 'Tailwind CSS', pct: 75, color: '#34d399', potion: "Sage's Essence" },
  { label: 'Git & Git Hub', pct: 73, color: '#B84A5A', potion: 'Mystic Ink' },
  { label: 'Figma', pct: 80, color: '#f9a8d4', potion: 'Rosewater Charm' },
  { label: 'Canva', pct: 72, color: '#00c4cc', potion: 'Creative Elixir' },
];

const runeSkills = [
  { label: 'C', icon: 'devicon-c-plain colored' },
  { label: 'HTML5', icon: 'devicon-html5-plain colored' },
  { label: 'CSS3', icon: 'devicon-css3-plain colored' },
  { label: 'React.js', icon: 'devicon-react-original colored' },
  { label: 'Node.js', icon: 'devicon-nodejs-plain colored' },
  {
    label: 'Express.js',
    logo: '<svg class="express-logo" viewBox="0 0 128 128" aria-hidden="true"><path fill="currentColor" d="M126.67 98.44c-4.56 1.16-7.38.05-9.91-3.75-5.68-8.51-11.95-16.63-18-24.9-.78-1.07-1.59-2.12-2.6-3.45C89 76 81.85 85.2 75.14 94.77c-2.4 3.42-4.92 4.91-9.4 3.7l26.92-36.13L67.6 29.71c4.31-.84 7.29-.41 9.93 3.45 5.83 8.52 12.26 16.63 18.67 25.21 6.45-8.55 12.8-16.67 18.8-25.11 2.41-3.42 5-4.72 9.33-3.46-3.28 4.35-6.49 8.63-9.72 12.88-4.36 5.73-8.64 11.53-13.16 17.14-1.61 2-1.35 3.3.09 5.19C109.9 76 118.16 87.1 126.67 98.44zM1.33 61.74c.72-3.61 1.2-7.29 2.2-10.83 6-21.43 30.6-30.34 47.5-17.06C60.93 41.64 63.39 52.62 62.9 65H7.1c-.84 22.21 15.15 35.62 35.53 28.78 7.15-2.4 11.36-8 13.47-15 1.07-3.51 2.84-4.06 6.14-3.06-1.69 8.76-5.52 16.08-13.52 20.66-12 6.86-29.13 4.64-38.14-4.89C5.26 85.89 3 78.92 2 71.39c-.15-1.2-.46-2.38-.7-3.57q.03-3.04.03-6.08zm5.87-1.49h50.43c-.33-16.06-10.33-27.47-24-27.57-15-.12-25.78 11.02-26.43 27.57z"/></svg>',
  },
  { label: 'MongoDB', icon: 'devicon-mongodb-plain colored' },
  { label: 'Java', icon: 'devicon-java-plain colored' },
  { label: 'PHP', icon: 'devicon-php-plain colored' },
  {
    label: 'Python',
    logo: '<svg class="python-logo" viewBox="0 0 128 128" aria-hidden="true"><path fill="#3776ab" d="M63.391 1.988c-4.222.02-8.252.379-11.8 1.007-10.45 1.846-12.346 5.71-12.346 12.837v9.411h24.693v3.137H29.977c-7.176 0-13.46 4.313-15.426 12.521-2.268 9.405-2.368 15.275 0 25.096 1.755 7.311 5.947 12.519 13.124 12.519h8.491V67.234c0-8.151 7.051-15.34 15.426-15.34h24.665c6.866 0 12.346-5.654 12.346-12.548V15.833c0-6.693-5.646-11.72-12.346-12.837-4.244-.706-8.645-1.027-12.866-1.008zM50.037 9.557c2.55 0 4.634 2.117 4.634 4.721 0 2.593-2.083 4.69-4.634 4.69-2.56 0-4.633-2.097-4.633-4.69-.001-2.604 2.073-4.721 4.633-4.721z" transform="translate(0 10.26)"/><path fill="#ffd43b" d="M91.682 28.38v10.966c0 8.5-7.208 15.655-15.426 15.655H51.591c-6.756 0-12.346 5.783-12.346 12.549v23.515c0 6.691 5.818 10.628 12.346 12.547 7.816 2.297 15.312 2.713 24.665 0 6.216-1.801 12.346-5.423 12.346-12.547v-9.412H63.938v-3.138h37.012c7.176 0 9.852-5.005 12.348-12.519 2.578-7.735 2.467-15.174 0-25.096-1.774-7.145-5.161-12.521-12.348-12.521h-9.268zM77.809 87.927c2.561 0 4.634 2.097 4.634 4.692 0 2.602-2.074 4.719-4.634 4.719-2.55 0-4.633-2.117-4.633-4.719 0-2.595 2.083-4.692 4.633-4.692z" transform="translate(0 10.26)"/></svg>',
  },
  { label: 'MySQL', icon: 'devicon-mysql-plain colored' },
  { label: 'Tailwind CSS', icon: 'devicon-tailwindcss-plain colored' },
  { label: 'Git & Git Hub', icon: 'devicon-git-plain colored' },
  {
    label: 'Figma',
    logo: '<svg class="figma-logo" viewBox="0 0 32 48" aria-hidden="true"><path fill="#f24e1e" d="M8 0h8v16H8a8 8 0 0 1 0-16Z"/><circle cx="24" cy="8" r="8" fill="#ff7262"/><path fill="#a259ff" d="M8 16h8v16H8a8 8 0 0 1 0-16Z"/><circle cx="24" cy="24" r="8" fill="#1abcfe"/><path fill="#0acf83" d="M8 32h8v8a8 8 0 0 1-16 0 8 8 0 0 1 8-8Z"/></svg>',
  },
  {
    label: 'Canva',
    logo: '<img class="canva-logo" src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/canva/canva-original.svg" alt="" aria-hidden="true">',
  },
];


const owlResponses = {
  default: "Hoot! I am Hedwig, Mrittika Adhikary's digital familiar. Ask me about her skills, projects, education, experience, or how to contact her!",
  hello: "Hoot hoot! Greetings, traveller. Welcome to Mrittika Adhikary's magical portfolio. What would you like to know?",
  hi: "Hoot hoot! Greetings, traveller. I am Hedwig! I can tell you all about Mrittika's skills, projects, and educational journey.",
  skills: "Mrittika works with HTML, CSS, JavaScript, Python, C, and MySQL. She has experience with React, Tailwind CSS, Git, and GitHub, and is currently developing her skills in the MERN stack, including Node.js and Express.js. She also explores Three.js for creative 3D web experiences and has an interest in UI/UX design using Figma!",
  projects: "Mrittika has worked on projects like Sethusphere, a MERN-stack contact management platform, and Urban Flood Management System, focused on urban flood prediction and risk monitoring. She also enjoys experimenting with creative web technologies and building interactive experiences. Want to explore more of her work? Visit her GitHub profile to discover more projects, code, and experiments: https://github.com/mrittikaadhikary17-ctrl",
  education: "Mrittika Adhikary is pursuing a Bachelor of Computer Applications (BCA), a four-year undergraduate degree, at Swami Vivekananda Institute of Modern Science, affiliated with Maulana Abul Kalam Azad University of Technology (MAKAUT), West Bengal. She is currently in her 3rd Year, 1st Semester.",
  contact: "Want to connect with Mrittika? You can reach her through the Contact section of this portfolio. Feel free to get in touch regarding projects, internships, collaborations, or professional opportunities!",
  experience: "Mrittika has gained practical experience through internship programs, including UpToSkills and Core2Cloud. She has worked on frontend development, UI/UX design, project documentation, presentations, and full-stack project development. She continues to build her technical skills through hands-on projects and learning.",
  hire: "Mrittika is interested in exploring internship opportunities, collaborations, and entry-level opportunities in web development. If you have an interesting project or opportunity, feel free to contact her through the Contact section of this portfolio!",
  help: "Hoot! I can tell you about Mrittika's skills, projects, education, internship experience, contact information, and career interests. Just ask me anything!"
};


function getOwlReply(message) {
  const lower = message.toLowerCase();
  for (const key of Object.keys(owlResponses)) {
    if (lower.includes(key)) return owlResponses[key];
  }
  return 'Hoot... I am still learning! Try asking about skills, projects, education, experience, or contact.';
}

function populateSections() {
  const timeline = document.getElementById('education-list');
  const projectsList = document.getElementById('projects-list');
  const potions = document.getElementById('potion-grid');
  const runes = document.getElementById('rune-grid');

  if (timeline) {
    timeline.innerHTML = education.map((item) => `
      <div class="timeline-item">
        <div class="timeline-node"></div>
        <div class="timeline-card glass-card">
          <div class="timeline-year">${item.year}</div>
          <h3 class="timeline-title">${item.degree}</h3>
          <p class="timeline-institution">${item.institution}</p>
          <p class="timeline-detail">${item.detail}</p>
        </div>
      </div>
    `).join('');
  }

  if (projectsList) {
    const actionIcons = {
      'LIVE DEMO': 'fa-solid fa-arrow-up-right-from-square',
      'PLAY GAME': 'fa-solid fa-gamepad',
      GITHUB: 'fa-brands fa-github',
      LINKEDIN: 'fa-brands fa-linkedin'
    };

    projectsList.innerHTML = `
      <div class="project-carousel" role="region" aria-roledescription="carousel" aria-label="Featured projects" tabindex="0">
        <div class="project-carousel-status">
          <button class="project-carousel-control project-carousel-previous" type="button" aria-label="Previous project">&larr;</button>
          <span class="project-carousel-count" aria-live="polite"></span>
          <button class="project-carousel-control project-carousel-next" type="button" aria-label="Next project">&rarr;</button>
        </div>
        <div class="project-carousel-viewport">
          <div class="project-carousel-track">
            ${projects.map((item, index) => `
              <article class="project-card glass-card project-carousel-card" data-project-index="${index}" role="group" tabindex="0"
                aria-roledescription="slide" aria-label="Project ${String(index + 1).padStart(2, '0')} of ${projects.length}: ${item.title}">
                <div class="project-card-content">
                  <div class="project-copy">
                    <div class="project-tag">Project ${String(index + 1).padStart(2, '0')}</div>
                    <figure class="project-preview">
                      <img src="${item.image}" alt="${item.imageAlt}" loading="eager">
                    </figure>
                    <h3 class="project-title">${item.title}</h3>
                    <p class="project-desc">${item.description}</p>
                    <div class="project-stack" aria-label="Technologies">
                      ${item.stack.map((tag) => `<span>${tag}</span>`).join('')}
                    </div>
                    <ul class="project-highlights" aria-label="Highlights">
                      ${item.highlights.map((highlight) => `<li>${highlight}</li>`).join('')}
                    </ul>
                    <div class="project-actions">
                      ${item.actions.map((action) => `
                        <a class="project-action ${action.kind === 'primary' ? 'project-action-primary' : ''}"
                          href="${action.href}" ${action.external ? 'target="_blank" rel="noopener noreferrer"' : ''}>
                          <i class="${actionIcons[action.label] || ''}" aria-hidden="true"></i>
                          <span>${action.label}</span>
                        </a>
                      `).join('')}
                    </div>
                  </div>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    initProjectCarousel(projectsList, projects.length);
  }

  if (potions) {
    potions.innerHTML = potionSkills.map((skill, index) => `
      <div class="potion-item" data-index="${index}">
        <span class="potion-label">${skill.potion}</span>
        <div class="potion-vial" style="--color:${skill.color}; --height:${skill.pct}%" data-color="${skill.color}">
          <div class="stopper"></div>
          <div class="body">
            <div class="fill" style="background: linear-gradient(180deg, ${skill.color} 0%, ${skill.color}80 100%);"></div>
          </div>
        </div>
        <div class="potion-name">${skill.label}</div>
      </div>
    `).join('');
  }

  if (runes) {
    runes.innerHTML = runeSkills.map((item, index) => `
      <div class="rune-item ${index % 2 === 0 ? 'wind-from-left' : 'wind-from-right'}" style="--wind-delay: ${index * 75}ms" aria-label="${item.label}">
        <div class="rune-hex">
          ${item.logo ?? `<i class="${item.icon}" aria-hidden="true"></i>`}
        </div>
        <div class="rune-label">${item.label}</div>
      </div>
    `).join('');
  }
}

function initRuneWind() {
  const runeGrid = document.getElementById('rune-grid');

  if (!runeGrid || !runeGrid.children.length) return;

  const revealRunes = () => {
    runeGrid.querySelectorAll('.rune-item').forEach((item) => {
      item.classList.add('wind-arrived');
    });
  };

  if (!('IntersectionObserver' in window)) {
    revealRunes();
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        revealRunes();
        observer.unobserve(runeGrid);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });

  observer.observe(runeGrid);
}
function initReveal() {
  const revealItems = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealItems.forEach((item) => observer.observe(item));
}

function initPotions() {
  const potionItems = document.querySelectorAll('.potion-item');
  potionItems.forEach((item, index) => {
    const vial = item.querySelector('.potion-vial');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            vial.classList.add('is-active');
          }, index * 100);
          observer.disconnect();
        }
      });
    }, { threshold: 0.3 });
    observer.observe(item);
  });
}

function initChatbot() {
  const panel = document.getElementById('chat-panel');
  const fab = document.getElementById('owl-fab');
  const input = document.getElementById('chat-input');
  const sendButton = document.getElementById('chat-send');
  const messages = document.getElementById('chat-messages');
  const quickQuestions = document.querySelectorAll('.quick-questions button');

  let open = false;
  let typing = false;

  function appendMessage(text, from) {
    const row = document.createElement('div');
    row.className = `chat-message ${from === 'user' ? 'user' : ''}`;
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${from}`;
    bubble.textContent = text;
    row.appendChild(bubble);
    messages.appendChild(row);
    messages.scrollTop = messages.scrollHeight;
  }

  function sendMessage() {
    const value = input.value.trim();
    if (!value) return;
    input.value = '';
    appendMessage(value, 'user');
    typing = true;
    const typingIndicator = document.createElement('div');
    typingIndicator.className = 'chat-typing';
    typingIndicator.innerHTML = '<span></span><span></span><span></span>';
    messages.appendChild(typingIndicator);
    messages.scrollTop = messages.scrollHeight;

    setTimeout(() => {
      typing = false;
      messages.removeChild(typingIndicator);
      appendMessage(getOwlReply(value), 'owl');
    }, 900 + Math.random() * 400);
  }

  fab.addEventListener('click', () => {
    open = !open;
    panel.classList.toggle('open', open);
  });

  sendButton.addEventListener('click', sendMessage);
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      sendMessage();
    }
  });

  quickQuestions.forEach((button) => {
    button.addEventListener('click', () => {
      input.value = button.textContent.trim();
      sendMessage();
    });
  });
}

function initProjectCarousel(container, projectCount) {
  const carousel = container.querySelector('.project-carousel');
  const cards = Array.from(container.querySelectorAll('.project-carousel-card'));
  const track = container.querySelector('.project-carousel-track');
  const count = container.querySelector('.project-carousel-count');
  const previousButton = container.querySelector('.project-carousel-previous');
  const nextButton = container.querySelector('.project-carousel-next');
  let activeIndex = 0;
  let rotationSteps = 0;
  let isAnimating = false;
  let animationTimer;

  if (!carousel || !track || cards.length !== projectCount || !count) return;

  function updatePositions() {
    const viewport = container.querySelector('.project-carousel-viewport');
    const isMobile = window.matchMedia('(max-width: 640px)').matches;
    const cardWidth = cards[0].offsetWidth;
    const perspective = parseFloat(window.getComputedStyle(viewport).perspective) || 1800;
    const radius = cardWidth * 0.66;
    const frontScale = (perspective - radius) / perspective;
    const angleStep = 360 / projectCount;
    const halfway = Math.floor(projectCount / 2);

    cards.forEach((card, index) => {
      let offset = (index - activeIndex + projectCount) % projectCount;
      if (offset > halfway) offset -= projectCount;

      const isActive = offset === 0;
      const isNeighbor = Math.abs(offset) === 1;
      const position = Math.abs(offset);
      const content = card.querySelector('.project-card-content');
      const offsetAngle = offset * angleStep;
      const faceCorrection = offsetAngle * 0.8;
      const cardScale = frontScale * (isActive ? 1 : isNeighbor ? 0.36 : 0.3);

      card.classList.toggle('is-active', isActive);
      card.classList.toggle('is-neighbor', isNeighbor);
      card.classList.toggle('is-distant', position > 1);
      card.style.transform = isMobile
        ? 'none'
        : `rotateY(${index * angleStep}deg) translateZ(${radius}px) rotateY(${-faceCorrection}deg) scale(${cardScale})`;
      card.style.zIndex = String(projectCount - position);
      content.style.transform = isMobile ? 'none' : `rotateY(${-offsetAngle * 0.2}deg)`;
      card.setAttribute('aria-current', isActive ? 'true' : 'false');
      card.setAttribute('aria-label', `Project ${String(index + 1).padStart(2, '0')} of ${projectCount}: ${projects[index].title}`);
    });

    track.style.transform = isMobile ? 'none' : `rotateY(${-rotationSteps * angleStep}deg)`;
    count.textContent = `Project ${String(activeIndex + 1).padStart(2, '0')} / ${String(projectCount).padStart(2, '0')}`;
  }

  function move(steps) {
    if (isAnimating || steps === 0) return;

    isAnimating = true;
    const previousIndex = activeIndex;
    const isMobile = window.matchMedia('(max-width: 640px)').matches;
    activeIndex = (activeIndex + steps + projectCount * 2) % projectCount;
    rotationSteps += steps;
    updatePositions();

    window.clearTimeout(animationTimer);
    if (isMobile) {
      const outgoingCard = cards[previousIndex];
      const incomingCard = cards[activeIndex];
      const outgoingClass = steps > 0 ? 'mobile-slide-out-left' : 'mobile-slide-out-right';
      const incomingClass = steps > 0 ? 'mobile-slide-in-right' : 'mobile-slide-in-left';
      const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 440;

      outgoingCard.classList.add(outgoingClass);
      incomingCard.classList.add(incomingClass);
      animationTimer = window.setTimeout(() => {
        outgoingCard.classList.remove(outgoingClass);
        incomingCard.classList.remove(incomingClass);
        isAnimating = false;
      }, duration + 20);
      return;
    }

    animationTimer = window.setTimeout(() => {
      isAnimating = false;
    }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 1100);
  }

  function selectProject(index) {
    const forwardSteps = (index - activeIndex + projectCount) % projectCount;
    const backwardSteps = forwardSteps - projectCount;
    move(Math.abs(forwardSteps) <= Math.abs(backwardSteps) ? forwardSteps : backwardSteps);
  }

  cards.forEach((card, index) => {
    card.addEventListener('click', (event) => {
      if (event.target.closest('a, button')) return;
      if (index === activeIndex) {
        move(1);
      } else {
        selectProject(index);
      }
    });

    card.addEventListener('keydown', (event) => {
      if (event.target.closest('a, button')) return;
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        if (index === activeIndex) {
          move(1);
        } else {
          selectProject(index);
        }
      }
    });
  });

  carousel.addEventListener('keydown', (event) => {
    if (event.target.closest('a, button, input, textarea, select')) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowRight' ? 1 : -1);
    }
  });

  if (previousButton) previousButton.addEventListener('click', () => move(-1));
  if (nextButton) nextButton.addEventListener('click', () => move(1));

  window.addEventListener('resize', updatePositions);
  updatePositions();
}

function init() {
  populateSections();
  initRuneWind();
  initReveal();
  initPotions();
  initChatbot();
}

document.addEventListener('DOMContentLoaded', init);
