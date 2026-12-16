(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const links = document.querySelector('.navlinks');
  const nav = document.querySelector('.nav');
  const floatingWhatsApp = document.querySelector('.floating-whatsapp');
  const mobileViewport = window.matchMedia('(max-width: 760px)');
  const serviceDropdown = document.querySelector('.service-dropdown');
  const serviceButton = document.querySelector('.service-dropdown-trigger');
  const serviceMenu = document.querySelector('.service-dropdown-menu');
  let hoverCloseTimer;

  const placeWhatsAppForViewport = () => {
    if (!nav || !floatingWhatsApp) return;
    if (mobileViewport.matches) {
      if (floatingWhatsApp.parentElement !== nav) nav.append(floatingWhatsApp);
      document.body.classList.add('mobile-whatsapp-ready');
    } else {
      if (floatingWhatsApp.parentElement !== document.body) document.body.append(floatingWhatsApp);
      document.body.classList.remove('mobile-whatsapp-ready');
    }
  };
  placeWhatsAppForViewport();
  mobileViewport.addEventListener('change', placeWhatsAppForViewport);

  if (menuButton && links) {
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!open));
      links.classList.toggle('open', !open);
    });
  }
  if (serviceButton && serviceDropdown && serviceMenu) {
    const setServiceMenu = (open) => {
      serviceButton.setAttribute('aria-expanded', String(open));
      serviceDropdown.classList.toggle('open', open);
      serviceMenu.hidden = !open;
    };
    const cancelHoverClose = () => window.clearTimeout(hoverCloseTimer);
    const scheduleHoverClose = () => {
      if (!window.matchMedia('(hover: hover) and (min-width: 761px)').matches) return;
      cancelHoverClose();
      hoverCloseTimer = window.setTimeout(() => setServiceMenu(false), 250);
    };
    serviceButton.addEventListener('click', () => {
      setServiceMenu(true);
    });
    serviceDropdown.addEventListener('mouseenter', () => {
      cancelHoverClose();
      if (window.matchMedia('(hover: hover) and (min-width: 761px)').matches) setServiceMenu(true);
    });
    serviceDropdown.addEventListener('mouseleave', scheduleHoverClose);
    serviceMenu.addEventListener('mouseenter', cancelHoverClose);
    serviceMenu.addEventListener('mouseleave', scheduleHoverClose);
    serviceDropdown.addEventListener('focusin', () => setServiceMenu(true));
    serviceDropdown.addEventListener('focusout', (event) => {
      if (!serviceDropdown.contains(event.relatedTarget)) setServiceMenu(false);
    });
    document.addEventListener('click', (event) => {
      if (!serviceDropdown.contains(event.target)) {
        setServiceMenu(false);
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        setServiceMenu(false);
        serviceButton.focus();
      }
    });
  }
  document.querySelectorAll('.service-dropdown-link').forEach((link) => {
    link.addEventListener('click', () => {
      if (serviceButton && serviceMenu && serviceDropdown) {
        setServiceMenu(false);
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
