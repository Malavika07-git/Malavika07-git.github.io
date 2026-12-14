/* ==========================================================================
   Malavika M Pillai — Portfolio Interactions & Motion Choreography
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     Project Architecture Metadata (100% grounded in Malavika07-git repos)
     ------------------------------------------------------------------------ */
  const PROJECTS = {
    'food-delivery': {
      title: 'Annapurna Kitchen — Food Ordering with WhatsApp API',
      kicker: 'Full-Stack Web App · Live on Vercel',
      image: 'assets/project-food.jpg',
      alt: 'Editorial illustration for Annapurna Kitchen food ordering platform',
      summary:
        'A direct, commission-free customer food ordering platform. Customers browse a responsive menu, build their cart, and check out while an Express backend records orders, alerts the shop owner on WhatsApp, and handles Razorpay online payment order creation.',
      highlights: [
        'Self-contained, zero-build frontend with interactive menu, dietary flags, cart state, and checkout flow.',
        'Node.js + Express backend (server.js) persisting incoming orders and exposing clean REST endpoints.',
        'Automated owner order notifications integrated with Meta WhatsApp Cloud API.',
        'Online payment order generation wired through the official Razorpay SDK.',
        'Deployed live on Vercel with seamless demo fallback when running standalone.'
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express', 'Meta WhatsApp Cloud API', 'Razorpay', 'Vercel'],
      repoUrl: 'https://github.com/Malavika07-git/food_delivery-app-with-whatsapp-API',
      liveUrl: 'https://food-delivery-app-with-whatsapp-api.vercel.app'
    },
    'lms-fastapi': {
      title: 'LMS Backend API (FastAPI)',
      kicker: 'Backend Architecture · Python & SQLAlchemy',
      image: 'assets/project-lms.jpg',
      alt: 'Modular isometric architecture representing the LMS FastAPI backend',
      summary:
        'A structured Learning Management System backend engineered with FastAPI, SQLAlchemy ORM, and Pydantic validation. Organized into dedicated routers serving administrators, faculty members, and students.',
      highlights: [
        '15+ modular FastAPI routers separating students, courses, grades, attendance, resources, continual evaluation, and announcements.',
        'Role-grouped endpoints for admin dashboards & reporting, faculty management, and student profiles & progress.',
        'SQLAlchemy 2.0 relational models paired with SQLite persistence and Pydantic v2 schemas.',
        'Authentication utilities built with Passlib/bcrypt password hashing and python-jose JWT support.'
      ],
      tags: ['Python', 'FastAPI', 'SQLAlchemy', 'Pydantic', 'SQLite', 'JWT / Passlib', 'Uvicorn'],
      repoUrl: 'https://github.com/Malavika07-git/lms_fastapi'
    },
    'cybersecurity-classifier': {
      title: 'Cybersecurity Network Traffic Classifier',
      kicker: 'Machine Learning · Intrusion Detection',
      image: 'assets/project-cyber.jpg',
      alt: 'Concentric network traffic classification diagram',
      summary:
        'An interactive machine learning application built with Streamlit and Scikit-learn that trains on the NSL-KDD benchmark dataset to distinguish normal network traffic from malicious intrusions.',
      highlights: [
        'End-to-end preprocessing pipeline handling categorical encoding and train/test feature column alignment.',
        'Trains a 100-estimator Random Forest classifier directly on KDDTrain+ and evaluates on KDDTest+.',
        'Renders precision/recall classification reports and Seaborn confusion matrix heatmaps inside Streamlit.',
        'Includes an interactive manual feature input panel for real-time traffic classification demos.'
      ],
      tags: ['Python', 'Scikit-learn', 'Random Forest', 'Streamlit', 'Pandas', 'Seaborn', 'Matplotlib', 'NSL-KDD'],
      repoUrl: 'https://github.com/Malavika07-git/Cybersecurityclassifier'
    },
    'deeplearning-mnist': {
      title: 'MNIST Handwritten Digit Classifier (CNN)',
      kicker: 'Deep Learning · Computer Vision',
      image: 'assets/project-mnist.jpg',
      alt: 'Pixel matrix transitioning into curves representing convolutional neural networks',
      summary:
        'A Convolutional Neural Network built with TensorFlow and Keras to recognize handwritten digits across the 70,000-image MNIST dataset, developed and trained with GPU acceleration in Google Colab.',
      highlights: [
        'Processes 28×28 grayscale images across 10 digit classes (0–9).',
        'Layered CNN architecture combining Conv2D feature extraction, MaxPooling downsampling, and Dense classification layers.',
        'Reproducible Jupyter Notebook workflow documented for quick cloning and GPU training in Google Colab.'
      ],
      tags: ['Python', 'TensorFlow', 'Keras', 'CNN', 'Jupyter Notebook', 'Google Colab'],
      repoUrl: 'https://github.com/Malavika07-git/DeeplearningMNIST'
    },
    'dsa-timetable': {
      title: 'DSA Prep & Study Timetable',
      kicker: 'Frontend Web Tool · Interview Preparation',
      image: 'assets/project-timetable.jpg',
      alt: 'Algorithmic tree and structured timetable illustration',
      summary:
        'A clean, focused web planner tailored for Data Structures & Algorithms interview preparation—organizing topics and daily practice blocks in a distraction-free interface.',
      highlights: [
        'Single-file, lightweight HTML/CSS/JS architecture that loads instantaneously anywhere.',
        'Structured topic-by-topic schedule designed specifically for technical internship preparation.',
        'Responsive layout built for quick daily check-ins on desktop or mobile.'
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript'],
      repoUrl: 'https://github.com/Malavika07-git/DSAtimetable-preparation'
    },
    'password-generator': {
      title: 'The Password Generator',
      kicker: 'Python Utility · CLI Tool',
      image: 'assets/project-vault.jpg',
      alt: 'Geometric cryptographic tumblers illustration',
      summary:
        'A fast, zero-dependency Python command-line utility that creates randomized strong passwords combining uppercase letters, lowercase letters, digits, and punctuation.',
      highlights: [
        'Pure Python standard library implementation with zero third-party dependencies.',
        'Combines full ASCII character classes for high-entropy password generation.',
        'Instant terminal execution with clear setup documentation.'
      ],
      tags: ['Python', 'CLI', 'Standard Library'],
      repoUrl: 'https://github.com/Malavika07-git/the-password-genertator'
    }
  };

  /* ------------------------------------------------------------------------
     Theme Toggle (Light Editorial / Dark Studio)
     ------------------------------------------------------------------------ */
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
      themeToggle.setAttribute('aria-label', 'Switch to light theme');
    } else {
      root.removeAttribute('data-theme');
      themeToggle.setAttribute('aria-label', 'Switch to dark theme');
    }
  }

  const savedTheme = localStorage.getItem('malavika-portfolio-theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    applyTheme(savedTheme);
  }

  themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('malavika-portfolio-theme', next);
  });

  /* ------------------------------------------------------------------------
     Scroll Progress Hairline & Sticky Header Border + Active Nav Spy
     ------------------------------------------------------------------------ */
  const scrollBar = document.getElementById('scroll-progress-bar');
  const siteHeader = document.getElementById('site-header');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const trackedSections = navLinks
    .map((link) => document.getElementById(link.dataset.nav))
    .filter(Boolean);

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      scrollBar.style.width = `${pct}%`;

      siteHeader.classList.toggle('is-scrolled', scrollTop > 16);

      // Active section detection
      let activeId = '';
      const offset = 160;
      for (const sec of trackedSections) {
        if (scrollTop >= sec.offsetTop - offset) {
          activeId = sec.id;
        }
      }
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.dataset.nav === activeId);
      });

      ticking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function setDrawerOpen(open) {
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  mobileToggle.addEventListener('click', () => {
    setDrawerOpen(!mobileDrawer.classList.contains('is-open'));
  });

  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  /* ------------------------------------------------------------------------
     Kinetic Role Rotator in Hero
     ------------------------------------------------------------------------ */
  const roleTrack = document.getElementById('role-track');
  if (roleTrack && !prefersReducedMotion) {
    const items = roleTrack.querySelectorAll('.role-item');
    let roleIdx = 0;
    window.setInterval(() => {
      roleIdx = (roleIdx + 1) % items.length;
      roleTrack.style.transform = `translateY(-${roleIdx * 1.5}em)`;
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     Subtle Cursor Tilt on Hero Artwork & Magnetic Primary CTAs
     ------------------------------------------------------------------------ */
  if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    const tiltFrame = document.getElementById('hero-tilt-frame');
    if (tiltFrame) {
      tiltFrame.addEventListener('mousemove', (e) => {
        const rect = tiltFrame.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        tiltFrame.style.transform = `perspective(900px) rotateX(${(-y * 4.5).toFixed(2)}deg) rotateY(${(x * 4.5).toFixed(2)}deg)`;
      });
      tiltFrame.addEventListener('mouseleave', () => {
        tiltFrame.style.transform = '';
      });
    }

    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.16;
        btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     Scroll-Triggered Reveal Choreography
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     Project Category Filtering
     ------------------------------------------------------------------------ */
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const allProjectEls = Array.from(document.querySelectorAll('[data-project-id].spotlight-card, [data-project-id].project-card'));

  function setCategoryFilter(category) {
    filterBtns.forEach((btn) => {
      const active = btn.dataset.filter === category;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    allProjectEls.forEach((card) => {
      const match = category === 'all' || card.dataset.category === category;
      card.classList.toggle('is-hidden', !match);
      if (match) {
        card.classList.add('is-visible');
      }
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      clearSkillHighlight();
      setCategoryFilter(btn.dataset.filter);
    });
  });

  /* ------------------------------------------------------------------------
     Interactive Skill Explorer -> Cross-Highlight Projects
     ------------------------------------------------------------------------ */
  const skillChips = Array.from(document.querySelectorAll('.skill-chip'));
  const skillBanner = document.getElementById('skill-match-banner');
  const skillMatchText = document.getElementById('skill-match-text');
  const skillClearBtn = document.getElementById('skill-clear-btn');
  let activeSkill = null;

  function clearSkillHighlight() {
    activeSkill = null;
    skillChips.forEach((chip) => chip.classList.remove('is-selected'));
    allProjectEls.forEach((card) => {
      card.classList.remove('is-highlighted', 'is-dimmed');
    });
    skillBanner.classList.remove('is-visible');
  }

  skillChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const skill = chip.dataset.skill;
      if (activeSkill === skill) {
        clearSkillHighlight();
        return;
      }

      // Reset category filter to 'all' so every matching project is visible
      setCategoryFilter('all');
      activeSkill = skill;

      skillChips.forEach((c) => c.classList.toggle('is-selected', c.dataset.skill === skill));

      const matchedNames = [];
      allProjectEls.forEach((card) => {
        const skills = (card.dataset.skills || '').split(/\s+/);
        const hasSkill = skills.includes(skill);
        card.classList.toggle('is-highlighted', hasSkill);
        card.classList.toggle('is-dimmed', !hasSkill);
        if (hasSkill) {
          const meta = PROJECTS[card.dataset.projectId];
          if (meta) matchedNames.push(meta.title.split(' — ')[0]);
        }
      });

      const label = chip.textContent.trim();
      skillMatchText.innerHTML =
        matchedNames.length > 0
          ? `<strong>${label}</strong> is used in ${matchedNames.length} ${matchedNames.length === 1 ? 'project' : 'projects'}: <strong>${matchedNames.join(', ')}</strong>.`
          : `Showing projects related to <strong>${label}</strong>.`;
      skillBanner.classList.add('is-visible');
    });
  });

  skillClearBtn.addEventListener('click', clearSkillHighlight);

  /* ------------------------------------------------------------------------
     Project Architecture Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalImg = document.getElementById('modal-image');
  const modalKicker = document.getElementById('modal-kicker');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalTags = document.getElementById('modal-tags');
  const modalActions = document.getElementById('modal-actions');

  let lastFocusedEl = null;

  function openProjectModal(projectId) {
    const project = PROJECTS[projectId];
    if (!project) return;

    lastFocusedEl = document.activeElement;
    modalImg.src = project.image;
    modalImg.alt = project.alt;
    modalKicker.textContent = project.kicker;
    modalTitle.textContent = project.title;
    modalSummary.textContent = project.summary;

    modalHighlights.innerHTML = '';
    project.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalTags.innerHTML = '';
    project.tags.forEach((tag) => {
      const li = document.createElement('li');
      li.className = 'tag';
      li.textContent = tag;
      modalTags.appendChild(li);
    });

    modalActions.innerHTML = '';
    if (project.liveUrl) {
      const liveLink = document.createElement('a');
      liveLink.href = project.liveUrl;
      liveLink.target = '_blank';
      liveLink.rel = 'noopener noreferrer';
      liveLink.className = 'btn btn--primary';
      liveLink.textContent = 'Open Live App ↗';
      modalActions.appendChild(liveLink);
    }

    const repoLink = document.createElement('a');
    repoLink.href = project.repoUrl;
    repoLink.target = '_blank';
    repoLink.rel = 'noopener noreferrer';
    repoLink.className = project.liveUrl ? 'btn btn--secondary' : 'btn btn--primary';
    repoLink.textContent = 'View on GitHub ↗';
    modalActions.appendChild(repoLink);

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalCloseBtn.focus();
  }

  function closeProjectModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll('.project-inspect-btn').forEach((btn) => {
    btn.addEventListener('click', () => openProjectModal(btn.dataset.projectId));
  });

  modalCloseBtn.addEventListener('click', closeProjectModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeProjectModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal.classList.contains('is-open')) closeProjectModal();
      if (mobileDrawer.classList.contains('is-open')) setDrawerOpen(false);
    }
  });

  /* ------------------------------------------------------------------------
     Copy to Clipboard + Toast Feedback
     ------------------------------------------------------------------------ */
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2600);
  }

  document.querySelectorAll('.copy-btn[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        const temp = document.createElement('textarea');
        temp.value = value;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
        showToast(`Copied: ${value}`);
      }
    });
  });

  /* ------------------------------------------------------------------------
     Dynamic Footer Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
