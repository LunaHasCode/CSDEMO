// This is a static visual preview. Product actions are not wired to a backend yet.
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) event.preventDefault();
  });
});