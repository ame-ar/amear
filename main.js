(() => {
  const leadsWebhookUrl = 'https://script.google.com/macros/s/AKfycbzZYinwmpsd7ZYtbiWIimIIFbV0KYQ1Af9zs_hDDgaNWzCJqIDYOn67IVL1U70b3gjP/exec';

  const trackWhatsAppLead = (link) => {
    const params = new URLSearchParams(window.location.search);
    const referrer = document.referrer || '';
    const utmSourceRaw = (params.get('utm_source') || '').trim();
    const utmSource = utmSourceRaw.toLowerCase();
    const utmMedium = (params.get('utm_medium') || '').toLowerCase();
    const isGoogleReferrer = /(^|\.)google\./i.test(referrer);
    const origemPorUtm = {
      google: utmMedium === 'organic' ? 'Orgânico' : 'Google',
      instagram: 'Instagram',
      facebook: 'Facebook',
      tiktok: 'TikTok',
      youtube: 'YouTube',
      whatsapp: 'WhatsApp'
    };
    const origemPorReferenciador = isGoogleReferrer
      ? 'Orgânico'
      : /(^|\.)instagram\.com/i.test(referrer)
        ? 'Instagram'
        : /(^|\.)facebook\.com/i.test(referrer)
          ? 'Facebook'
          : /(^|\.)tiktok\.com/i.test(referrer)
            ? 'TikTok'
            : 'Direto';
    const origem = origemPorUtm[utmSource] || (utmSourceRaw ? utmSourceRaw : origemPorReferenciador);
    const payload = {
      nome: 'Lead via WhatsApp',
      telefone: '',
      pagina: window.location.href,
      origem,
      palavraChave: params.get('utm_term') || '',
      utmSource: utmSourceRaw || (origem !== 'Direto' ? origem.toLowerCase() : ''),
      utmMedium: params.get('utm_medium') || (isGoogleReferrer ? 'organic' : ''),
      utmCampaign: params.get('utm_campaign') || '',
      gclid: params.get('gclid') || ''
    };

    // O Web App do Apps Script redireciona a requisição; URL-encoded preserva o POST nesse fluxo.
    const body = new URLSearchParams(payload).toString();
    const sent = navigator.sendBeacon(
      leadsWebhookUrl,
      new Blob([body], { type: 'application/x-www-form-urlencoded' })
    );
    if (!sent) {
      void fetch(leadsWebhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        redirect: 'manual',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
        keepalive: true
      }).catch(() => {});
    }
  };

  document.querySelectorAll('a[href^="https://wa.me/"]').forEach((link) => {
    link.addEventListener('click', () => trackWhatsAppLead(link), { passive: true });
  });

  const menuButton = document.querySelector('.menu-toggle');
  const links = document.querySelector('.navlinks');
  const serviceDropdown = document.querySelector('.service-dropdown');
  const serviceButton = document.querySelector('.service-dropdown-trigger');
  const serviceMenu = document.querySelector('.service-dropdown-menu');
  let hoverCloseTimer;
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
