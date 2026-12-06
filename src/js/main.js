import "bootstrap/js/dist/collapse";
import "bootstrap/js/dist/carousel";
import { initCasesCarousel } from "./cases-carousel";
import { initBlogFontSize } from "./blog-font-size";

const header = document.querySelector('.header');
const burger = document.querySelector('.header__burger');

if (header && burger) {
  burger.addEventListener('click', () => {
    const isOpen = header.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(isOpen));
  });
}

const processItems = document.querySelectorAll('.process-item');

processItems.forEach((item) => {
  const trigger = item.querySelector('.process-item__trigger');
  const panel = item.querySelector('.process-item__panel');

  if (!trigger || !panel) return;

  trigger.addEventListener('click', () => {
    const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
    const nextState = !isExpanded;

    trigger.setAttribute('aria-expanded', String(nextState));
    item.classList.toggle('is-open', nextState);
    panel.hidden = !nextState;
  });
});

const testimonialsSection = document.querySelector('.testimonials');

if (testimonialsSection) {
  const track = testimonialsSection.querySelector('.testimonials__track');
  const cards = Array.from(testimonialsSection.querySelectorAll('.testimonial-card'));
  const dots = Array.from(testimonialsSection.querySelectorAll('.testimonials__dot'));
  const prevBtn = testimonialsSection.querySelector('.testimonials__arrow--prev');
  const nextBtn = testimonialsSection.querySelector('.testimonials__arrow--next');

  let currentIndex = 0;

  const updateCarousel = (index) => {
    const total = cards.length;
    currentIndex = (index + total) % total;

    const isDesktop = window.matchMedia('(min-width: 992px)').matches;
    const stepPercent = isDesktop ? 50 : 100;
    const maxOffset = isDesktop ? Math.max(0, (total - 2) * 50) : (total - 1) * 100;
    const offset = isDesktop
      ? Math.min(currentIndex * stepPercent, maxOffset)
      : currentIndex * stepPercent;

    if (track) {
      track.style.transform = `translateX(-${offset}%)`;
    }

    cards.forEach((card, i) => {
      card.classList.toggle('is-active', i === currentIndex);
    });

    dots.forEach((dot, i) => {
      const isSelected = i === currentIndex;
      dot.classList.toggle('is-active', isSelected);
      dot.setAttribute('aria-selected', String(isSelected));
    });
  };

  prevBtn?.addEventListener('click', () => updateCarousel(currentIndex - 1));
  nextBtn?.addEventListener('click', () => updateCarousel(currentIndex + 1));

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => updateCarousel(index));
  });

  window.addEventListener('resize', () => updateCarousel(currentIndex));
}

initCasesCarousel();

initBlogFontSize();