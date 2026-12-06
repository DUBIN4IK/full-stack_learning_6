export function initBlogFontSize() {
  const controls = document.querySelector('.blog-meta__font-controls');
  const article = document.querySelector('.blog-article');
  if (!controls || !article) return;

  const buttons = Array.from(controls.querySelectorAll('.blog-meta__font-btn'));

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const size = btn.dataset.fontSize;

      buttons.forEach((item) => {
        const isCurrent = item === btn;
        item.classList.toggle('is-active', isCurrent);
        item.setAttribute('aria-pressed', String(isCurrent));
      });

      article.classList.remove('blog-article--text-lg', 'blog-article--text-sm');
      if (size === 'lg') article.classList.add('blog-article--text-lg');
      if (size === 'sm') article.classList.add('blog-article--text-sm');
    });
  });
}