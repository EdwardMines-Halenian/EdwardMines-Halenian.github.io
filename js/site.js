// Mobile menu
(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.querySelector('.nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
})();

// Home banner video: phones get a lighter 360p version, larger screens the 540p one.
// It starts after the page has loaded, so it never holds up the rest of the page.
(function () {
  var v = document.querySelector('.hero video[data-src]');
  if (!v) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  function start() {
    var small = window.innerWidth < 700;
    v.muted = true; // required for autoplay on phones
    v.src = small ? v.getAttribute('data-src-mobile') : v.getAttribute('data-src');
    v.play().catch(function () {}); // if the device blocks autoplay (e.g. Low Power Mode), the still image stays
  }
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start);
})();

// Simple horizontal carousels (home "Our Work" strip)
document.querySelectorAll('.carousel').forEach(function (c) {
  var track = c.querySelector('.carousel-track');
  c.querySelectorAll('.carousel-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var dir = b.classList.contains('next') ? 1 : -1;
      track.scrollBy({ left: dir * track.clientWidth * 0.8, behavior: 'smooth' });
    });
  });
});

// Photo gallery (Seeing Someone)
document.querySelectorAll('.gallery').forEach(function (g) {
  var main = g.querySelector('.gallery-main img');
  var thumbs = Array.prototype.slice.call(g.querySelectorAll('.gallery-thumbs button'));
  var i = 0;
  function show(n) {
    i = (n + thumbs.length) % thumbs.length;
    var t = thumbs[i];
    main.src = t.getAttribute('data-full');
    main.alt = t.querySelector('img').alt;
    thumbs.forEach(function (b, k) { b.setAttribute('aria-current', k === i ? 'true' : 'false'); });
  }
  thumbs.forEach(function (b, k) { b.addEventListener('click', function () { show(k); }); });
  var prev = g.querySelector('.prev'), next = g.querySelector('.next');
  if (prev) prev.addEventListener('click', function () { show(i - 1); });
  if (next) next.addEventListener('click', function () { show(i + 1); });
});

// YouTube: show thumbnail first, load the player on click
document.querySelectorAll('.yt').forEach(function (b) {
  b.addEventListener('click', function () {
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + b.getAttribute('data-id') + '?autoplay=1&rel=0';
    f.title = b.getAttribute('aria-label').replace(/^Play: /, '');
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    f.allowFullscreen = true;
    b.replaceWith(f);
  });
});

// Jump to #contact (or any #section) after images load, so the position is right
window.addEventListener('load', function () {
  if (!location.hash) return;
  var el = document.getElementById(location.hash.slice(1));
  if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
});
