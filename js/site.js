// Site behaviour in plain JavaScript (replaces jQuery and the theme's plugins).
(function () {
  'use strict';

  var body = document.body;

  // Menu toggle on small screens
  var toggle = document.querySelector('.js-menu-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = body.classList.toggle('menu--open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Contact modal
  var contact = document.querySelector('.contact');

  function closeContact() {
    if (!contact) return;
    contact.classList.remove('visible');
    body.classList.remove('locked');
    var page = document.querySelector('.page');
    if (page) page.classList.remove('locked');
  }

  document.addEventListener('click', function (event) {
    var trigger = event.target.closest('.js-contact');
    if (trigger && contact) {
      event.preventDefault();
      body.classList.remove('menu--open');
      contact.classList.add('visible');
      body.classList.add('locked');
      var page = document.querySelector('.page');
      if (page) page.classList.add('locked');
      var first = contact.querySelector('input, textarea');
      if (first) first.focus();
      return;
    }
    if (event.target.closest('.button--close-modal')) {
      closeContact();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeContact();
  });

  // Highlight the menu link for the current page
  var path = window.location.pathname.replace(/\/$/, '') || '/';
  document.querySelectorAll('.menu__list__item__link').forEach(function (link) {
    var href = (link.getAttribute('href') || '').replace(/\/$/, '') || '/';
    if (href === path || (href !== '/' && path.indexOf(href + '/') === 0)) {
      link.classList.add('active-link');
      link.setAttribute('aria-current', 'page');
    }
  });

  // Post content: lift images out of paragraphs, make videos and tables responsive
  function wrap(el, className, style) {
    var div = document.createElement('div');
    div.className = className;
    if (style) div.setAttribute('style', style);
    el.parentNode.insertBefore(div, el);
    div.appendChild(el);
  }

  document.querySelectorAll('.post__content p > img').forEach(function (img) {
    var p = img.parentNode;
    var div = document.createElement('div');
    div.className = 'image-wrap';
    p.parentNode.insertBefore(div, p.nextSibling);
    div.appendChild(img);
    if (!p.textContent.trim() && !p.children.length) p.remove();
  });

  document.querySelectorAll('.post__content iframe').forEach(function (frame) {
    var src = frame.getAttribute('src') || '';
    if (src.indexOf('youtube') >= 0 || src.indexOf('vimeo') >= 0) {
      var ratio = (frame.getAttribute('height') / frame.getAttribute('width')) * 100;
      wrap(frame, 'video', 'padding-bottom:' + ratio + '%;');
    }
  });

  document.querySelectorAll('.post__content table').forEach(function (table) {
    wrap(table, 'table-wrap');
  });
})();
