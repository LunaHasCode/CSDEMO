const form = document.querySelector('#login-form');
const status = document.querySelector('#form-status');

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  // This Pages preview has no authentication server. Never send or store credentials here.
  status.textContent = 'Sign-in is not connected in this static preview yet. The authentication API is a planned backend milestone.';
  form.querySelector('button')?.blur();
});