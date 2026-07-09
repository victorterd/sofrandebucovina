/* Șofran de Bucovina — interacțiuni */
(function () {
  'use strict';

  var WHATSAPP = '40743737289';

  /* ----- meniu mobil ----- */
  var toggle = document.querySelector('.nav-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = document.body.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.querySelectorAll('.site-nav a').forEach(function (link) {
      link.addEventListener('click', function () {
        document.body.classList.remove('nav-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ----- umbră pe antet la scroll ----- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-stuck', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ----- animații de intrare ----- */
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealed = document.querySelectorAll('.reveal');
  if (reduced || !('IntersectionObserver' in window)) {
    revealed.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealed.forEach(function (el) { io.observe(el); });
  }

  /* ----- video YouTube (fațadă, se încarcă la click) ----- */
  var facade = document.querySelector('.video-facade');
  if (facade) {
    facade.addEventListener('click', function () {
      var id = facade.getAttribute('data-video');
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
      iframe.title = facade.getAttribute('data-title') || 'Video Șofran de Bucovina';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.setAttribute('allowfullscreen', '');
      facade.replaceWith(iframe);
      iframe.focus();
    });
  }

  /* ----- galerie / lightbox ----- */
  var lightbox = document.getElementById('lightbox');
  if (lightbox) {
    var items = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
    var imgEl = lightbox.querySelector('img');
    var capEl = lightbox.querySelector('.lightbox__caption');
    var current = 0;

    var show = function (index) {
      current = (index + items.length) % items.length;
      var link = items[current];
      imgEl.src = link.getAttribute('href');
      imgEl.alt = link.querySelector('img') ? link.querySelector('img').alt : '';
      capEl.textContent = (current + 1) + ' / ' + items.length + (imgEl.alt ? ' — ' + imgEl.alt : '');
    };

    items.forEach(function (link, index) {
      link.addEventListener('click', function (event) {
        event.preventDefault();
        show(index);
        lightbox.showModal();
      });
    });

    lightbox.querySelector('.lightbox__close').addEventListener('click', function () { lightbox.close(); });
    lightbox.querySelector('.lightbox__prev').addEventListener('click', function () { show(current - 1); });
    lightbox.querySelector('.lightbox__next').addEventListener('click', function () { show(current + 1); });
    lightbox.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') { show(current - 1); }
      if (event.key === 'ArrowRight') { show(current + 1); }
    });
    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) { lightbox.close(); }
    });
  }

  /* ----- formular de contact → WhatsApp ----- */
  var form = document.getElementById('whatsapp-form');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var name = form.elements.nume.value.trim();
      var subject = form.elements.subiect.value;
      var message = form.elements.mesaj.value.trim();

      var text = 'Bună ziua! Mă numesc ' + name + '.';
      if (subject) { text += '\nSubiect: ' + subject + '.'; }
      text += '\n' + message;

      window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  }

  /* ----- anul curent în subsol ----- */
  var year = document.getElementById('year');
  if (year) { year.textContent = String(new Date().getFullYear()); }
})();
