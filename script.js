const scrollEl = document.getElementById('destinations-scroll');
const prevBtn = document.querySelector('.control.prev');
const nextBtn = document.querySelector('.control.next');

function scrollToNext(dir) {
  if (!scrollEl) return;
  const card = scrollEl.querySelector('.card');
  const amount = card ? card.getBoundingClientRect().width + 16 : 320;
  scrollEl.scrollBy({ left: dir * amount, behavior: 'smooth' });
}

prevBtn?.addEventListener('click', () => scrollToNext(-1));
nextBtn?.addEventListener('click', () => scrollToNext(1));

scrollEl?.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') scrollToNext(1);
  if (e.key === 'ArrowLeft') scrollToNext(-1);
});

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    if (id === 'book') return;
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

const bookModal = document.getElementById('book');
const bookForm = document.getElementById('book-form');
const bookSuccess = document.getElementById('book-success');
const bookClose = bookModal?.querySelector('.modal-close');

function openBook() {
  bookModal?.classList.add('open');
  bookModal?.setAttribute('aria-hidden', 'false');
}
function closeBook() {
  bookModal?.classList.remove('open');
  bookModal?.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('a[href="#book"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    openBook();
  });
});

document.querySelector('.feature-highlight')?.addEventListener('click', openBook);
document.querySelector('.feature-highlight')?.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    openBook();
  }
});

bookClose?.addEventListener('click', closeBook);
bookModal?.addEventListener('click', e => {
  if (e.target === bookModal) closeBook();
});
window.addEventListener('keydown', e => {
  if (e.key === 'Escape' && bookModal?.classList.contains('open')) closeBook();
});

bookForm?.addEventListener('submit', e => {
  e.preventDefault();
  if (!bookForm.checkValidity()) {
    bookForm.reportValidity();
    return;
  }
  bookSuccess?.removeAttribute('hidden');
  setTimeout(() => {
    bookSuccess?.setAttribute('hidden', '');
    closeBook();
    bookForm.reset();
  }, 1500);
});
