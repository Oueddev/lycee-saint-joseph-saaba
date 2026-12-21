(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var header = document.getElementById('header');
  var menuButton = document.querySelector('.menu-toggle');
  var navigation = document.getElementById('navigation');

  function onScroll() {
    if (window.scrollY > 16) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (menuButton && navigation) {
    menuButton.addEventListener('click', function () {
      var open = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!open));
      navigation.classList.toggle('is-open', !open);
      document.body.classList.toggle('menu-open', !open);
    });

    navigation.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menuButton.setAttribute('aria-expanded', 'false');
        navigation.classList.remove('is-open');
        document.body.classList.remove('menu-open');
      });
    });
  }

  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });
    reveals.forEach(function (item) { observer.observe(item); });
  } else {
    reveals.forEach(function (item) { item.classList.add('is-visible'); });
  }

  var dialog = document.getElementById('lightbox');
  var lightboxImage = document.getElementById('lightbox-image');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var items = Array.prototype.slice.call(document.querySelectorAll('.gallery-open'));
  var current = 0;

  function render(index) {
    if (!items.length) return;
    current = (index + items.length) % items.length;
    var button = items[current];
    var source = button.getAttribute('data-full');
    var caption = button.getAttribute('data-caption') || '';
    var img = button.querySelector('img');
    lightboxImage.src = source;
    lightboxImage.alt = img ? img.alt : caption;
    lightboxCaption.textContent = caption;
  }

  function openLightbox(index) {
    if (!dialog || typeof dialog.showModal !== 'function') return;
    render(index);
    dialog.showModal();
    document.body.style.overflow = 'hidden';
  }

  items.forEach(function (button, index) {
    button.addEventListener('click', function () { openLightbox(index); });
  });

  if (dialog) {
    dialog.querySelector('.lightbox__close').addEventListener('click', function () { dialog.close(); });
    dialog.querySelector('.lightbox__nav--prev').addEventListener('click', function () { render(current - 1); });
    dialog.querySelector('.lightbox__nav--next').addEventListener('click', function () { render(current + 1); });
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', function () { document.body.style.overflow = ''; });
    document.addEventListener('keydown', function (event) {
      if (!dialog.open) return;
      if (event.key === 'ArrowLeft') render(current - 1);
      if (event.key === 'ArrowRight') render(current + 1);
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  var heroVisual = document.querySelector('.hero__visual');
  if (heroVisual && window.matchMedia('(pointer:fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    heroVisual.addEventListener('mousemove', function (event) {
      var rect = heroVisual.getBoundingClientRect();
      var x = (event.clientX - rect.left) / rect.width - 0.5;
      var y = (event.clientY - rect.top) / rect.height - 0.5;
      heroVisual.style.setProperty('--mx', x.toFixed(3));
      heroVisual.style.setProperty('--my', y.toFixed(3));
    });
    heroVisual.addEventListener('mouseleave', function () {
      heroVisual.style.setProperty('--mx', '0');
      heroVisual.style.setProperty('--my', '0');
    });
  }
})();
