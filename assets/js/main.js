document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      const nav = document.getElementById("mainNav");
      if (nav && nav.classList.contains("show") && window.bootstrap) {
        bootstrap.Collapse.getOrCreateInstance(nav).hide();
      }
    });
  });

  const form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }
      form.classList.add("was-validated");
    });
  }
});

document.querySelectorAll('.video-carousel').forEach((carousel) => {
  const track = carousel.querySelector('.video-carousel-track');
  const slides = Array.from(track.querySelectorAll('.video-slide'));
  const dots = Array.from(carousel.querySelectorAll('.video-dots button'));
  const prev = carousel.querySelector('.video-prev');
  const next = carousel.querySelector('.video-next');
  let current = 0;
  let timer = null;
  const interval = Number(carousel.dataset.autoplay || 0);
  const update = () => {
    const slideWidth = slides[0].getBoundingClientRect().width;
    const viewportWidth = carousel.querySelector('.video-carousel-window').getBoundingClientRect().width;
    const offset = (viewportWidth - slideWidth) / 2 - current * slideWidth;
    track.style.transform = `translate3d(${offset}px,0,0)`;
    slides.forEach((slide, index) => {
      slide.classList.toggle('is-active', index === current);
      slide.classList.toggle('is-near', index === (current - 1 + slides.length) % slides.length || index === (current + 1) % slides.length);
      slide.setAttribute('aria-hidden', index === current ? 'false' : 'true');
    });
    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === current);
      if (index === current) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  };
  const go = (index) => { current = (index + slides.length) % slides.length; update(); };
  prev.addEventListener('click', () => go(current - 1));
  next.addEventListener('click', () => go(current + 1));
  dots.forEach((dot) => dot.addEventListener('click', () => go(Number(dot.dataset.slide))));
  const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
  const start = () => { stop(); if (interval > 0 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => go(current + 1), interval); };
  carousel.addEventListener('mouseenter', stop);
  carousel.addEventListener('mouseleave', start);
  carousel.addEventListener('focusin', stop);
  carousel.addEventListener('focusout', start);
  window.addEventListener('resize', update);
  update(); start();
});
