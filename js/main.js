/* ==========================================================================
   PORTFOLIO - JAVASCRIPT INTERACTIONS & MOTION
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initSpaceCanvas();
  initNavbar();
  initTiltEffect();
  initProjectFilters();
  initTimelineFilters();
  initLightboxModal();
  initGameModal();
  initKelasModal();
  initBankSoalModal();
  initCounterAnimation();
  initContactForm();
});

/* --------------------------------------------------------------------------
   1. Interactive Space / Starfield Particle Canvas
   -------------------------------------------------------------------------- */
function initSpaceCanvas() {
  const canvas = document.getElementById('space-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width, height;
  let particles = [];
  const particleCount = 75; // Optimal for performance & aesthetics
  let mouse = { x: null, y: null, radius: 120 };

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
  });

  window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2 + 0.5;
      this.baseX = this.x;
      this.baseY = this.y;
      this.density = Math.random() * 20 + 5;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.alpha = Math.random() * 0.7 + 0.3;
      this.twinkleSpeed = Math.random() * 0.02 + 0.005;
      // Monochrome stars (pure white, silver, grays)
      const colors = ['#ffffff', '#f4f4f5', '#e4e4e7', '#d4d4d8', '#a1a1aa'];
      this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      // Wrap around bounds
      if (this.x < 0) this.x = width;
      if (this.x > width) this.x = 0;
      if (this.y < 0) this.y = height;
      if (this.y > height) this.y = 0;

      // Twinkle effect
      this.alpha += this.twinkleSpeed;
      if (this.alpha > 1 || this.alpha < 0.2) {
        this.twinkleSpeed = -this.twinkleSpeed;
      }

      // Mouse repulsion/interaction
      if (mouse.x !== null && mouse.y !== null) {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius;
          const directionX = (dx / distance) * force * this.density * 0.4;
          const directionY = (dy / distance) * force * this.density * 0.4;
          this.x -= directionX;
          this.y -= directionY;
        }
      }
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = Math.max(0.1, Math.min(1, this.alpha));
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();

      // Glowing aura for larger stars
      if (this.size > 1.8) {
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 8;
        ctx.arc(this.x, this.y, this.size * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  // Draw subtle connecting constellation lines
  function connect() {
    for (let a = 0; a < particles.length; a++) {
      for (let b = a + 1; b < particles.length; b++) {
        let dx = particles[a].x - particles[b].x;
        let dy = particles[a].y - particles[b].y;
        let dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 90) {
          let alpha = (1 - dist / 90) * 0.15;
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.8})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }
    connect();
    requestAnimationFrame(animate);
  }

  animate();
}

/* --------------------------------------------------------------------------
   2. Navbar Scroll & Active Section Spy
   -------------------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileMenu = document.querySelector('.mobile-nav-menu');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    // Scroll spy
    let current = '';
    const scrollPosition = window.pageYOffset + 200;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // Mobile menu toggle
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        if (mobileMenu.classList.contains('open')) {
          icon.className = 'fas fa-times';
        } else {
          icon.className = 'fas fa-bars';
        }
      }
    });

    // Close mobile menu on link click
    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        const icon = mobileToggle.querySelector('i');
        if (icon) icon.className = 'fas fa-bars';
      });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (mobileMenu.classList.contains('open') && !mobileMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
        mobileMenu.classList.remove('open');
        const icon = mobileToggle.querySelector('i');
        if (icon) icon.className = 'fas fa-bars';
      }
    });
  }
}

/* --------------------------------------------------------------------------
   3. 3D Tilt Effect on Cards (Active only on pointer/mouse devices)
   -------------------------------------------------------------------------- */
function initTiltEffect() {
  if (window.matchMedia && window.matchMedia('(hover: none)').matches) {
    return; // Skip on mobile/touch screens for maximum scroll fluidity
  }

  const tiltCards = document.querySelectorAll('.project-card, .showcase-card, .pillar-item');

  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -6; // max 6 deg
      const rotateY = ((x - centerX) / centerX) * 6;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
      card.style.transition = 'transform 0.4s ease';
    });

    card.addEventListener('mouseenter', () => {
      card.style.transition = 'none';
    });
  });
}

/* --------------------------------------------------------------------------
   4. Project Category Filtering
   -------------------------------------------------------------------------- */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category') || '';
        const categories = category.split(' ');
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   4b. Timeline Education Stage Filtering
   -------------------------------------------------------------------------- */
function initTimelineFilters() {
  const filterBtns = document.querySelectorAll('.timeline-filter-btn');
  const timelineItems = document.querySelectorAll('.timeline-item');

  if (!filterBtns.length) return;

  function applyStage(stageFilter) {
    let visibleIndex = 0;
    timelineItems.forEach((item) => {
      const itemStage = item.getAttribute('data-stage');
      if (stageFilter === 'all' || itemStage === stageFilter) {
        item.style.display = 'block';
        item.classList.remove('left', 'right');
        item.classList.add(visibleIndex % 2 === 0 ? 'left' : 'right');
        visibleIndex++;
        setTimeout(() => {
          item.style.opacity = '1';
          item.style.transform = 'translateY(0)';
        }, 10);
      } else {
        item.style.opacity = '0';
        item.style.transform = 'translateY(10px)';
        setTimeout(() => {
          item.style.display = 'none';
        }, 200);
      }
    });
  }

  // Trigger initial stage on load
  const activeBtn = document.querySelector('.timeline-filter-btn.active');
  const initialStage = activeBtn ? activeBtn.getAttribute('data-stage') : 'education';
  applyStage(initialStage);

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const stageFilter = btn.getAttribute('data-stage');
      applyStage(stageFilter);
    });
  });
}

/* --------------------------------------------------------------------------
   5. Lightbox Modal for Photography, Videos & Projects
   -------------------------------------------------------------------------- */
function initLightboxModal() {
  const modal = document.getElementById('project-modal');
  if (!modal) return;

  const closeBtn = modal.querySelector('.modal-close-btn');
  const modalMedia = modal.querySelector('.modal-media-box');
  const modalTitle = modal.querySelector('.modal-title');
  const modalDesc = modal.querySelector('.modal-desc');

  document.querySelectorAll('[data-modal-target]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const title = trigger.getAttribute('data-title') || 'Project Preview';
      const desc = trigger.getAttribute('data-desc') || '';
      const imgUrl = trigger.getAttribute('data-img') || '';
      const videoUrl = trigger.getAttribute('data-video') || '';
      const youtubeId = trigger.getAttribute('data-youtube') || '';
      const externalLink = trigger.getAttribute('data-link') || '';

      if (youtubeId) {
        let cleanId = youtubeId;
        if (cleanId.includes('youtube.com') || cleanId.includes('youtu.be')) {
          const match = cleanId.match(/(?:shorts\/|v=|youtu\.be\/)([\w-]+)/);
          if (match) cleanId = match[1];
        }
        modalMedia.innerHTML = `
          <iframe 
            src="https://www.youtube-nocookie.com/embed/${cleanId}?autoplay=1&rel=0&modestbranding=1" 
            title="${title}" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            allowfullscreen>
          </iframe>`;
      } else if (videoUrl) {
        modalMedia.innerHTML = `
          <video controls autoplay muted style="width:100%; height:100%; max-height:480px; object-fit:contain;">
            <source src="${videoUrl}" type="video/mp4">
            Your browser does not support the video tag.
          </video>`;
      } else if (imgUrl) {
        modalMedia.innerHTML = `<img src="${imgUrl}" alt="${title}" style="max-height:480px; object-fit:contain; width:100%;">`;
      }

      modalTitle.textContent = title;

      let descHtml = desc;
      if (externalLink) {
        const isYoutube = externalLink.includes('youtube.com') || externalLink.includes('youtu.be');
        const btnIcon = isYoutube ? 'fab fa-youtube' : 'fas fa-external-link-alt';
        const btnText = isYoutube ? 'Tonton di YouTube' : 'Kunjungi Live Demo / Website';
        descHtml += `
          <div style="margin-top: 1.25rem;">
            <a href="${externalLink}" target="_blank" rel="noopener" class="btn btn-primary" style="padding: 0.5rem 1.25rem; font-size: 0.85rem; display: inline-flex;">
              <i class="${btnIcon}"></i> ${btnText}
            </a>
          </div>`;
      }
      modalDesc.innerHTML = descHtml;

      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    // Clear media box immediately to stop YouTube iframe video & audio playback
    modalMedia.innerHTML = '';
  }

  closeBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   5b. Interactive Game Selection & In-Web Player Modal
   -------------------------------------------------------------------------- */
function initGameModal() {
  const gameModal = document.getElementById('game-modal');
  const triggerBtn = document.getElementById('card-game-trigger');
  if (!gameModal) return;

  const closeBtn = gameModal.querySelector('.game-modal-close');
  const selectionView = document.getElementById('game-selection-view');
  const playView = document.getElementById('game-play-view');
  const gameIframe = document.getElementById('game-iframe');
  const playingTitle = document.getElementById('playing-game-title');
  const openNewTabBtn = document.getElementById('btn-open-game-newtab');
  const backToGamesBtn = document.getElementById('btn-back-to-games');

  function openGameModal() {
    if (selectionView) selectionView.style.display = 'block';
    if (playView) playView.style.display = 'none';
    if (gameIframe) gameIframe.src = '';

    gameModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeGameModal() {
    gameModal.classList.remove('active');
    document.body.style.overflow = '';
    if (gameIframe) gameIframe.src = '';
  }

  triggerBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    openGameModal();
  });

  triggerBtn?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openGameModal();
    }
  });

  document.querySelectorAll('.btn-play-game').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const gameSrc = btn.getAttribute('data-game-src');
      const gameTitle = btn.getAttribute('data-game-title') || 'Game Player';

      if (gameIframe && playView && selectionView) {
        selectionView.style.display = 'none';
        playView.style.display = 'block';

        gameIframe.src = gameSrc;
        if (playingTitle) playingTitle.textContent = gameTitle;
        if (openNewTabBtn) openNewTabBtn.href = gameSrc;
      }
    });
  });

  backToGamesBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    if (selectionView && playView) {
      playView.style.display = 'none';
      selectionView.style.display = 'block';
      if (gameIframe) gameIframe.src = '';
    }
  });

  closeBtn?.addEventListener('click', closeGameModal);

  gameModal.addEventListener('click', (e) => {
    if (e.target === gameModal) closeGameModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && gameModal.classList.contains('active')) {
      closeGameModal();
    }
  });
}

/* --------------------------------------------------------------------------
   5c. Kelas Digital / Nocturn Learn Modal
   -------------------------------------------------------------------------- */
function initKelasModal() {
  const modal = document.getElementById('kelas-modal');
  const triggerBtn = document.getElementById('card-kelas-trigger');
  if (!modal) return;

  const closeBtn = modal.querySelector('.kelas-modal-close');

  function openModal() {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  triggerBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    openModal();
  });

  triggerBtn?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openModal();
    }
  });

  closeBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   5d. Bank Soal & Interactive Quiz Modal
   -------------------------------------------------------------------------- */
function initBankSoalModal() {
  const modal = document.getElementById('banksoal-modal');
  const triggerBtn = document.getElementById('card-banksoal-trigger');
  if (!modal) return;

  const closeBtn = modal.querySelector('.banksoal-modal-close');
  const quizButtons = modal.querySelectorAll('.quiz-opt-btn');
  const feedbackBox = document.getElementById('quiz-feedback-box');

  function openModal() {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  triggerBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    openModal();
  });

  triggerBtn?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openModal();
    }
  });

  // Quiz Options Click handler
  quizButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      quizButtons.forEach((b) => b.classList.remove('correct', 'wrong'));
      const answerType = btn.getAttribute('data-answer');

      if (answerType === 'correct') {
        btn.classList.add('correct');
        if (feedbackBox) {
          feedbackBox.className = 'quiz-feedback show-correct';
          feedbackBox.innerHTML = '<i class="fas fa-check-circle"></i> <strong>Jawaban Tepat!</strong> Logika percabangan <code>if (sampah == "Logam" || "Kaleng")</code> dengan operator OR berhasil mendeteksi dan mengarahkan kaleng aluminium ke daur ulang logam.';
        }
      } else {
        btn.classList.add('wrong');
        if (feedbackBox) {
          feedbackBox.className = 'quiz-feedback show-wrong';
          feedbackBox.innerHTML = '<i class="fas fa-times-circle"></i> <strong>Kurang Tepat.</strong> Opsi B adalah kondisi percabangan yang benar untuk memeriksa jenis kaleng/logam.';
        }
      }
    });
  });

  closeBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   6. Number Counter Animation
   -------------------------------------------------------------------------- */
function initCounterAnimation() {
  const counters = document.querySelectorAll('.stat-num[data-target]');
  let hasAnimated = false;

  function runCounters() {
    counters.forEach((counter) => {
      const target = +counter.getAttribute('data-target');
      const suffix = counter.getAttribute('data-suffix') || '';
      let count = 0;
      const speed = target / 35;

      const updateCount = () => {
        count += speed;
        if (count < target) {
          counter.innerText = Math.ceil(count) + suffix;
          requestAnimationFrame(updateCount);
        } else {
          counter.innerText = target + suffix;
        }
      };
      updateCount();
    });
  }

  window.addEventListener('scroll', () => {
    if (hasAnimated) return;
    const aboutSection = document.getElementById('about');
    if (!aboutSection) return;

    const rect = aboutSection.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.75) {
      runCounters();
      hasAnimated = true;
    }
  });
}

/* --------------------------------------------------------------------------
   7. Contact Form Handling
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim Pesan...';

    // Simulate sending / success message
    setTimeout(() => {
      submitBtn.innerHTML = '<i class="fas fa-check"></i> Pesan Terkirim!';
      submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
      form.reset();

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        submitBtn.style.background = '';
      }, 3500);
    }, 1200);
  });
}
