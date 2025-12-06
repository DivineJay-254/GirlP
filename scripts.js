document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.blur-nav');
  const cards = document.querySelectorAll('.hover-card');

  const toggleNavState = () => {
    if (!nav) return;
    if (window.scrollY > 10) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  };

  toggleNavState();
  window.addEventListener('scroll', toggleNavState);

  cards.forEach(card => {
    card.addEventListener('mouseenter', () => card.classList.add('is-hovered'));
    card.addEventListener('mouseleave', () => card.classList.remove('is-hovered'));
    card.addEventListener('focusin', () => card.classList.add('is-hovered'));
    card.addEventListener('focusout', () => card.classList.remove('is-hovered'));
  });
});

