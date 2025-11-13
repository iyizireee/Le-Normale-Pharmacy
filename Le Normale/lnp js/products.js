// Keeps theme persistent across pages
const body = document.body;
const toggle = document.getElementById('theme-toggle');

// Load theme preference
if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark-theme');
  toggle.textContent = '☀️';
} else {
  toggle.textContent = '🌗';
}

// Toggle theme
toggle.addEventListener('click', () => {
  body.classList.toggle('dark-theme');
  const isDark = body.classList.contains('dark-theme');
  toggle.textContent = isDark ? '☀️' : '🌗';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});
