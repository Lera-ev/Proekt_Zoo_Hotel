document.addEventListener('DOMContentLoaded', () => {
  const dialog = document.getElementById('galleryLightbox');
  const largeImage = document.getElementById('lightboxImage');
  const caption = document.getElementById('lightboxCaption');
  if (!dialog || !largeImage || !caption) return;
  document.querySelectorAll('.gallery-card').forEach(card => {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    const open = () => {
      const image = card.querySelector('img');
      largeImage.src = image.src;
      largeImage.alt = image.alt;
      caption.textContent = card.querySelector('figcaption')?.textContent || image.alt;
      dialog.showModal();
    };
    card.addEventListener('click', open);
    card.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); }
    });
  });
  dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
});
