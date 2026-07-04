/* ═══════════════════════════════════════════════════════════════
   RUGGERO CADAMURO — PORTFOLIO SCRIPT
   ═══════════════════════════════════════════════════════════════ */

'use strict';

/* ── LOADER ── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.classList.add('hidden');
    // Start animations after loader
    initHeroAnimations();
  }, 1800);
});

/* ── THEME ── */
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'dark';
body.className = savedTheme;

themeToggle.addEventListener('click', () => {
  const isDark = body.classList.contains('dark');
  body.className = isDark ? 'light' : 'dark';
  localStorage.setItem('theme', isDark ? 'light' : 'dark');
});

/* ── CUSTOM CURSOR ── */
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

// Hover effect on interactive elements
const interactiveEls = document.querySelectorAll('a, button, .skill-chip, .project-card, .cert-card, .award-card');
interactiveEls.forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('hover');
    cursorFollower.classList.add('hover');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('hover');
    cursorFollower.classList.remove('hover');
  });
});

/* ── PARTICLE CANVAS ── */
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');

let particles = [];
let W = window.innerWidth;
let H = window.innerHeight;

canvas.width = W;
canvas.height = H;

window.addEventListener('resize', () => {
  W = window.innerWidth;
  H = window.innerHeight;
  canvas.width = W;
  canvas.height = H;
  initParticles();
});

function getAccentColor() {
  return getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#38bdf8';
}

class Particle {
  constructor() {
    this.reset();
  }
  reset() {
    this.x = Math.random() * W;
    this.y = Math.random() * H;
    this.size = Math.random() * 1.5 + 0.3;
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.speedY = (Math.random() - 0.5) * 0.4;
    this.opacity = Math.random() * 0.5 + 0.1;
    this.life = 0;
    this.maxLife = Math.random() * 300 + 200;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.life++;
    if (this.x < 0 || this.x > W || this.y < 0 || this.y > H || this.life > this.maxLife) {
      this.reset();
    }
  }
  draw() {
    const isDark = document.body.classList.contains('dark');
    const color = isDark ? '56,189,248' : '2,132,199';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${color}, ${this.opacity})`;
    ctx.fill();
  }
}

function initParticles() {
  const count = Math.min(Math.floor(W * H / 12000), 80);
  particles = Array.from({ length: count }, () => new Particle());
}

function drawConnections() {
  const isDark = document.body.classList.contains('dark');
  const color = isDark ? '56,189,248' : '2,132,199';
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(${color}, ${0.06 * (1 - dist / 120)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

/* ── NAVBAR ── */
const nav = document.getElementById('nav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const scrollY = window.pageYOffset;
  if (scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
  lastScroll = scrollY;
  updateActiveNav();
});

function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.pageYOffset + 100;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-link[data-section="${id}"]`);
    if (link) {
      if (scrollY >= top && scrollY < top + height) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
}

/* ── HAMBURGER MENU ── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

/* ── SMOOTH SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const navH = nav.offsetHeight;
      const top = target.getBoundingClientRect().top + window.pageYOffset - navH - 20;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ── TYPED TEXT ── */
const typedEl = document.getElementById('typed');
const phrases = [
  'Embedded Systems Developer',
  'IoT & Robotics Engineer',
  'FPV Drone Pilot',
  'Industrial Automation',
  'Scientific Innovator',
  'Siemens PLC Programmer',
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typedTimeout;

function typeText() {
  const current = phrases[phraseIndex];
  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }
  let delay = isDeleting ? 50 : 80;
  if (!isDeleting && charIndex === current.length) {
    delay = 2200;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 400;
  }
  typedTimeout = setTimeout(typeText, delay);
}

/* ── HERO ANIMATIONS ── */
function initHeroAnimations() {
  typeText();
  // Stagger reveal hero elements
  document.querySelectorAll('#hero .reveal-up').forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('revealed');
    }, i * 150);
  });
  // Animate counters
  setTimeout(animateCounters, 800);
}

/* ── COUNTER ANIMATION ── */
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.count);
    const duration = 1500;
    const start = performance.now();
    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

/* ── SCROLL REVEAL ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });

document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
  // Skip hero elements (handled separately)
  if (!el.closest('#hero')) {
    revealObserver.observe(el);
  }
});

/* ── SKILL BAR ANIMATION ── */
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        setTimeout(() => bar.classList.add('animated'), 200);
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-category').forEach(cat => skillObserver.observe(cat));

/* ── LOCAL TIME ── */
function updateLocalTime() {
  const el = document.getElementById('localTime');
  if (!el) return;
  const now = new Date();
  const options = {
    timeZone: 'Europe/Rome',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  };
  const time = now.toLocaleTimeString('en-GB', options);
  el.textContent = `Local time: ${time} CET`;
}
updateLocalTime();
setInterval(updateLocalTime, 30000);

/* ── FOOTER YEAR ── */
document.getElementById('year').textContent = new Date().getFullYear();

/* ── CARD TILT EFFECT (desktop only) ── */
if (window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.project-card, .award-card, .cert-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotX = ((y - cy) / cy) * -4;
      const rotY = ((x - cx) / cx) * 4;
      card.style.transform = `translateY(-6px) perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ── GLOWING CURSOR TRAIL ── */
let trailTimeout;
document.addEventListener('mousemove', (e) => {
  clearTimeout(trailTimeout);
  const trail = document.createElement('div');
  trail.style.cssText = `
    position: fixed;
    left: ${e.clientX}px;
    top: ${e.clientY}px;
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: var(--accent);
    opacity: 0.4;
    pointer-events: none;
    z-index: 9998;
    transform: translate(-50%, -50%);
    transition: opacity 0.6s ease, transform 0.6s ease;
  `;
  document.body.appendChild(trail);
  requestAnimationFrame(() => {
    trail.style.opacity = '0';
    trail.style.transform = 'translate(-50%, -50%) scale(3)';
  });
  setTimeout(() => trail.remove(), 600);
});

/* ── SECTION GRID LINES EFFECT ── */
document.querySelectorAll('.section').forEach(section => {
  section.addEventListener('mousemove', (e) => {
    const rect = section.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    section.style.setProperty('--mx', `${x}%`);
    section.style.setProperty('--my', `${y}%`);
  });
});

/* ── PREFERS REDUCED MOTION ── */
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('*').forEach(el => {
    el.style.animationDuration = '0.01ms';
    el.style.transitionDuration = '0.01ms';
  });
}

/* ── I18N — MULTI-LANGUAGE SYSTEM ── */
const translations = {
  it: {
    hero_badge: 'Aperto a Nuove Opportunità',
    hero_desc: 'Costruisco ponti tra hardware e software da Udine, Italia. Sistemi embedded, IoT, automazione industriale e ingegneria FPV.',
    hero_cta_projects: 'Vedi Progetti',
    hero_cta_contact: 'Contattami',
    stat_repos: 'GitHub Repos',
    stat_awards: "Premi Int'l",
    stat_certs: 'Certificazioni',
    scroll: 'Scorri',
    about_tag: '01 / Chi Sono',
    about_title: 'Chi Sono',
    about_status: 'Diplomato — 2025',
    about_p1: 'Mi sono diplomato come <strong>Perito in Automazione</strong> all\'<strong>ISIS Arturo Malignani, Udine</strong>. Il mio focus è all\'intersezione tra automazione industriale, robotica e sistemi embedded. A settembre inizio <strong>Ingegneria Elettronica</strong> all\'<strong>Università degli Studi di Udine</strong>.',
    about_p2: 'Come <strong>Sviluppatore di Sistemi Embedded</strong> e <strong>Specialista IoT</strong>, sviluppo firmware per microcontrollori (ESP32, Arduino) in <strong>C/C++</strong>, implemento <strong>Filtri di Kalman</strong> e gestisco protocolli di comunicazione (UART, I2C, SPI) per motor controller come VESC. Programmo anche <strong>PLC Siemens</strong> con <strong>KOP / LAD</strong>.',
    about_p3: 'Pilota FPV professionale — <strong>Licenza EASA A1/A3</strong>. Progetto, costruisco e metto a punto droni custom per volo long-range e freestyle.',
    skills_tag: '02 / Competenze',
    skills_title: 'Linguaggi & Strumenti',
    skills_cat_prog: 'Programmazione',
    skills_cat_hw: 'Hardware & Embedded',
    skills_cat_proto: 'Protocolli & Comunicazione',
    projects_tag: '03 / Progetti',
    projects_title: 'Lavori in Evidenza',
    proj1_desc: 'Firmware ESP32-S3 per HUD di e-bike con VESC. Comunicazione BLE + telemetria VESC = display di navigazione in tempo reale con integrazione Google Maps.',
    proj2_desc: 'HUD smart per veicoli VESC: navigazione Google Maps e telemetria in tempo reale su Android via BLE. App companion completa per il controllo dell\'e-bike.',
    proj3_desc: 'Libreria pubblica per la comunicazione tra schede ESP/Arduino via UART con HardwareSerial + comunicazione BLE usando ESP32 C3 come adattatore.',
    proj4_desc: 'Codice di esempio e configurazione PlatformIO per il display CrowPanel ESP32 S3 da 5.0 pollici. Include integrazione touch, grafica e periferiche.',
    proj5_desc: 'Progetto di ricerca premiato sulla tecnologia sostenibile delle e-bike. Ha vinto il FAST Nazionale 2025 e ha rappresentato l\'Italia all\'International Greenwich Olympiad (IGO) a Londra.',
    proj6_desc: 'Progetto di ricerca innovativo sull\'illuminazione. Finalista al Regeneron ISEF 2024 (Los Angeles) e vincitore del Premio della Commissione Europea per l\'eccellenza scientifica al FAST Milano.',
    view_code: 'Vedi Codice →',
    view_all_repos: 'Vedi tutti i 21 Repository su GitHub',
    awards_tag: '04 / Premi',
    awards_title: 'Premi Scientifici Internazionali',
    award1_sub: 'International Greenwich Olympiad',
    award1_badge: 'Delegato Italiano',
    award2_sub: 'Fiera Nazionale della Scienza',
    award2_badge: 'Vincitore Nazionale',
    award3_sub: 'Los Angeles — La più grande fiera scientifica del mondo',
    award3_badge: 'Finalista',
    award4_sub: 'Fiera Nazionale della Scienza',
    award4_badge: 'Premio Commissione EU',
    fpv_tag: '05 / FPV',
    fpv_title: 'Ingegneria FPV',
    fpv_desc: 'Pilota FPV professionale certificato <strong>EASA A1/A3</strong>, specializzato in <strong>Long Range & Freestyle</strong>. Progetto, costruisco e metto a punto droni da corsa 5" custom da zero — dalla selezione dei componenti al tuning PID.',
    fpv_hl1: 'Collegamento di controllo a latenza ultra-bassa',
    fpv_hl2: 'Radio controller di precisione',
    fpv_hl3: '1200TVL PAL + occhiali DMKR 008D PRO',
    fpv_specs_title: 'Specifiche Build Custom 5"',
    spec_radio: 'Sistema Radio',
    spec_fc: 'FC Stack',
    spec_gyro: 'Giroscopio',
    spec_motors: 'Motori',
    spec_nav: 'Navigazione',
    spec_vtx: 'Video TX',
    spec_goggles: 'Occhiali',
    spec_license: 'Licenza',
    certs_tag: '06 / Certificazioni',
    certs_title: 'Formazione & Certificazioni',
    contact_tag: '07 / Contatti',
    contact_title: 'Connettiamoci',
    contact_sub: 'Aperto a collaborazioni, progetti di ricerca e nuove opportunità.',
    contact_card_title: 'Contattami',
    contact_city: 'Udine, Italia',
    footer_built: 'Progettato e sviluppato da <strong>Ruggero Cadamuro</strong> · Udine, Italia',
    footer_rights: 'Tutti i diritti riservati.',
    local_time_label: 'Ora locale',
    typed_phrases: ['Sviluppatore Sistemi Embedded', 'Ingegnere IoT & Robotica', 'Pilota FPV', 'Automazione Industriale', 'Innovatore Scientifico', 'Programmatore PLC Siemens'],
    nav_about: 'Chi Sono',
    nav_skills: 'Skills',
    nav_projects: 'Progetti',
    nav_awards: 'Premi',
    nav_fpv: 'FPV',
    nav_certs: 'Certs',
    nav_contact: 'Contatti',
  },
  en: {
    hero_badge: 'Open to Opportunities',
    hero_desc: 'Building hardware-software bridges from Udine, Italy. Embedded systems, IoT, industrial automation & FPV engineering.',
    hero_cta_projects: 'View Projects',
    hero_cta_contact: 'Get in Touch',
    stat_repos: 'GitHub Repos',
    stat_awards: "Int'l Awards",
    stat_certs: 'Certifications',
    scroll: 'Scroll',
    about_tag: '01 / About',
    about_title: 'Who I Am',
    about_status: 'Graduated — 2025',
    about_p1: 'I graduated as an <strong>Automation Technician</strong> from <strong>ISIS Arturo Malignani, Udine</strong>. My focus lies at the intersection of industrial automation, robotics, and embedded systems. In September I will start <strong>Electronic Engineering</strong> at the <strong>University of Udine</strong>.',
    about_p2: 'As an <strong>Embedded Systems Developer</strong> and <strong>IoT Specialist</strong>, I develop firmware for microcontrollers (ESP32, Arduino) in <strong>C/C++</strong>, implement <strong>Kalman Filters</strong>, and manage communication protocols (UART, I2C, SPI) for motor controllers such as VESC. I also program <strong>Siemens PLCs</strong> using <strong>KOP / LAD</strong>.',
    about_p3: 'Professional FPV Drone Pilot — <strong>EASA A1/A3 Licensed</strong>. I design, build, and tune custom drones for long-range and freestyle flight.',
    skills_tag: '02 / Skills',
    skills_title: 'Languages & Tools',
    skills_cat_prog: 'Programming',
    skills_cat_hw: 'Hardware & Embedded',
    skills_cat_proto: 'Protocols & Comms',
    projects_tag: '03 / Projects',
    projects_title: 'Featured Work',
    proj1_desc: 'ESP32-S3 firmware for VESC-powered e-bike HUD. BLE communication + VESC telemetry = real-time navigation display with Google Maps integration.',
    proj2_desc: 'Smart HUD for VESC vehicles: Google Maps Navigation & Real-time Telemetry on Android via BLE. Full-featured companion app for e-bike control.',
    proj3_desc: 'Public library for communication between ESP/Arduino boards with UART using HardwareSerial + BLE Communication using ESP32 C3 as adapter.',
    proj4_desc: 'Example code and PlatformIO configuration for the CrowPanel ESP32 S3 5.0 inch display. Includes touch, graphics and peripheral integration.',
    proj5_desc: 'Award-winning research project on sustainable e-bike technology. Won FAST National 2025 and represented Italy at the International Greenwich Olympiad (IGO) in London.',
    proj6_desc: 'Innovative lighting research project. Finalist at Regeneron ISEF 2024 (Los Angeles) and recipient of the European Commission Award for scientific excellence at FAST Milan.',
    view_code: 'View Code →',
    view_all_repos: 'View All 21 Repositories on GitHub',
    awards_tag: '04 / Awards',
    awards_title: 'International Scientific Awards',
    award1_sub: 'International Greenwich Olympiad',
    award1_badge: 'Italian Delegate',
    award2_sub: 'National Science Fair',
    award2_badge: 'National Winner',
    award3_sub: "Los Angeles — World's Largest Science Fair",
    award3_badge: 'Finalist',
    award4_sub: 'National Science Fair',
    award4_badge: 'EU Commission Award',
    fpv_tag: '05 / FPV',
    fpv_title: 'FPV Engineering',
    fpv_desc: 'Certified <strong>EASA A1/A3</strong> professional FPV pilot specializing in <strong>Long Range & Freestyle</strong>. I personally design, build, and tune custom 5" racing drones from scratch — from component selection to PID tuning.',
    fpv_hl1: 'Ultra-low latency control link',
    fpv_hl2: 'Precision radio controller',
    fpv_hl3: '1200TVL PAL + DMKR 008D PRO goggles',
    fpv_specs_title: 'Custom 5" Build Specs',
    spec_radio: 'Radio System',
    spec_fc: 'FC Stack',
    spec_gyro: 'Gyroscope',
    spec_motors: 'Motors',
    spec_nav: 'Navigation',
    spec_vtx: 'Video TX',
    spec_goggles: 'Goggles',
    spec_license: 'License',
    certs_tag: '06 / Certifications',
    certs_title: 'Education & Certifications',
    contact_tag: '07 / Contact',
    contact_title: "Let's Connect",
    contact_sub: 'Open to collaborations, research projects, and new opportunities.',
    contact_card_title: 'Get in Touch',
    contact_city: 'Udine, Italy',
    footer_built: 'Designed & built by <strong>Ruggero Cadamuro</strong> · Udine, Italy',
    footer_rights: 'All rights reserved.',
    local_time_label: 'Local time',
    typed_phrases: ['Embedded Systems Developer', 'IoT & Robotics Engineer', 'FPV Drone Pilot', 'Industrial Automation', 'Scientific Innovator', 'Siemens PLC Programmer'],
    nav_about: 'About',
    nav_skills: 'Skills',
    nav_projects: 'Projects',
    nav_awards: 'Awards',
    nav_fpv: 'FPV',
    nav_certs: 'Certs',
    nav_contact: 'Contact',
  },
  es: {
    hero_badge: 'Abierto a Oportunidades',
    hero_desc: 'Construyendo puentes entre hardware y software desde Udine, Italia. Sistemas embebidos, IoT, automatización industrial e ingeniería FPV.',
    hero_cta_projects: 'Ver Proyectos',
    hero_cta_contact: 'Contactar',
    stat_repos: 'Repos GitHub',
    stat_awards: 'Premios Int\'l',
    stat_certs: 'Certificaciones',
    scroll: 'Desplazar',
    about_tag: '01 / Sobre Mí',
    about_title: 'Quién Soy',
    about_status: 'Graduado — 2025',
    about_p1: 'Me gradué como <strong>Técnico en Automatización</strong> en el <strong>ISIS Arturo Malignani, Udine</strong>. Mi enfoque está en la intersección entre automatización industrial, robótica y sistemas embebidos. En septiembre comenzaré <strong>Ingeniería Electrónica</strong> en la <strong>Universidad de Udine</strong>.',
    about_p2: 'Como <strong>Desarrollador de Sistemas Embebidos</strong> y <strong>Especialista IoT</strong>, desarrollo firmware para microcontroladores (ESP32, Arduino) en <strong>C/C++</strong>, implemento <strong>Filtros de Kalman</strong> y gestiono protocolos de comunicación (UART, I2C, SPI) para controladores de motor como VESC. También programo <strong>PLCs Siemens</strong> con <strong>KOP / LAD</strong>.',
    about_p3: 'Piloto FPV profesional — <strong>Licencia EASA A1/A3</strong>. Diseño, construyo y ajusto drones personalizados para vuelo de largo alcance y freestyle.',
    skills_tag: '02 / Habilidades',
    skills_title: 'Lenguajes & Herramientas',
    skills_cat_prog: 'Programación',
    skills_cat_hw: 'Hardware & Embebido',
    skills_cat_proto: 'Protocolos & Comunicación',
    projects_tag: '03 / Proyectos',
    projects_title: 'Trabajos Destacados',
    proj1_desc: 'Firmware ESP32-S3 para HUD de e-bike con VESC. Comunicación BLE + telemetría VESC = pantalla de navegación en tiempo real con integración de Google Maps.',
    proj2_desc: 'HUD inteligente para vehículos VESC: Navegación Google Maps y Telemetría en tiempo real en Android vía BLE. App companion completa para control de e-bike.',
    proj3_desc: 'Librería pública para comunicación entre placas ESP/Arduino con UART usando HardwareSerial + Comunicación BLE usando ESP32 C3 como adaptador.',
    proj4_desc: 'Código de ejemplo y configuración PlatformIO para la pantalla CrowPanel ESP32 S3 de 5.0 pulgadas. Incluye integración táctil, gráficos y periféricos.',
    proj5_desc: 'Proyecto de investigación premiado sobre tecnología sostenible de e-bikes. Ganó el FAST Nacional 2025 y representó a Italia en la International Greenwich Olympiad (IGO) en Londres.',
    proj6_desc: 'Proyecto de investigación innovador sobre iluminación. Finalista en Regeneron ISEF 2024 (Los Ángeles) y receptor del Premio de la Comisión Europea por excelencia científica en FAST Milán.',
    view_code: 'Ver Código →',
    view_all_repos: 'Ver los 21 Repositorios en GitHub',
    awards_tag: '04 / Premios',
    awards_title: 'Premios Científicos Internacionales',
    award1_sub: 'International Greenwich Olympiad',
    award1_badge: 'Delegado Italiano',
    award2_sub: 'Feria Nacional de Ciencias',
    award2_badge: 'Ganador Nacional',
    award3_sub: 'Los Ángeles — La feria científica más grande del mundo',
    award3_badge: 'Finalista',
    award4_sub: 'Feria Nacional de Ciencias',
    award4_badge: 'Premio Comisión EU',
    fpv_tag: '05 / FPV',
    fpv_title: 'Ingeniería FPV',
    fpv_desc: 'Piloto FPV profesional certificado <strong>EASA A1/A3</strong>, especializado en <strong>Long Range & Freestyle</strong>. Diseño, construyo y ajusto drones de carreras 5" personalizados desde cero — desde la selección de componentes hasta el ajuste PID.',
    fpv_hl1: 'Enlace de control de latencia ultra-baja',
    fpv_hl2: 'Controlador de radio de precisión',
    fpv_hl3: '1200TVL PAL + gafas DMKR 008D PRO',
    fpv_specs_title: 'Especificaciones Build 5" Personalizado',
    spec_radio: 'Sistema Radio',
    spec_fc: 'FC Stack',
    spec_gyro: 'Giroscopio',
    spec_motors: 'Motores',
    spec_nav: 'Navegación',
    spec_vtx: 'Video TX',
    spec_goggles: 'Gafas',
    spec_license: 'Licencia',
    certs_tag: '06 / Certificaciones',
    certs_title: 'Formación & Certificaciones',
    contact_tag: '07 / Contacto',
    contact_title: 'Conectemos',
    contact_sub: 'Abierto a colaboraciones, proyectos de investigación y nuevas oportunidades.',
    contact_card_title: 'Contactar',
    contact_city: 'Udine, Italia',
    footer_built: 'Diseñado y desarrollado por <strong>Ruggero Cadamuro</strong> · Udine, Italia',
    footer_rights: 'Todos los derechos reservados.',
    local_time_label: 'Hora local',
    typed_phrases: ['Desarrollador Sistemas Embebidos', 'Ingeniero IoT & Robótica', 'Piloto FPV', 'Automatización Industrial', 'Innovador Científico', 'Programador PLC Siemens'],
    nav_about: 'Sobre mí',
    nav_skills: 'Habilidades',
    nav_projects: 'Proyectos',
    nav_awards: 'Premios',
    nav_fpv: 'FPV',
    nav_certs: 'Certs',
    nav_contact: 'Contacto',
  },
  de: {
    hero_badge: 'Offen für Möglichkeiten',
    hero_desc: 'Ich baue Hardware-Software-Brücken aus Udine, Italien. Eingebettete Systeme, IoT, industrielle Automatisierung & FPV-Engineering.',
    hero_cta_projects: 'Projekte ansehen',
    hero_cta_contact: 'Kontakt aufnehmen',
    stat_repos: 'GitHub Repos',
    stat_awards: 'Int\'l Preise',
    stat_certs: 'Zertifikate',
    scroll: 'Scrollen',
    about_tag: '01 / Über mich',
    about_title: 'Wer ich bin',
    about_status: 'Abschluss — 2025',
    about_p1: 'Ich habe meinen Abschluss als <strong>Automatisierungstechniker</strong> am <strong>ISIS Arturo Malignani, Udine</strong> gemacht. Mein Fokus liegt an der Schnittstelle von industrieller Automatisierung, Robotik und eingebetteten Systemen. Im September beginne ich das Studium der <strong>Elektrotechnik</strong> an der <strong>Universität Udine</strong>.',
    about_p2: 'Als <strong>Embedded-Systems-Entwickler</strong> und <strong>IoT-Spezialist</strong> entwickle ich Firmware für Mikrocontroller (ESP32, Arduino) in <strong>C/C++</strong>, implementiere <strong>Kalman-Filter</strong> und verwalte Kommunikationsprotokolle (UART, I2C, SPI) für Motorsteuerungen wie VESC. Ich programmiere auch <strong>Siemens-SPSen</strong> mit <strong>KOP / LAD</strong>.',
    about_p3: 'Professioneller FPV-Drohnenpilot — <strong>EASA A1/A3 lizenziert</strong>. Ich entwerfe, baue und stimme maßgeschneiderte Drohnen für Langstrecken- und Freestyle-Flug ab.',
    skills_tag: '02 / Fähigkeiten',
    skills_title: 'Sprachen & Werkzeuge',
    skills_cat_prog: 'Programmierung',
    skills_cat_hw: 'Hardware & Embedded',
    skills_cat_proto: 'Protokolle & Kommunikation',
    projects_tag: '03 / Projekte',
    projects_title: 'Ausgewählte Arbeiten',
    proj1_desc: 'ESP32-S3-Firmware für VESC-betriebenes E-Bike-HUD. BLE-Kommunikation + VESC-Telemetrie = Echtzeit-Navigationsanzeige mit Google Maps-Integration.',
    proj2_desc: 'Intelligentes HUD für VESC-Fahrzeuge: Google Maps-Navigation & Echtzeit-Telemetrie auf Android via BLE. Vollständige Begleit-App für E-Bike-Steuerung.',
    proj3_desc: 'Öffentliche Bibliothek für die Kommunikation zwischen ESP/Arduino-Boards mit UART über HardwareSerial + BLE-Kommunikation mit ESP32 C3 als Adapter.',
    proj4_desc: 'Beispielcode und PlatformIO-Konfiguration für das CrowPanel ESP32 S3 5,0-Zoll-Display. Enthält Touch-, Grafik- und Peripherieintegration.',
    proj5_desc: 'Preisgekröntes Forschungsprojekt über nachhaltige E-Bike-Technologie. Gewann den FAST National 2025 und vertrat Italien bei der International Greenwich Olympiad (IGO) in London.',
    proj6_desc: 'Innovatives Beleuchtungsforschungsprojekt. Finalist beim Regeneron ISEF 2024 (Los Angeles) und Empfänger des Preises der Europäischen Kommission für wissenschaftliche Exzellenz beim FAST Mailand.',
    view_code: 'Code ansehen →',
    view_all_repos: 'Alle 21 Repositories auf GitHub ansehen',
    awards_tag: '04 / Auszeichnungen',
    awards_title: 'Internationale Wissenschaftspreise',
    award1_sub: 'International Greenwich Olympiad',
    award1_badge: 'Italienischer Delegierter',
    award2_sub: 'Nationale Wissenschaftsmesse',
    award2_badge: 'Nationaler Gewinner',
    award3_sub: 'Los Angeles — Weltgrößte Wissenschaftsmesse',
    award3_badge: 'Finalist',
    award4_sub: 'Nationale Wissenschaftsmesse',
    award4_badge: 'EU-Kommissionspreis',
    fpv_tag: '05 / FPV',
    fpv_title: 'FPV-Engineering',
    fpv_desc: 'Zertifizierter <strong>EASA A1/A3</strong> professioneller FPV-Pilot, spezialisiert auf <strong>Long Range & Freestyle</strong>. Ich entwerfe, baue und stimme maßgeschneiderte 5"-Renndrohnen von Grund auf ab — von der Komponentenauswahl bis zum PID-Tuning.',
    fpv_hl1: 'Steuerverbindung mit ultra-niedriger Latenz',
    fpv_hl2: 'Präzisions-Funksteuerung',
    fpv_hl3: '1200TVL PAL + DMKR 008D PRO Brille',
    fpv_specs_title: 'Benutzerdefinierte 5"-Build-Spezifikationen',
    spec_radio: 'Funksystem',
    spec_fc: 'FC Stack',
    spec_gyro: 'Gyroskop',
    spec_motors: 'Motoren',
    spec_nav: 'Navigation',
    spec_vtx: 'Video TX',
    spec_goggles: 'Brille',
    spec_license: 'Lizenz',
    certs_tag: '06 / Zertifikate',
    certs_title: 'Ausbildung & Zertifikate',
    contact_tag: '07 / Kontakt',
    contact_title: 'Lass uns verbinden',
    contact_sub: 'Offen für Kooperationen, Forschungsprojekte und neue Möglichkeiten.',
    contact_card_title: 'Kontakt aufnehmen',
    contact_city: 'Udine, Italien',
    footer_built: 'Entworfen & entwickelt von <strong>Ruggero Cadamuro</strong> · Udine, Italien',
    footer_rights: 'Alle Rechte vorbehalten.',
    local_time_label: 'Ortszeit',
    typed_phrases: ['Embedded-Systems-Entwickler', 'IoT & Robotik-Ingenieur', 'FPV-Drohnenpilot', 'Industrielle Automatisierung', 'Wissenschaftlicher Innovator', 'Siemens-SPS-Programmierer'],
    nav_about: 'Über mich',
    nav_skills: 'Fähigkeiten',
    nav_projects: 'Projekte',
    nav_awards: 'Preise',
    nav_fpv: 'FPV',
    nav_certs: 'Zertif.',
    nav_contact: 'Kontakt',
  }
};

let currentLang = localStorage.getItem('lang') || 'it';

function applyTranslations(lang) {
  const t = translations[lang];
  if (!t) return;
  currentLang = lang;
  localStorage.setItem('lang', lang);
  document.documentElement.lang = lang;

  // Update all data-i18n elements (innerHTML for rich text, textContent for plain)
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) {
      // Use innerHTML only for keys that contain HTML tags
      if (t[key].includes('<')) {
        el.innerHTML = t[key];
      } else {
        el.textContent = t[key];
      }
    }
  });

  // Update typed phrases
  if (t.typed_phrases) {
    clearTimeout(typedTimeout);
    phrases.length = 0;
    t.typed_phrases.forEach(p => phrases.push(p));
    phraseIndex = 0;
    charIndex = 0;
    isDeleting = false;
    if (typedEl) typedEl.textContent = '';
    typeText();
  }

  // Update local time label
  updateLocalTime();
}

/* ── LANGUAGE SELECTOR UI ── */
const langBtn = document.getElementById('langBtn');
const langDropdown = document.getElementById('langDropdown');
const langFlag = document.getElementById('langFlag');
const langCode = document.getElementById('langCode');

const langMeta = { it: { flag: '🇮🇹', code: 'IT' }, en: { flag: '🇬🇧', code: 'EN' }, es: { flag: '🇪🇸', code: 'ES' }, de: { flag: '🇩🇪', code: 'DE' } };

function updateLangBtn(lang) {
  langFlag.textContent = langMeta[lang].flag;
  langCode.textContent = langMeta[lang].code;
  document.querySelectorAll('.lang-option').forEach(opt => {
    opt.classList.toggle('active', opt.dataset.lang === lang);
  });
}

langBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  langDropdown.classList.toggle('open');
});

document.querySelectorAll('.lang-option').forEach(opt => {
  opt.addEventListener('click', () => {
    const lang = opt.dataset.lang;
    updateLangBtn(lang);
    applyTranslations(lang);
    langDropdown.classList.remove('open');
  });
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('#langSelector')) {
    langDropdown.classList.remove('open');
  }
});

// Override local time to use current language label
const _origUpdateLocalTime = updateLocalTime;
updateLocalTime = function() {
  const el = document.getElementById('localTime');
  if (!el) return;
  const now = new Date();
  const options = { timeZone: 'Europe/Rome', hour: '2-digit', minute: '2-digit', hour12: false };
  const localeMap = { it: 'it-IT', en: 'en-GB', es: 'es-ES', de: 'de-DE' };
  const time = now.toLocaleTimeString(localeMap[currentLang] || 'it-IT', options);
  const label = (translations[currentLang] || translations.it).local_time_label;
  el.textContent = `${label}: ${time} CET`;
};

// Init with saved or default language
updateLangBtn(currentLang);
applyTranslations(currentLang);
