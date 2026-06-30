/*
 * Greenfield Academy — Main JavaScript
 * Abuja, Nigeria
 */

// ============================================================
// SUPABASE CONFIG (contact form submissions)
// ============================================================
const SUPABASE_URL  = 'https://yaqycebjhtjquzszqlkn.supabase.co';
const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlhcXljZWJqaHRqcXV6c3pxbGtuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI3NTg5MDMsImV4cCI6MjA5ODMzNDkwM30.2_jw-Erb3HbV6D5ZGZgAofOHXYfaNVz8skBaMA2MmK4';

async function saveContactSubmission(data) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/contact_submissions`, {
    method:  'POST',
    headers: {
      'Content-Type':  'application/json',
      'apikey':        SUPABASE_ANON,
      'Authorization': `Bearer ${SUPABASE_ANON}`,
      'Prefer':        'return=minimal',
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
}

// ============================================================
// HAMBURGER MENU
// ============================================================
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('navMenu');
  if (!hamburger || !navMenu) return;

  hamburger.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    hamburger.classList.toggle('active', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  // Close on link click
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      hamburger.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navMenu.classList.contains('open')) {
      navMenu.classList.remove('open');
      hamburger.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

// ============================================================
// STICKY NAV SHADOW
// ============================================================
function initNavScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  const update = () => navbar.style.boxShadow = window.scrollY > 40
    ? '0 4px 24px rgba(0,53,128,0.18)'
    : '0 2px 20px rgba(0,53,128,0.12)';
  window.addEventListener('scroll', update, { passive: true });
}

// ============================================================
// ACTIVE NAV LINK
// ============================================================
function initActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a').forEach(a => {
    const href = a.getAttribute('href') || '';
    if (href === page || (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

// ============================================================
// SCROLL-TO-TOP BUTTON
// ============================================================
function initScrollTop() {
  const btn = document.getElementById('scrollTopBtn');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ============================================================
// SCROLL ANIMATIONS (Intersection Observer)
// ============================================================
function initScrollAnimations() {
  const elements = document.querySelectorAll('.animate-on-scroll');
  if (!elements.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => obs.observe(el));
}

// ============================================================
// ANIMATED STAT COUNTERS
// ============================================================
function animateCounter(el, target, duration = 1800, suffix = '') {
  const startTime = performance.now();
  const isDecimal = target % 1 !== 0;

  function tick(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const value = isDecimal ? (target * ease).toFixed(1) : Math.floor(target * ease);
    el.textContent = value + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        animateCounter(el, target, 1800, suffix);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => obs.observe(c));
}

// ============================================================
// TESTIMONIAL CAROUSEL
// ============================================================
function initCarousel() {
  const track = document.querySelector('.testimonial-slides');
  if (!track) return;

  const slides    = track.querySelectorAll('.testimonial-slide');
  const dots      = document.querySelectorAll('.carousel-dot');
  const prevBtn   = document.querySelector('.carousel-prev');
  const nextBtn   = document.querySelector('.carousel-next');
  let current     = 0;
  let autoInterval;

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function startAuto() {
    autoInterval = setInterval(() => goTo(current + 1), 5000);
  }

  function stopAuto() { clearInterval(autoInterval); }

  if (nextBtn) nextBtn.addEventListener('click', () => { stopAuto(); goTo(current + 1); startAuto(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { stopAuto(); goTo(current - 1); startAuto(); });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { stopAuto(); goTo(i); startAuto(); });
  });

  goTo(0);
  startAuto();
}

// ============================================================
// GALLERY LIGHTBOX
// ============================================================
function initLightbox() {
  const overlay  = document.getElementById('lightboxOverlay');
  const imgEl    = document.getElementById('lightboxImg');
  const closeBtn = document.getElementById('lightboxClose');
  if (!overlay || !imgEl) return;

  document.querySelectorAll('.gallery-item[data-full]').forEach(item => {
    item.addEventListener('click', () => {
      imgEl.src = item.dataset.full;
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function close() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (closeBtn) closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

// ============================================================
// NEWS MODALS
// ============================================================
function initNewsModals() {
  document.querySelectorAll('[data-modal]').forEach(trigger => {
    trigger.addEventListener('click', e => {
      e.preventDefault();
      const id = trigger.dataset.modal;
      const modal = document.getElementById(id);
      if (!modal) return;
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  document.querySelectorAll('.modal-close, .modal-overlay').forEach(el => {
    el.addEventListener('click', e => {
      if (e.target === el || el.classList.contains('modal-close')) {
        const overlay = el.closest('.modal-overlay') || el;
        overlay.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.open').forEach(m => {
        m.classList.remove('open');
        document.body.style.overflow = '';
      });
    }
  });
}

// ============================================================
// CONTACT FORM (saves to Supabase)
// ============================================================
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const submitBtn = form.querySelector('#formSubmitBtn');
  const msgBox    = form.querySelector('#formMessage');

  function showError(fieldId, msg) {
    const field = form.querySelector(`#${fieldId}`);
    const errEl = form.querySelector(`#${fieldId}Err`);
    if (field)  field.classList.add('input-error');
    if (errEl)  { errEl.textContent = msg; errEl.classList.add('visible'); }
  }

  function clearError(fieldId) {
    const field = form.querySelector(`#${fieldId}`);
    const errEl = form.querySelector(`#${fieldId}Err`);
    if (field)  field.classList.remove('input-error');
    if (errEl)  errEl.classList.remove('visible');
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // Real-time validation
  ['fullName', 'email', 'phone', 'subject', 'message'].forEach(id => {
    const el = form.querySelector(`#${id}`);
    if (el) el.addEventListener('input', () => clearError(id));
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();

    const fullName = form.querySelector('#fullName').value.trim();
    const email    = form.querySelector('#email').value.trim();
    const phone    = form.querySelector('#phone').value.trim();
    const subject  = form.querySelector('#subject').value;
    const message  = form.querySelector('#message').value.trim();

    let valid = true;

    if (!fullName) { showError('fullName', 'Please enter your full name.'); valid = false; }
    if (!email || !validateEmail(email)) { showError('email', 'Please enter a valid email address.'); valid = false; }
    if (!subject) { showError('subject', 'Please select a subject.'); valid = false; }
    if (!message) { showError('message', 'Please enter your message.'); valid = false; }

    if (!valid) return;

    // Loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';

    try {
      await saveContactSubmission({ full_name: fullName, email, phone, subject, message });

      // Success
      submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
      msgBox.className = 'form-message success';
      msgBox.innerHTML = '<i class="fas fa-check-circle"></i> Thank you, ' + fullName.split(' ')[0] + '! We will get back to you within 24 hours.';
      form.reset();

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
        msgBox.className = 'form-message';
      }, 6000);

    } catch (err) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
      msgBox.className = 'form-message error';
      msgBox.innerHTML = '<i class="fas fa-exclamation-circle"></i> An error occurred. Please try again or call us directly.';
    }
  });
}

// ============================================================
// ACADEMICS TABS (courses page)
// ============================================================
function initAcademicTabs() {
  const tabs   = document.querySelectorAll('.div-tab');
  const panels = document.querySelectorAll('.division-panel');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById(tab.dataset.target);
      if (target) target.classList.add('active');
    });
  });
}

// ============================================================
// SMOOTH ANCHOR SCROLLING
// ============================================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

// ============================================================
// NEWSLETTER FORM
// ============================================================
function initNewsletter() {
  document.querySelectorAll('.newsletter-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const input = form.querySelector('input');
      if (input && input.value.trim()) {
        const btn = form.querySelector('button');
        const original = btn.textContent;
        btn.textContent = 'Subscribed!';
        input.value = '';
        setTimeout(() => { btn.textContent = original; }, 3000);
      }
    });
  });
}

// ============================================================
// LAZY IMAGE LOADING
// ============================================================
function initLazyImages() {
  const imgs = document.querySelectorAll('img[data-src]');
  if (!imgs.length) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        obs.unobserve(img);
      }
    });
  }, { rootMargin: '200px' });

  imgs.forEach(img => obs.observe(img));
}

// ============================================================
// INIT ALL
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initHamburger();
  initNavScroll();
  initActiveNav();
  initScrollTop();
  initScrollAnimations();
  initCounters();
  initCarousel();
  initLightbox();
  initNewsModals();
  initContactForm();
  initAcademicTabs();
  initSmoothScroll();
  initNewsletter();
  initLazyImages();
});
