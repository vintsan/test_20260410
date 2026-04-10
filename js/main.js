document.addEventListener('DOMContentLoaded', () => {
  // Reveal sections on scroll
  const exhibits = document.querySelectorAll('.exhibit');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.25 });

  exhibits.forEach((el) => observer.observe(el));
});
