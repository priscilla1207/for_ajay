// ===== CURSOR GLOW =====
const cursorGlow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', e => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top = e.clientY + 'px';
});

// ===== WAVE CANVAS =====
function initWave(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, t = 0;

  function resize() {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const waves = [
      { amp: 18, freq: 0.018, speed: 0.03, alpha: 0.15, offset: 0 },
      { amp: 14, freq: 0.022, speed: 0.04, alpha: 0.12, offset: 2 },
      { amp: 10, freq: 0.03,  speed: 0.05, alpha: 0.1,  offset: 4 },
    ];
    waves.forEach(wave => {
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w; x++) {
        const y = h / 2
          + Math.sin(x * wave.freq + t * wave.speed + wave.offset) * wave.amp
          + Math.sin(x * wave.freq * 1.5 + t * wave.speed * 0.7) * (wave.amp * 0.5);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fillStyle = `rgba(135, 206, 235, ${wave.alpha})`;
      ctx.fill();
    });
    t++;
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  draw();
}

initWave('waveCanvas');
initWave('finalWave');

// ===== PARTICLES =====
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 2;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random() * 100}%;
      bottom:${Math.random() * 30}%;
      animation-duration:${Math.random() * 8 + 6}s;
      animation-delay:${Math.random() * 6}s;
      opacity:${Math.random() * 0.5 + 0.2};
    `;
    container.appendChild(p);
  }
}
initParticles();

// ===== LANDING TITLE TRANSITION =====
function startJourney() {
  const title = document.getElementById('heroTitle');
  const sub = document.getElementById('heroSub');
  const robot = document.getElementById('robotIcon');
  const btn = document.getElementById('landingBtn');

  btn.disabled = true;
  btn.style.opacity = '0.5';

  // glitch effect on title
  title.style.transition = 'opacity 0.3s';
  title.style.opacity = '0';

  setTimeout(() => {
    robot.textContent = '🧒🏻';
    title.textContent = 'System Update… Human Emotions Restored 🩵';
    title.style.opacity = '1';
    sub.innerHTML = 'Scroll down. This is for you, Ajay.';
  }, 400);

  setTimeout(() => {
    document.getElementById('opening').scrollIntoView({ behavior: 'smooth' });
    btn.disabled = false;
    btn.style.opacity = '1';
    btn.textContent = 'Keep Scrolling ↓';
  }, 1400);
}

// ===== CHAT ANIMATION =====
function initChat() {
  const msgs = document.querySelectorAll('.chat-msg');
  const chatSection = document.getElementById('chat');

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      msgs.forEach(msg => {
        const delay = parseInt(msg.dataset.delay) || 0;
        setTimeout(() => msg.classList.add('visible'), delay);
      });
      observer.disconnect();
    }
  }, { threshold: 0.3 });

  if (chatSection) observer.observe(chatSection);
}
initChat();

// ===== FORGIVE BUTTON =====
function handleForgive() {
  const btn = document.getElementById('forgiveBtn');
  const msg = document.getElementById('restoredMsg');
  const icon = document.getElementById('frhIcon');

  btn.style.transform = 'scale(0.95)';
  btn.disabled = true;

  setTimeout(() => {
    btn.style.transition = 'all 0.5s ease';
    btn.style.opacity = '0';
    btn.style.transform = 'scale(0.8)';
  }, 150);

  setTimeout(() => {
    btn.style.display = 'none';
    icon.textContent = '🧒🏻';
    icon.style.animation = 'humanGlow 1s ease-in-out infinite';
    msg.classList.add('show');
    createBurst();
  }, 600);
}

function createBurst() {
  const emojis = ['🩵', '🌊', '✨', '💫', '⭐', '🤖', '🧒🏻'];
  const container = document.getElementById('final');
  for (let i = 0; i < 24; i++) {
    const el = document.createElement('div');
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    const dx = (Math.random() - 0.5) * 300;
    const dy = -(Math.random() * 250 + 80);
    el.style.cssText = `
      position:absolute;
      font-size:${Math.random() * 1.4 + 0.8}rem;
      left:${Math.random() * 100}%;
      top:50%;
      z-index:10;
      pointer-events:none;
      animation:burstFly${i} ${Math.random() * 1.2 + 0.8}s ease-out forwards;
      animation-delay:${Math.random() * 0.4}s;
    `;
    const style = document.createElement('style');
    style.textContent = `@keyframes burstFly${i} {
      0% { opacity:1; transform:translate(0,0) scale(1); }
      100% { opacity:0; transform:translate(${dx}px,${dy}px) scale(0.2); }
    }`;
    document.head.appendChild(style);
    container.appendChild(el);
    setTimeout(() => { el.remove(); style.remove(); }, 2500);
  }
}

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.timeline-card, .matter-card, .gallery-item, .profile-card, .apology-card, .letter-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  revealObserver.observe(el);
});
