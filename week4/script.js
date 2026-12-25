// Change the page theme and update the toggle's accessible state.
const theme = document.querySelector('#themeToggle');
theme.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark');
  theme.textContent = isDark ? 'Light mode' : 'Dark mode';
  theme.setAttribute('aria-pressed', String(isDark));
});

// Check the email first, then let the browser validate other fields.
// This is a front-end demonstration; no message is sent.
const form = document.querySelector('#contactForm');
const email = document.querySelector('#email');
const feedback = document.querySelector('#emailFeedback');
form.noValidate = true;

function showFeedback(text, type) {
  feedback.textContent = text;
  feedback.className = type;
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const value = email.value.trim();
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  if (!value || !valid || !email.validity.valid) {
    showFeedback(value ? 'Enter a valid email address.' : 'Email is required.', 'error');
    email.setAttribute('aria-invalid', 'true');
    email.focus();
    return;
  }
  email.removeAttribute('aria-invalid');
  showFeedback('', '');
  if (form.reportValidity()) {
    showFeedback('Form is valid. No message was sent.', 'success');
  }
});
email.addEventListener('input', () => {
  email.removeAttribute('aria-invalid');
  showFeedback('', '');
});

// Display the top button after scrolling 220 pixels.
const topButton = document.querySelector('#backTop');
function updateTopButton() {
  topButton.hidden = window.scrollY < 220;
}
window.addEventListener('scroll', updateTopButton);
updateTopButton();
topButton.addEventListener('click', () => window.scrollTo(0, 0));
