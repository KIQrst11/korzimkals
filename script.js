// Configuration
const APP_URL = "https://your-app-url.com"; // Замените на реальный URL вашего приложения

// Single CTA behavior: navigate to app url
const downloadBtn = document.getElementById('downloadBtn');
if (downloadBtn) {
  downloadBtn.addEventListener('click', () => {
    // attempt to open directly, fallback to same-link
    window.location.href = APP_URL;
  });
}

// set current year in footer
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// FAQ accordion
document.querySelectorAll('.acc-item').forEach((btn) => {
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    // close all
    document.querySelectorAll('.acc-item').forEach(b => b.setAttribute('aria-expanded', 'false'));
    document.querySelectorAll('.acc-panel').forEach(p => {
      p.style.maxHeight = null;
      p.style.paddingTop = '0';
      p.style.paddingBottom = '0';
    });
    if (!expanded) {
      btn.setAttribute('aria-expanded', 'true');
      const panel = btn.nextElementSibling;
      if (panel) {
        panel.style.paddingTop = '10px';
        panel.style.paddingBottom = '12px';
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    }
  });
});

// Simple gallery with swipe + dots
const gallery = document.getElementById('gallery');
const dots = document.getElementById('dots');

if (gallery && dots) {
  const slides = Array.from(gallery.querySelectorAll('.slide'));
  let index = 0;

  function renderDots(){
    dots.innerHTML = '';
    slides.forEach((s, i)=>{
      const d = document.createElement('button');
      d.className = 'dot' + (i === index ? ' active' : '');
      d.addEventListener('click', ()=> scrollTo(i));
      dots.appendChild(d);
    });
  }

  function scrollTo(i){
    index = i;
    const target = slides[i];
    if (target) {
      gallery.scrollTo({
        left: target.offsetLeft - (gallery.clientWidth - target.clientWidth) / 2, 
        behavior: 'smooth'
      });
    }
    renderDots();
  }

  renderDots();

  // center first slide on load
  window.addEventListener('load', ()=> scrollTo(0));

  // touch support
  let startX = 0, currentX = 0, isDown = false;
  gallery.addEventListener('touchstart', (e)=> { 
    startX = e.touches[0].clientX; 
    isDown = true; 
  });
  gallery.addEventListener('touchmove', (e)=> { 
    if(!isDown) return; 
    currentX = e.touches[0].clientX; 
  });
  gallery.addEventListener('touchend', (e)=> {
    isDown = false;
    const dx = startX - currentX;
    if (Math.abs(dx) > 30 && currentX !== 0) {
      if (dx > 0 && index < slides.length - 1) index++;
      if (dx < 0 && index > 0) index--;
      scrollTo(index);
    }
    startX = currentX = 0;
  });

  // keyboard accessibility
  gallery.addEventListener('keydown', (e)=>{
    if(e.key === 'ArrowRight' && index < slides.length - 1) scrollTo(index + 1);
    if(e.key === 'ArrowLeft' && index > 0) scrollTo(index - 1);
  });
}
