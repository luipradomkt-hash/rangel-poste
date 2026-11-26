(() => {
  // 1. Mobile navigation drawer toggle (accessible, Escape-closable)
  const toggle = document.querySelector('[data-menu-toggle]');
  const nav = document.getElementById('site-nav');

  if (toggle && nav) {
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    };

    toggle.addEventListener('click', () => {
      const next = toggle.getAttribute('aria-expanded') !== 'true';
      setOpen(next);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });
  }

  // 2. Interactive Homologation Spec Plate (CPFL / Elektro / Cerim / Cetril)
  const cells = document.querySelectorAll('[data-utility]');
  const readout = document.getElementById('homolog-readout');

  const specs = {
    cpfl: {
      code: 'CPFL ENERGIA',
      text: 'Postes padrão homologados dentro das normas técnicas da CPFL para ligação residencial, comercial e obras em Indaiatuba e região.'
    },
    elektro: {
      code: 'ELEKTRO',
      text: 'Estruturas completas com cabos e disjuntores especificadas para aprovação rápida na rede Elektro.'
    },
    cerim: {
      code: 'CERIM',
      text: 'Orientação técnica do modelo exato exigido pela Cerim, com entrega e instalação direta no terreno.'
    },
    cetril: {
      code: 'CETRIL',
      text: 'Postes de alta resistência homologados pela Cetril, entregues e instalados com caminhão munck próprio.'
    }
  };

  if (cells.length && readout) {
    cells.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-utility');
        const info = specs[key];
        if (!info) return;

        cells.forEach((c) => c.setAttribute('aria-pressed', 'false'));
        btn.setAttribute('aria-pressed', 'true');
        readout.innerHTML = `<strong>${info.code}</strong>${info.text}`;
      });
    });
  }
})();
