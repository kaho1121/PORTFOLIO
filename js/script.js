const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
const navLinks = document.querySelectorAll('.menu-item a');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  nav.classList.toggle('active');
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    nav.classList.remove('active');
  });
});

const mood = document.querySelector('.mood');

function checkMood() {
  if (!mood) return;

  const rect = mood.getBoundingClientRect();

  if (rect.top < window.innerHeight - 100) {
    mood.classList.add('show');
  }
}

window.addEventListener('scroll', checkMood);
window.addEventListener('load', checkMood);