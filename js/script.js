/* script.js — small interactive behaviors:
   - mobile menu toggle
   - row horizontal scrolling (left/right buttons)
   - contact form handler (opens mailto)
   - sets year in footer
*/

document.addEventListener('DOMContentLoaded', function () {
  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile menu toggle
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.getElementById('mainNav');
  mobileBtn && mobileBtn.addEventListener('click', () => {
    if (!mainNav) return;
    mainNav.style.display = mainNav.style.display === 'flex' ? 'none' : 'flex';
    mainNav.style.flexDirection = 'column';
    mainNav.style.gap = '12px';
    mainNav.style.padding = '12px';
    mainNav.style.background = 'rgba(0,0,0,0.85)';
    mainNav.style.position = 'absolute';
    mainNav.style.top = '64px';
    mainNav.style.right = '18px';
    mainNav.style.borderRadius = '8px';
  });

  // Row scroll buttons
  const rowButtons = document.querySelectorAll('.row-btn');
  rowButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const row = document.getElementById(targetId);
      if (!row) return;
      const cardWidth = row.querySelector('.card') ? row.querySelector('.card').offsetWidth : 260;
      if (btn.classList.contains('left')) {
        row.scrollBy({ left: -cardWidth - 16, behavior: 'smooth' });
      } else {
        row.scrollBy({ left: cardWidth + 16, behavior: 'smooth' });
      }
    });
  });

  // Contact form: open mail client with subject + body (demo)
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const formData = new FormData(form);
      const email = formData.get('email') || '';
      const message = formData.get('message') || '';
      const subject = encodeURIComponent('Portfolio contact from website');
      const body = encodeURIComponent(`From: ${email}\n\n${message}`);
      window.location.href = `mailto:guptaprinyanshu@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  // Accessibility: enable keyboard scroll for row with arrow keys when focused
  document.querySelectorAll('.row-cards').forEach(row => {
    row.setAttribute('tabindex', '0');
    row.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') row.scrollBy({ left: -220, behavior: 'smooth' });
      if (e.key === 'ArrowRight') row.scrollBy({ left: 220, behavior: 'smooth' });
    });
  });
});
