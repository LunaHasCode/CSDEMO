const form = document.querySelector('#login-form');
const status = document.querySelector('#form-status');

form?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const button = form.querySelector('button[type="submit"]');
  const username = form.elements.username.value.trim();
  const password = form.elements.password.value;
  if (button) button.disabled = true;
  if (status) status.textContent = 'SIGNING IN';

  try {
    const response = await fetch('/api/v1/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ username, password }),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      if (status) status.textContent = response.status === 404
        ? 'BACKEND NOT CONNECTED TO THIS PREVIEW'
        : (result.error ?? 'SIGN-IN FAILED');
      return;
    }
    if (status) status.textContent = `SIGNED IN AS ${result.user.username.toUpperCase()}`;
    // The authenticated home/feed is the next UI milestone.
  } catch {
    if (status) status.textContent = 'UNABLE TO REACH THE SERVER';
  } finally {
    if (button) button.disabled = false;
  }
});
