export function initCasesCarousel() {
  const carousel = document.querySelector('.cases-testimonials');
  if (!carousel) return;

  const track = carousel.querySelector('.cases-testimonials__track');
  const slides = Array.from(carousel.querySelectorAll('.cases-testimonials__slide'));
  const dots = Array.from(carousel.querySelectorAll('.cases-testimonials__dot'));
  const prevBtn = carousel.querySelector('.cases-testimonials__nav[aria-label*="Previous"]');
  const nextBtn = carousel.querySelector('.cases-testimonials__nav[aria-label*="Next"]');

  if (!track || !slides.length) return;

  let currentIndex = 0;

  const setActiveSlide = (index) => {
    const clampedIndex = Math.max(0, Math.min(index, slides.length - 1));
    currentIndex = clampedIndex;

    slides.forEach((slide, i) => {
      const isCurrent = i === clampedIndex;
      slide.classList.toggle('is-active', isCurrent);
      slide.setAttribute('aria-hidden', String(!isCurrent));
    });

    dots.forEach((dot, i) => {
      const isCurrent = i === clampedIndex;
      dot.classList.toggle('is-active', isCurrent);
      if (isCurrent) {
        dot.setAttribute('aria-current', 'true');
      } else {
        dot.removeAttribute('aria-current');
      }
    });
  };

  const scrollToSlide = (index) => {
    const clampedIndex = Math.max(0, Math.min(index, slides.length - 1));
    const targetSlide = slides[clampedIndex];
    if (!targetSlide) return;

    const offsetLeft =
      targetSlide.offsetLeft - (track.clientWidth - targetSlide.clientWidth) / 2;

    track.scrollTo({
      left: Math.max(0, offsetLeft),
      behavior: 'smooth',
    });

    setActiveSlide(clampedIndex);
  };

  prevBtn?.addEventListener('click', () => {
    scrollToSlide(currentIndex > 0 ? currentIndex - 1 : slides.length - 1);
  });

  nextBtn?.addEventListener('click', () => {
    scrollToSlide(currentIndex < slides.length - 1 ? currentIndex + 1 : 0);
  });

  dots.forEach((dot, dotIndex) => {
    dot.addEventListener('click', () => {
      if (dots.length === slides.length) {
        scrollToSlide(dotIndex);
      } else {
        const mappedIndex = Math.round(
          (dotIndex / Math.max(1, dots.length - 1)) * (slides.length - 1)
        );
        scrollToSlide(mappedIndex);
      }
    });
  });

  let scrollTimeout;
  track.addEventListener(
    'scroll',
    () => {
      window.clearTimeout(scrollTimeout);
      scrollTimeout = window.setTimeout(() => {
        const trackCenter = track.scrollLeft + track.clientWidth / 2;
        let closestIndex = 0;
        let minDistance = Infinity;

        slides.forEach((slide, i) => {
          const slideCenter = slide.offsetLeft + slide.clientWidth / 2;
          const distance = Math.abs(trackCenter - slideCenter);
          if (distance < minDistance) {
            minDistance = distance;
            closestIndex = i;
          }
        });

        setActiveSlide(closestIndex);
      }, 60);
    },
    { passive: true }
  );

  let isPointerDown = false;
  let startX = 0;
  let startScrollLeft = 0;

  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    isPointerDown = true;
    startX = e.pageX - track.offsetLeft;
    startScrollLeft = track.scrollLeft;
    track.style.scrollBehavior = 'auto';
  });

  window.addEventListener('pointerup', () => {
    if (!isPointerDown) return;
    isPointerDown = false;
    track.style.scrollBehavior = 'smooth';
  });

  track.addEventListener('pointermove', (e) => {
    if (!isPointerDown) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    const walk = (x - startX) * 1.2;
    track.scrollLeft = startScrollLeft - walk;
  });

  const initialActive = slides.findIndex((s) => s.classList.contains('is-active'));
  setActiveSlide(initialActive >= 0 ? initialActive : 0);
}