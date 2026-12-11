const nav = document.getElementById('nav');
const menu = document.getElementById('menu');
const theme = document.getElementById('theme');

// Mobile menu
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// Dark mode
theme.addEventListener('click', () => {
  const dark = document.body.classList.toggle('dark');
  theme.textContent = dark ? 'Light mode' : 'Dark mode';
});

// Contact form: opens the visitor's email app. Change the address below.
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(e.target);
  const subject = encodeURIComponent('Message from ' + data.get('name'));
  const body = encodeURIComponent(data.get('message'));
  location.href = `mailto:yashisahu123098@gmail.com?subject=${subject}&body=${body}`;
});

document.getElementById('year').textContent = new Date().getFullYear();
