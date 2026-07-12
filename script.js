/* =========================================================
   LOADER
   ========================================================= */
const loader = document.getElementById('loader');
window.addEventListener('load', () => {
  setTimeout(() => loader.classList.add('hidden'), 900);
});

/* =========================================================
   MOBILE NAV TOGGLE
   ========================================================= */
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('.nav-pill').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* =========================================================
   SCROLLSPY
   ========================================================= */
const sections = document.querySelectorAll('section[id]');
const navPills = document.querySelectorAll('.nav-pill');

const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      const id = entry.target.getAttribute('id');
      navPills.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + id);
      });
    }
  });
}, { rootMargin: '-40% 0px -50% 0px' });

sections.forEach(sec => spyObserver.observe(sec));

/* =========================================================
   SMOOTH ANCHOR SCROLL (accounts for floating navbar)
   ========================================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e){
    const targetId = this.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 90;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* =========================================================
   SCROLL-REVEAL
   ========================================================= */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting){
      setTimeout(() => entry.target.classList.add('in-view'), i * 70);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObserver.observe(el));

/* =========================================================
   ANIMATED STAT BUBBLES
   ========================================================= */
const bubbleNums = document.querySelectorAll('.bubble-num');
function animateCount(el){
  const target = parseFloat(el.dataset.target);
  const isDecimal = el.dataset.decimal === 'true';
  const duration = 1200;
  const start = performance.now();
  function tick(now){
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = target * eased;
    el.textContent = isDecimal ? value.toFixed(1) : Math.round(value);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      animateCount(entry.target);
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
bubbleNums.forEach(el => statObserver.observe(el));

/* =========================================================
   ANIMATED PROFICIENCY BARS
   ========================================================= */
const profFills = document.querySelectorAll('.prof-fill');
const profObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      const level = entry.target.dataset.level;
      requestAnimationFrame(() => { entry.target.style.width = level + '%'; });
      profObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
profFills.forEach(el => profObserver.observe(el));

/* =========================================================
   ROTATING HERO ROLE TEXT
   ========================================================= */
const roleTextEl = document.getElementById('roleText');
const roles = [
  'Full Stack Java Developer',
  'Problem Solver 🧩',
  'Open Source Contributor 🌱',
  'Building Secure Web Apps'
];
let roleIndex = 0;
setInterval(() => {
  roleIndex = (roleIndex + 1) % roles.length;
  roleTextEl.style.opacity = 0;
  setTimeout(() => {
    roleTextEl.textContent = roles[roleIndex];
    roleTextEl.style.opacity = 1;
  }, 300);
}, 2600);
roleTextEl.style.transition = 'opacity .3s ease';

/* =========================================================
   LIVE GITHUB STATS
   ========================================================= */
async function loadGithubStats(){
  try{
    const res = await fetch('https://api.github.com/users/Maitreyee2003');
    if (!res.ok) throw new Error('GitHub API error');
    const data = await res.json();
    document.getElementById('ghRepos').textContent = data.public_repos ?? '—';
    document.getElementById('ghFollowers').textContent = data.followers ?? '—';
    document.getElementById('ghGists').textContent = data.public_gists ?? '—';
  }catch(err){
    const el = document.getElementById('githubStats');
    if (el) el.style.display = 'none';
    console.warn('Could not load GitHub stats:', err);
  }
}
loadGithubStats();

/* =========================================================
   COPY EMAIL TO CLIPBOARD + TOAST
   ========================================================= */
const toast = document.getElementById('toast');
function showToast(message){
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
}

document.getElementById('copyEmailBtn')?.addEventListener('click', async () => {
  const email = document.getElementById('copyEmailBtn').dataset.copy;
  try{
    await navigator.clipboard.writeText(email);
    showToast('Copied! 🎉');
  }catch(err){
    showToast('Copy this: ' + email);
  }
});

/* =========================================================
   CONFETTI BURST — on resume download
   ========================================================= */
function fireConfetti(){
  const colors = ['#FF6B5E', '#FFC24B', '#4FC1E9', '#6FCF97', '#A78BFA'];
  for (let i = 0; i < 60; i++){
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = (2 + Math.random() * 1.5) + 's';
    piece.style.opacity = (0.7 + Math.random() * 0.3).toFixed(2);
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 3600);
  }
}
document.querySelectorAll('a[download]').forEach(btn => {
  btn.addEventListener('click', fireConfetti);
});