/* =========================================================
   0. DAY / NIGHT THEME TOGGLE
   ========================================================= */
const themeToggle = document.getElementById('themeToggle');

function applyTheme(theme){
  document.body.classList.toggle('light-theme', theme === 'light');
  localStorage.setItem('portfolio-theme', theme);
}

const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const isLight = document.body.classList.contains('light-theme');
  applyTheme(isLight ? 'dark' : 'light');
});

/* =========================================================
   1. TOP PROGRESS BAR — fills as the page "compiles" (scrolls)
   ========================================================= */
const progressBar = document.getElementById('progressBar');
function updateProgressBar(){
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = pct + '%';
}
window.addEventListener('scroll', updateProgressBar);
updateProgressBar();

/* =========================================================
   2. MOBILE NAV TOGGLE
   ========================================================= */
const explorerToggle = document.getElementById('explorerToggle');
const tabbarNav = document.getElementById('tabbarNav');
explorerToggle.addEventListener('click', () => {
  tabbarNav.classList.toggle('open');
});
tabbarNav.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => tabbarNav.classList.remove('open'));
});

/* =========================================================
   3. SCROLLSPY — highlight the nav link for the visible section
   ========================================================= */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + id);
      });
    }
  });
}, { rootMargin: '-40% 0px -50% 0px' });

sections.forEach(sec => spyObserver.observe(sec));

/* =========================================================
   4. SCROLL-REVEAL — fade/slide elements in as they enter view,
      staggering children of the same panel
   ========================================================= */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting){
      setTimeout(() => entry.target.classList.add('in-view'), i * 60);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

/* =========================================================
   5. ANIMATED STAT COUNTERS (About section)
   ========================================================= */
const statEls = document.querySelectorAll('.stat-num');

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

statEls.forEach(el => statObserver.observe(el));

/* =========================================================
   6. HERO TYPING ANIMATION — types out a little Java "profile"
      snippet character-by-character with live syntax coloring
   ========================================================= */
const typedCodeEl = document.getElementById('typedCode');

const codeTokens = [
  { text: 'package', cls: 'kw' }, { text: ' maitreyee;\n\n' },
  { text: 'public', cls: 'kw' }, { text: ' ' },
  { text: 'class', cls: 'kw' }, { text: ' ' },
  { text: 'MaitreyeeJoshi', cls: 'cls' }, { text: ' {\n\n' },
  { text: '  ' }, { text: 'String', cls: 'kw' }, { text: ' role = ' },
  { text: '"Full Stack Java Developer"', cls: 'str' }, { text: ';\n' },
  { text: '  ' }, { text: 'String', cls: 'kw' }, { text: ' status  = ' },
  { text: '"Open to Work"', cls: 'str' }, { text: ';\n\n' },
  { text: '  ' }, { text: 'public', cls: 'kw' }, { text: ' ' },
  { text: 'static', cls: 'kw' }, { text: ' ' }, { text: 'void', cls: 'kw' },
  { text: ' main(String[] args) {\n' },
  { text: '    System.out.println(' },
  { text: '"Hello, I build secure, end-to-end web apps."', cls: 'str' },
  { text: ');\n' },
  { text: '  }\n' },
  { text: '}' }
];

const fullPlainLength = codeTokens.reduce((sum, t) => sum + t.text.length, 0);

function renderTypedUpTo(charCount){
  let remaining = charCount;
  let html = '';
  for (const token of codeTokens){
    if (remaining <= 0) break;
    const take = Math.min(token.text.length, remaining);
    const slice = token.text.slice(0, take);
    html += token.cls ? `<span class="${token.cls}">${slice}</span>` : slice;
    remaining -= take;
  }
  typedCodeEl.innerHTML = html;
}

function typeCode(){
  let i = 0;
  const speed = 18;
  function step(){
    i++;
    renderTypedUpTo(i);
    if (i < fullPlainLength){
      setTimeout(step, speed);
    }
  }
  step();
}

window.addEventListener('DOMContentLoaded', () => {
  setTimeout(typeCode, 500);
});

/* =========================================================
   7. SMOOTH ANCHOR SCROLL OFFSET (accounts for sticky tabbar)
   ========================================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e){
    const targetId = this.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (!target) return;
    e.preventDefault();
    const offset = 70;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* =========================================================
   8. TWINKLING STAR FIELD — generated once, ambience for night mode
   ========================================================= */
const starField = document.getElementById('starField');
const STAR_COUNT = 80;

for (let i = 0; i < STAR_COUNT; i++){
  const star = document.createElement('span');
  star.className = 'star';
  star.style.left = Math.random() * 100 + 'vw';
  star.style.top = Math.random() * 100 + 'vh';
  star.style.animationDelay = (Math.random() * 3.5) + 's';
  star.style.opacity = (0.3 + Math.random() * 0.7).toFixed(2);
  starField.appendChild(star);
}

/* =========================================================
   9. CURSOR-FOLLOWING AMBIENT GLOW
   ========================================================= */
const cursorGlow = document.getElementById('cursorGlow');
window.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top = e.clientY + 'px';
});

/* =========================================================
   10. MAGNETIC BUTTONS — buttons gently pull toward the cursor
   ========================================================= */
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35 - 3}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});