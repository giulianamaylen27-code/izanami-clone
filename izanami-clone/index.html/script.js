// toggle nav (mobile)
const navToggle = document.getElementById('navToggle');
const mainNav = document.querySelector('.main-nav');
navToggle && navToggle.addEventListener('click', () => {
  if(mainNav.style.display === 'flex') mainNav.style.display = '';
  else mainNav.style.display = 'flex';
});

// form submit demo
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');
form && form.addEventListener('submit', (e) => {
  e.preventDefault();
  formMsg.textContent = '¡Gracias! Tu mensaje fue recibido (demo).';
  form.reset();
});
