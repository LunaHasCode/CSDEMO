const form = document.querySelector('#login-form');
const status = document.querySelector('#form-status');

form?.addEventListener('submit', (event) => {
  event.preventDefault();

  // The static preview has no authentication API. Do not send or store credentials.
  if (status) {
    status.textContent = 'SIGN-IN IS NOT AVAILABLE IN THIS PREVIEW. AUTHENTICATION IS A BACKEND MILESTONE.';
  }
});
