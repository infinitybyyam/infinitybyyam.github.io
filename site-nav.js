/* Infinity by Yam: the one shared site header.
   Loaded by every page except the Learning chapter pages (those keep their own
   "Back to Learning" header from Learning/frame.js). Put it as the first thing
   inside <body>: it adds the header at the top of the page, with its own styles.
   Header: logo, Home, Learning, Tools (Calculators, Credit Card Finder, FX Rate Finder), Applications, Contact.
   Change the header here and every page that loads this file follows. */
(function () {
  // Visitor counts: Cloudflare Web Analytics (free, no cookies, no individual visitors tracked).
  // Runs only on the live site, never on preview copies. Not on the Journal: master rule 12b says no tracking there.
  // When the site moves to its own domain, change the hostname below.
  (function () {
    if (location.hostname !== 'infinitybyyam.github.io') return;
    if (/^\/Journal(\/|$)/i.test(location.pathname)) return;
    if (document.querySelector('script[data-cf-beacon]')) return;
    var s = document.createElement('script');
    s.defer = true;
    s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    s.setAttribute('data-cf-beacon', '{"token": "04c83f15601148ae9f95f829a434141c"}');
    (document.head || document.documentElement).appendChild(s);
  })();

  if (document.getElementById('yam-nav')) return;

  var SITE = 'https://infinitybyyam.github.io/';
  var TOOLS = [
    ['Calculators', SITE + 'Tools/Calculators/'],
    ['Credit Card Finder', SITE + 'Tools/credit_card_finder.html'],
    ['FX Rate Finder', SITE + 'Tools/fx_finder.html']
  ];

  var css =
    '#yam-nav{position:fixed;top:0;left:0;right:0;z-index:100;display:flex;flex-direction:row;justify-content:space-between;align-items:center;gap:1rem;' +
      'margin:0;padding:1.25rem 6%;box-sizing:border-box;background:rgba(8,8,8,0.85);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);' +
      'border:0;border-bottom:1px solid rgba(255,255,255,0.08);font-family:"DM Sans",sans-serif;line-height:1.6}' +
    '#yam-nav *{box-sizing:border-box}' +
    '#yam-nav .ysn-logo{display:flex;align-items:center;text-decoration:none;flex-shrink:0}' +
    '#yam-nav .ysn-logo img{display:block;height:64px;width:auto}' +
    '#yam-nav .ysn-fallback{display:none;white-space:nowrap;font-family:"Bebas Neue",sans-serif;font-size:1.6rem;letter-spacing:2px;color:#f5f5f7}' +
    '#yam-nav .ysn-fallback b{color:#E50914;font-weight:400}' +
    '#yam-nav .ysn-links{display:flex;align-items:center;gap:2rem;list-style:none;margin:0;padding:0}' +
    '#yam-nav .ysn-links>li{position:relative;margin:0;padding:0}' +
    '#yam-nav .ysn-links a,#yam-nav .ysn-tools{display:inline-flex;align-items:center;gap:.4rem;color:#a1a1a6;text-decoration:none;background:none;border:0;padding:0;margin:0;' +
      'font-family:"DM Sans",sans-serif;font-size:.8rem;font-weight:500;line-height:1.6;letter-spacing:1.2px;text-transform:uppercase;cursor:pointer;transition:color .2s}' +
    '#yam-nav .ysn-links a:hover,#yam-nav .ysn-links a:focus-visible,#yam-nav .ysn-tools:hover,#yam-nav .ysn-tools[aria-expanded="true"]{color:#f5f5f7}' +
    '#yam-nav a:focus-visible,#yam-nav button:focus-visible{outline:2px solid #E50914;outline-offset:3px}' +
    '#yam-nav .ysn-caret{font-size:.6rem;transition:transform .2s}' +
    '#yam-nav .ysn-tools[aria-expanded="true"] .ysn-caret{transform:rotate(180deg)}' +
    '#yam-nav .ysn-menu{display:none;position:absolute;top:calc(100% + 1.1rem);right:0;min-width:230px;list-style:none;margin:0;padding:.4rem 0;' +
      'background:#121212;border:1px solid rgba(255,255,255,0.08);border-top:2px solid #E50914;border-radius:4px;box-shadow:0 10px 30px rgba(0,0,0,.6)}' +
    '#yam-nav .ysn-menu.open{display:block}' +
    '#yam-nav .ysn-menu li{margin:0;padding:0}' +
    '#yam-nav .ysn-menu a{display:block;padding:.75rem 1.1rem;font-size:.75rem;white-space:nowrap}' +
    '@media (max-width:768px){' +
      '#yam-nav{flex-direction:column;gap:.75rem;padding:1rem 5%}' +
      '#yam-nav .ysn-logo img{height:48px}' +
      '#yam-nav .ysn-links{gap:1.25rem;flex-wrap:wrap;justify-content:center;row-gap:.3rem}' +
      '#yam-nav .ysn-links a,#yam-nav .ysn-tools{font-size:.72rem;letter-spacing:.8px;white-space:nowrap}' +
      '#yam-nav .ysn-links>li{position:static}' +
      '#yam-nav .ysn-menu{top:100%;left:5%;right:5%;min-width:0}' +
      '#yam-nav .ysn-menu a{padding:.85rem 1.1rem;white-space:normal}' +
    '}' +
    // narrow phones: a little less space between links so all five stay on one line
    '@media (max-width:440px){' +
      '#yam-nav .ysn-links{gap:.9rem}' +
      '#yam-nav .ysn-links a,#yam-nav .ysn-tools{letter-spacing:.5px}' +
    '}' +
    '@media (max-width:380px){' +
      '#yam-nav .ysn-links{gap:.55rem}' +
      '#yam-nav .ysn-links a,#yam-nav .ysn-tools{font-size:.68rem;letter-spacing:.2px}' +
    '}';

  var style = document.createElement('style');
  style.id = 'yam-nav-style';
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);

  // Mark the link for the page being viewed (for screen readers; no visual change).
  var path = location.pathname.replace(/index\.html$/, '');
  function here(url) {
    var p = url.replace(SITE, '/');
    if (p === '/') return path === '/';
    return path === p || (p.slice(-1) === '/' && path.indexOf(p) === 0);
  }
  function link(label, url) {
    return '<a href="' + url + '"' + (here(url) ? ' aria-current="page"' : '') + '>' + label + '</a>';
  }

  var html =
    '<nav class="site" id="yam-nav" aria-label="Site">' +
      '<a class="ysn-logo" href="' + SITE + '">' +
        '<img src="' + SITE + 'nav-mark.png" alt="Infinity by Yam" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'block\'">' +
        '<span class="ysn-fallback">INFINITY <b>BY YAM</b></span>' +
      '</a>' +
      '<ul class="ysn-links">' +
        '<li>' + link('Home', SITE) + '</li>' +
        '<li>' + link('Learning', SITE + 'Learning/') + '</li>' +
        '<li>' +
          '<button class="ysn-tools" id="ysn-tools-btn" type="button" aria-expanded="false" aria-controls="ysn-tools-menu">Tools <span class="ysn-caret">▾</span></button>' +
          '<ul class="ysn-menu" id="ysn-tools-menu">' +
            TOOLS.map(function (t) { return '<li>' + link(t[0], t[1]) + '</li>'; }).join('') +
          '</ul>' +
        '</li>' +
        '<li>' + link('Applications', SITE + 'Applications/') + '</li>' +
        '<li><a href="mailto:infinitybyyam@gmail.com">Contact</a></li>' +
      '</ul>' +
    '</nav>';
  document.body.insertAdjacentHTML('afterbegin', html);

  // Tools menu: tap or click to open; closes on a tap anywhere else or Esc.
  var btn = document.getElementById('ysn-tools-btn');
  var menu = document.getElementById('ysn-tools-menu');
  function setOpen(open) {
    menu.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  btn.addEventListener('click', function (e) { e.stopPropagation(); setOpen(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { e.stopPropagation(); });
  document.addEventListener('click', function () { setOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
})();
