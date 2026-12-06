/* Calculators by Yam: shared frame.
   Put this script as the first thing inside <body>. It loads the site's shared
   header (site-nav.js) and adds the footer at the bottom of every page. On a calculator page, an empty
   <div data-calc-end></div> becomes the Reset and Other Calculators buttons;
   Reset calls the page's own window.calcReset(). */
(function () {
  var SITE = 'https://infinitybyyam.github.io/';

  // The header (logo, Home, Learning, Tools menu, Contact) comes from the one shared
  // site file, so every page on the site shows the same header.
  if (!document.getElementById('yam-nav')) {
    var nav = document.createElement('script');
    nav.src = SITE + 'site-nav.js';
    document.head.appendChild(nav);
  }

  function finish() {
    var end = document.querySelector('[data-calc-end]');
    if (end) {
      end.className = 'end-btns';
      end.innerHTML =
        '<button type="button" class="btn-outline">Reset</button>' +
        '<a class="btn-primary" href="' + SITE + 'Tools/Calculators/">Other Calculators</a>';
      end.querySelector('button').addEventListener('click', function () {
        if (typeof window.calcReset === 'function') window.calcReset();
      });
    }
    document.body.insertAdjacentHTML('beforeend',
      '<footer>' +
        '<div class="footer-logo"><span>INFINITY</span> <span class="b">BY YAM</span></div>' +
        '<div class="footer-copy">© 2026 Infinity by Yam. All rights reserved.</div>' +
      '</footer>');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', finish);
  else finish();
})();
