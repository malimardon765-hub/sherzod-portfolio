// Mobil menyu
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

function setMenu(open) {
  navLinks.classList.toggle('is-open', open);
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Menyuni yopish' : 'Menyuni ochish');
}

burger.addEventListener('click', () => setMenu(!navLinks.classList.contains('is-open')));
navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// Ko'rinishga kirganda paydo bo'lish (ko'nikma chiziqlari ham shu bilan to'ladi)
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

// Joriy yil
document.getElementById('year').textContent = new Date().getFullYear();

// Qayta aloqa formasi: server yo'q, xabar email ilovasi orqali yuboriladi
const form = document.getElementById('contactForm');
const note = document.getElementById('formNote');
const EMAIL = 'sherzod@flakon.uz';

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let firstInvalid = null;
  form.querySelectorAll('[required]').forEach((field) => {
    const bad = !field.value.trim();
    field.classList.toggle('is-invalid', bad);
    if (bad && !firstInvalid) firstInvalid = field;
  });

  if (firstInvalid) {
    note.textContent = "Iltimos, * belgili maydonlarni to'ldiring.";
    note.className = 'form__note is-error';
    firstInvalid.focus();
    return;
  }

  const data = new FormData(form);
  const subject = `Saytdan so'rov: ${data.get('name')}`;
  const body = [
    `Ism: ${data.get('name')}`,
    `Telefon: ${data.get('phone')}`,
    `Kompaniya: ${data.get('company') || '—'}`,
    '',
    data.get('message'),
  ].join('\n');

  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  note.textContent = "Rahmat! Email ilovangiz ochildi — xabarni yuborishni tasdiqlang.";
  note.className = 'form__note is-ok';
});

form.querySelectorAll('input, textarea').forEach((field) =>
  field.addEventListener('input', () => field.classList.remove('is-invalid'))
);
