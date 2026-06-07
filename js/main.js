/* =============================================
   PORTFOLIO - main.js
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  // ─── NAVBAR SCROLL ────────────────────────────
  const navbar = document.getElementById('navbar');
  const handleNavbarScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });

  // ─── HAMBURGER MENU ───────────────────────────
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close nav when a link is clicked
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // ─── ACTIVE NAV LINK ON SCROLL ────────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinksAll = document.querySelectorAll('.nav-link');

  const updateActiveLink = () => {
    const scrollY = window.scrollY + 100;
    let current = '';

    sections.forEach(section => {
      if (scrollY >= section.offsetTop) {
        current = section.getAttribute('id');
      }
    });

    navLinksAll.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  };

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();

  // ─── SCROLL ANIMATIONS ────────────────────────
  const animateElements = document.querySelectorAll('[data-animate], .timeline-item');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        // Optionally unobserve after animating:
        // observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -30px 0px'
  });

  animateElements.forEach(el => observer.observe(el));

  // ─── PROJECT FILTER ───────────────────────────
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      projectCards.forEach(card => {
        const category = card.dataset.category;
        const show = filter === 'all' || category === filter;

        if (show) {
          card.classList.remove('hide-filter', 'hidden');
        } else {
          card.classList.add('hide-filter');
          setTimeout(() => {
            if (card.classList.contains('hide-filter')) {
              card.classList.add('hidden');
            }
          }, 350);
        }
      });
    });
  });

  // ─── BACK TO TOP ──────────────────────────────
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    backToTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ─── SMOOTH SCROLL FOR ALL ANCHORS ────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ─── TYPEWRITER EFFECT (Hero Title) ───────────
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) {
    const titles = [
      'Web Developer & Animation 2D & 3D',
      'Frontend Developer',
      'Animation ',
      'Digital Creator'
    ];
    let titleIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let pause = false;

    const type = () => {
      const current = titles[titleIdx];

      if (deleting) {
        heroTitle.textContent = current.slice(0, --charIdx);
      } else {
        heroTitle.textContent = current.slice(0, ++charIdx);
      }

      let delay = deleting ? 40 : 80;

      if (!deleting && charIdx === current.length) {
        pause = true;
        delay = 2200;
        deleting = true;
      } else if (deleting && charIdx === 0) {
        deleting = false;
        titleIdx = (titleIdx + 1) % titles.length;
        delay = 300;
      }

      setTimeout(type, delay);
    };

    // Start after initial animation delay
    setTimeout(type, 1500);
  }

  // ─── STAT COUNTER ANIMATION ───────────────────
  const statNumbers = document.querySelectorAll('.stat-number');

  const animateCounter = (el) => {
    const raw = el.textContent;
    const hasPlus = raw.includes('+');
    const target = parseInt(raw);
    const duration = 1500;
    const start = performance.now();

    const update = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(target * ease);
      el.textContent = value + (hasPlus ? '+' : '');
      if (progress < 1) requestAnimationFrame(update);
    };

    requestAnimationFrame(update);
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => counterObserver.observe(el));

  // ─── CURSOR TRAIL (subtle) ────────────────────
  // Only on desktop
  if (window.matchMedia('(pointer: fine)').matches) {
    let dots = [];
    const NUM_DOTS = 6;

    for (let i = 0; i < NUM_DOTS; i++) {
      const dot = document.createElement('div');
      dot.style.cssText = `
        position: fixed;
        pointer-events: none;
        z-index: 9999;
        width: ${4 + i}px;
        height: ${4 + i}px;
        border-radius: 50%;
        background: rgba(91, 94, 244, ${0.3 - i * 0.04});
        transform: translate(-50%, -50%);
        transition: opacity 0.3s;
      `;
      document.body.appendChild(dot);
      dots.push({ el: dot, x: 0, y: 0 });
    }

    let mouseX = 0, mouseY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    const animateDots = () => {
      dots[0].x = mouseX;
      dots[0].y = mouseY;

      for (let i = 1; i < dots.length; i++) {
        dots[i].x += (dots[i - 1].x - dots[i].x) * 0.35;
        dots[i].y += (dots[i - 1].y - dots[i].y) * 0.35;
        dots[i].el.style.left = dots[i].x + 'px';
        dots[i].el.style.top = dots[i].y + 'px';
      }

      dots[0].el.style.left = dots[0].x + 'px';
      dots[0].el.style.top = dots[0].y + 'px';

      requestAnimationFrame(animateDots);
    };

    animateDots();
  }

  // ─── HERO IMAGE FALLBACK ───────────────────────
  // Show initials if hero photo not found
  const heroPhoto = document.querySelector('.hero-photo');
  if (heroPhoto) {
    heroPhoto.addEventListener('error', () => {
      heroPhoto.style.display = 'none';
      const wrapper = heroPhoto.parentElement;
      const placeholder = document.createElement('div');
      placeholder.style.cssText = `
        width: 100%;
        height: 100%;
        border-radius: 30px;
        background: linear-gradient(135deg, #1a1a2e 0%, #2d2d5e 50%, #5b5ef4 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: 'Syne', sans-serif;
        font-size: 5rem;
        font-weight: 800;
        color: rgba(255,255,255,0.15);
        letter-spacing: -0.05em;
        position: relative;
        z-index: 2;
      `;
      placeholder.textContent = 'DP';
      wrapper.insertBefore(placeholder, heroPhoto);
    });
  }

  // ─── PROJECT CARD IMAGE FALLBACK ──────────────
  document.querySelectorAll('.project-img img').forEach((img, i) => {
    const colors = [
      ['#1a1a2e', '#5b5ef4'],
      ['#0f2027', '#63cab7'],
      ['#1a0a1e', '#ff9080'],
      ['#1a1500', '#ffc850'],
      ['#0a1a1a', '#63cab7'],
      ['#1a0010', '#ff9080'],
    ];

    img.addEventListener('error', () => {
      img.style.display = 'none';
      const container = img.parentElement;
      const ph = document.createElement('div');
      const [c1, c2] = colors[i % colors.length];
      ph.style.cssText = `
        width: 100%; height: 100%;
        background: linear-gradient(135deg, ${c1}, ${c2});
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 3rem;
      `;
      ph.textContent = ['🌐', '📊', '📱', '🚀', '🛒', '🍕'][i % 6];
      container.insertBefore(ph, img);
    });
  });

  // ─── SKILL ICON FALLBACK ──────────────────────
  document.querySelectorAll('.skill-item img').forEach(img => {
    img.addEventListener('error', () => {
      const skillName = img.alt;
      img.style.display = 'none';
      const badge = document.createElement('div');
      badge.style.cssText = `
        width: 44px; height: 44px;
        display: flex; align-items: center; justify-content: center;
        background: rgba(91,94,244,0.15);
        border-radius: 10px;
        font-size: 0.65rem;
        font-weight: 700;
        color: var(--accent-light);
        text-align: center;
        padding: 4px;
      `;
      badge.textContent = skillName.slice(0, 4).toUpperCase();
      img.parentElement.insertBefore(badge, img);
    });
  });

  console.log('%c🎨 Budi Irawan Portfolio', 'color: #5b5ef4; font-size: 1.2rem; font-weight: bold;');
  console.log('%cBuilt with HTML, CSS & JavaScript', 'color: #9898b8;');

});
