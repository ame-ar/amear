(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const links = document.querySelector('.navlinks');
  const serviceDropdown = document.querySelector('.service-dropdown');
  const serviceButton = document.querySelector('.service-dropdown-trigger');
  const serviceMenu = document.querySelector('.service-dropdown-menu');

  if (menuButton && links) {
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!open));
      links.classList.toggle('open', !open);
    });
  }
  if (serviceButton && serviceDropdown && serviceMenu) {
    serviceButton.addEventListener('click', () => {
      const open = serviceButton.getAttribute('aria-expanded') === 'true';
      serviceButton.setAttribute('aria-expanded', String(!open));
      serviceDropdown.classList.toggle('open', !open);
      serviceMenu.hidden = open;
    });
    document.addEventListener('click', (event) => {
      if (!serviceDropdown.contains(event.target)) {
        serviceButton.setAttribute('aria-expanded', 'false');
        serviceDropdown.classList.remove('open');
        serviceMenu.hidden = true;
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        serviceButton.setAttribute('aria-expanded', 'false');
        serviceDropdown.classList.remove('open');
        serviceMenu.hidden = true;
        serviceButton.focus();
      }
    });
  }
  document.querySelectorAll('.service-dropdown-link').forEach((link) => {
    link.addEventListener('click', () => {
      if (serviceButton && serviceMenu && serviceDropdown) {
        serviceButton.setAttribute('aria-expanded', 'false');
        serviceMenu.hidden = true;
        serviceDropdown.classList.remove('open');
      }
    });
  });
  if (links && menuButton) {
    links.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        menuButton.setAttribute('aria-expanded', 'false');
        links.classList.remove('open');
      }
    });
  }
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
})();
