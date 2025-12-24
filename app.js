window.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('page-ready');

  const pulse = el => {
    el.classList.remove('pulse');
    void el.offsetWidth;
    el.classList.add('pulse');
  };

  const burgerMenu = document.querySelector('.burger-menu');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileOverlay = document.querySelector('.mobile-overlay');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav a');

  const toggleMenu = () => {
    const isActive = burgerMenu.classList.contains('active');
    
    burgerMenu.classList.toggle('active');
    mobileNav.classList.toggle('active');
    mobileOverlay.classList.toggle('active');
    document.body.style.overflow = isActive ? '' : 'hidden';
    burgerMenu.setAttribute('aria-expanded', !isActive);
  };

  const closeMenu = () => {
    burgerMenu.classList.remove('active');
    mobileNav.classList.remove('active');
    mobileOverlay.classList.remove('active');
    document.body.style.overflow = '';
    burgerMenu.setAttribute('aria-expanded', 'false');
  };

  burgerMenu.addEventListener('click', toggleMenu);
  mobileOverlay.addEventListener('click', closeMenu);

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
      closeMenu();
    }
  });

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const targetId = link.getAttribute('href');
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));

  const calcForm = document.getElementById('calc-form');
  const resultEl = document.getElementById('calc-result');

  const MATERIAL_PRICE = {
    matte: 900,
    gloss: 1100,
    satin: 1200,
    photo: 1500,
  };

  const COMPLEXITY_COEF = {
    standard: 1,
    complex: 1.2,
    premium: 1.4,
  };

  calcForm.addEventListener('submit', e => {
    e.preventDefault();
    const area = Number(document.getElementById('area').value);
    const material = document.getElementById('material').value;
    const complexity = document.getElementById('complexity').value;

    if (!area || area < 5 || area > 500) {
      resultEl.textContent = 'Введите площадь от 5 до 500 м².';
      pulse(resultEl);
      return;
    }

    const base = MATERIAL_PRICE[material] * area;
    const total = Math.round((base * COMPLEXITY_COEF[complexity]) / 100) * 100;

    resultEl.textContent = `Ориентировочная стоимость: от ${total.toLocaleString('ru-RU')} ₽`;
    pulse(resultEl);
  });

  const contactForm = document.getElementById('contact-form');
  const formMessage = document.getElementById('form-message');

  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const name = formData.get('name')?.trim();
    const phone = formData.get('phone')?.trim();
    const comment = formData.get('comment')?.trim();

    if (!name || name.length < 2) {
      formMessage.textContent = 'Введите имя (минимум 2 символа).';
      formMessage.style.color = '#b91c1c';
      pulse(formMessage);
      return;
    }

    const phonePattern = /^\+?\d[\d\s\-\(\)]{9,}$/;
    if (!phonePattern.test(phone || '')) {
      formMessage.textContent = 'Введите корректный телефон.';
      formMessage.style.color = '#b91c1c';
      pulse(formMessage);
      return;
    }

    if (!comment || comment.length < 5) {
      formMessage.textContent = 'Добавьте комментарий (от 5 символов).';
      formMessage.style.color = '#b91c1c';
      pulse(formMessage);
      return;
    }

    contactForm.reset();
    formMessage.textContent = 'Спасибо! Заявка отправлена, скоро свяжемся.';
    formMessage.style.color = '#16a34a';
    pulse(formMessage);
  });
});