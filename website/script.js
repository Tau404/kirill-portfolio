'use strict';

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');
function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  nav.classList.remove('is-open');
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
});
nav.addEventListener('click', (event) => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenu(); });

const dialog = document.querySelector('#photo-dialog');
const largePhoto = document.querySelector('#large-photo');
document.querySelectorAll('.gallery-open').forEach(button => {
  button.addEventListener('click', () => {
    const photo = button.querySelector('img');
    largePhoto.src = photo.getAttribute('src');
    largePhoto.alt = photo.alt;
    document.querySelector('#photo-title').textContent = button.dataset.title;
    dialog.showModal();
  });
});
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });

const form = document.querySelector('#contact-form');
const result = document.querySelector('#form-result');
const status = document.querySelector('#form-status');
const fields = [
  {input: document.querySelector('#sender-name'), error: document.querySelector('#name-error'), message: 'Укажите ваше имя.'},
  {input: document.querySelector('#sender-email'), error: document.querySelector('#email-error'), message: 'Введите email, например name@example.ru.'},
  {input: document.querySelector('#sender-message'), error: document.querySelector('#message-error'), message: 'Напишите сообщение.'}
];
let preparedLetter = '';
function validate(field) {
  const value = field.input.value.trim();
  const valid = value.length > 0 && (field.input.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value));
  field.error.textContent = valid ? '' : field.message;
  field.input.setAttribute('aria-invalid', String(!valid));
  return valid;
}
fields.forEach(field => {
  field.input.addEventListener('input', () => {
    result.hidden = true;
    if (field.input.getAttribute('aria-invalid') === 'true') validate(field);
  });
});
form.addEventListener('submit', event => {
  event.preventDefault();
  result.hidden = true;
  const invalid = fields.filter(field => !validate(field));
  if (invalid.length) { invalid[0].input.focus(); return; }
  const name = fields[0].input.value.trim();
  const email = fields[1].input.value.trim();
  preparedLetter = `Имя: ${name}\nEmail для ответа: ${email}\n\n${fields[2].input.value.trim()}`;
  document.querySelector('#open-mail').href = `mailto:khlestkinkp@mail.ru?subject=${encodeURIComponent('Сообщение с сайта: ' + name)}&body=${encodeURIComponent(preparedLetter)}`;
  status.textContent = 'Письмо подготовлено. Откройте почту и подтвердите отправку или скопируйте текст.';
  result.hidden = false;
});
document.querySelector('#copy-letter').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(preparedLetter);
    status.textContent = 'Текст скопирован. Его можно вставить в письмо на khlestkinkp@mail.ru.';
  } catch {
    status.textContent = 'Браузер не разрешил копирование. Откройте письмо кнопкой «Открыть почту».';
  }
});
