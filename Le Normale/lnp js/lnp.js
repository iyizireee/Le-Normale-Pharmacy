const toggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Check for saved theme preference or default to light
    const currentTheme = localStorage.getItem('theme') || 'light';
    if (currentTheme === 'dark') {
      body.classList.add('dark-theme');
      toggle.textContent = '☀️';
    }

    toggle.addEventListener('click', () => {
      body.classList.toggle('dark-theme');
      
      // Update button text and save preference
      if (body.classList.contains('dark-theme')) {
        toggle.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
      } else {
        toggle.textContent = '🌗';
        localStorage.setItem('theme', 'light');
      }
    });