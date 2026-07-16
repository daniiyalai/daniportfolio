// Cursor follower
const ring = document.getElementById('cursor-ring');
const dot = document.getElementById('cursor-dot');
document.addEventListener('mousemove', (e) => {
  dot.style.left = e.clientX + 'px';
  dot.style.top = e.clientY + 'px';
  ring.style.left = e.clientX + 'px';
  ring.style.top = e.clientY + 'px';
});

// Scroll progress bar
window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const pct = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  document.getElementById('scroll-progress').style.width = pct + '%';
});

// Product bottle illustration generator
function bottleSVG(color1, color2, cap) {
  const id = 'g_' + cap.replace('#', '') + '_' + Math.random().toString(36).slice(2, 7);
  return `<svg class="bottle" width="90" height="130" viewBox="0 0 90 130" xmlns="http://www.w3.org/2000/svg">
    <rect x="30" y="6" width="30" height="16" rx="3" fill="${cap}"/>
    <rect x="36" y="0" width="18" height="10" rx="2" fill="${cap}"/>
    <rect x="20" y="22" width="50" height="98" rx="10" fill="url(#${id})" stroke="rgba(255,255,255,0.15)"/>
    <defs>
      <linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${color1}"/>
        <stop offset="100%" stop-color="${color2}"/>
      </linearGradient>
    </defs>
    <rect x="26" y="34" width="38" height="22" rx="2" fill="rgba(255,255,255,0.12)"/>
  </svg>`;
}

// Product data — edit names, descriptions, and prices here
const products = [
  { n: 'Velvet Rouge', d: 'Matte liquid lipstick', p: '$28', c1: '#8a2035', c2: '#4a0f1c', cap: '#c9a66b' },
  { n: 'Silk Veil', d: 'Skin-tint foundation', p: '$34', c1: '#e8c9b0', c2: '#c99a76', cap: '#c9a66b' },
  { n: 'Golden Hour', d: 'Illuminating highlighter', p: '$26', c1: '#e6c67a', c2: '#a8792f', cap: '#0d0b0c' },
  { n: 'Nightfall Kohl', d: 'Long-wear eyeliner', p: '$22', c1: '#2a2a2e', c2: '#0d0b0c', cap: '#c9a66b' },
];
document.getElementById('product-grid').innerHTML = products.map(p => `
  <div class="product-card reveal">
    ${bottleSVG(p.c1, p.c2, p.cap)}
    <h3>${p.n}</h3>
    <p>${p.d}</p>
    <p class="price">${p.p}</p>
  </div>`).join('');

// Gallery — replace picsum URLs with real photos in assets/images/
const galleryImgs = ['dcosmetics-g1', 'dcosmetics-g2', 'dcosmetics-g3', 'dcosmetics-g4', 'dcosmetics-g5'];
document.getElementById('gallery-grid').innerHTML = galleryImgs.map(seed => `
  <div class="reveal"><a href="#"><img src="https://picsum.photos/seed/${seed}/500/500" alt="D. Cosmetics editorial"></a></div>
`).join('');

// Testimonials — edit quotes and names here
const testimonials = [
  { q: "The formulas feel expensive but the price doesn't. Velvet Rouge is my everyday red.", n: 'Amara K.', r: 'Verified Buyer', seed: 'face1' },
  { q: "Silk Veil is the first foundation that hasn't broken me out. Obsessed.", n: 'Layla M.', r: 'Verified Buyer', seed: 'face2' },
  { q: 'Packaging alone deserves a shelf. The Golden Hour highlighter is unreal in photos.', n: 'Priya S.', r: 'Verified Buyer', seed: 'face3' },
];
document.getElementById('testi-grid').innerHTML = testimonials.map(t => `
  <div class="testi-card reveal">
    <p class="quote">"${t.q}"</p>
    <div class="who">
      <img src="https://picsum.photos/seed/${t.seed}/100/100" alt="${t.n}">
      <div><p class="name">${t.n}</p><p class="role">${t.r}</p></div>
    </div>
  </div>`).join('');

// Scroll-reveal animations + animated stat counters
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      if (entry.target.classList.contains('stats')) {
        entry.target.querySelectorAll('.num').forEach((el) => {
          const target = +el.dataset.target;
          let cur = 0;
          const step = Math.max(1, Math.ceil(target / 40));
          const iv = setInterval(() => {
            cur += step;
            if (cur >= target) { cur = target; clearInterval(iv); }
            el.textContent = cur;
          }, 30);
        });
      }
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
setTimeout(() => {
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}, 100);

// Newsletter form
const form = document.getElementById('newsletter-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.querySelector('button').textContent = 'Joined ✓';
  });
}
