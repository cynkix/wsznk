/* Menu mobile partagé : logo, navigation et bouton de contact dans un panneau plein écran.
   Construit à partir du header existant (#hdr) : aucune duplication de contenu à maintenir. */
(function () {
  'use strict';
  var BP = 900;

  var css = '' +
    '.mm-bt{display:none;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;border:1.5px solid rgba(11,15,25,.14);background:#fff;color:#0b0f19;cursor:pointer;padding:0;flex:none}' +
    '.mm-bt svg{width:20px;height:20px;stroke:currentColor;stroke-width:2;stroke-linecap:round;fill:none}' +
    '@media (max-width:' + BP + 'px){' +
    '.hdr .nav{display:none !important}' +
    '.hdr .hact>*:not(.mm-bt){display:none !important}' +
    '.hdr .hact .mm-bt{display:inline-flex}' +
    '}' +
    '.mm{position:fixed;inset:0;z-index:2000;display:flex;flex-direction:column;background:#fff;color:#0b0f19;font-family:var(--display,inherit);' +
    'visibility:hidden;opacity:0;transform:translateY(-12px);transition:opacity .25s ease,transform .3s cubic-bezier(.22,.8,.24,1),visibility 0s linear .3s;' +
    'padding-top:env(safe-area-inset-top,0px);overflow-y:auto;overscroll-behavior:contain}' +
    'html.mm-open .mm{visibility:visible;opacity:1;transform:none;transition-delay:0s}' +
    'html.mm-open,html.mm-open body{overflow:hidden}' +
    '.mm-top{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:76px;padding:0 20px;flex:none}' +
    '.mm-top .logo{display:inline-flex;align-items:center;gap:10px}' +
    '.mm-x{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;border:1.5px solid rgba(11,15,25,.14);background:transparent;color:inherit;cursor:pointer;padding:0}' +
    '.mm-x svg{width:20px;height:20px;stroke:currentColor;stroke-width:2;stroke-linecap:round;fill:none}' +
    '.mm-nav{display:flex;flex-direction:column;padding:16px 20px 8px}' +
    '.mm-nav a{display:flex;align-items:center;justify-content:space-between;padding:20px 0;border-bottom:1px solid rgba(11,15,25,.1);font-weight:600;font-size:28px;letter-spacing:-.01em;color:inherit;text-decoration:none}' +
    '.mm-nav a[aria-current="page"]{color:#E2001A}' +
    '.mm-nav a::after{content:"";width:10px;height:10px;border-top:2px solid currentColor;border-right:2px solid currentColor;transform:rotate(45deg);opacity:.45;margin-right:4px}' +
    '.mm-sub{display:flex;flex-direction:column;padding:6px 20px 0}' +
    '.mm-sub a{display:flex !important;align-items:center;gap:8px;margin:0 !important;padding:14px 0;font-weight:600;font-size:16px;color:#55586a;text-decoration:none}' +
    '.mm-sub::before{content:"Sites externes";font:700 12px/1 inherit;letter-spacing:.08em;text-transform:uppercase;color:#8a8da0;margin:2px 0 10px}' +
    '.mm-sub a{border:1.5px solid rgba(11,15,25,.18);border-radius:999px;padding:13px 18px !important;margin:0 0 10px !important;justify-content:space-between;color:#0B0C10 !important}' +
    '.mm-sub a::after{content:attr(data-host);font-size:12px;font-weight:600;color:#8a8da0;order:3}' +
    '.mm-sub a svg{order:2;margin-left:auto}' +
    '.mm-sub a svg{width:14px;height:14px;stroke:currentColor;stroke-width:2;fill:none;stroke-linecap:round;stroke-linejoin:round}' +
    '.mm-sub .vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}' +
    '.mm-cta{display:flex;align-items:center;justify-content:center;gap:10px;margin:22px 20px 0;padding:18px 24px;border-radius:999px;background:linear-gradient(135deg,#ee2238,#bf1d67);color:#fff;font-weight:700;font-size:17px;text-decoration:none}' +
    '.mm-cta svg{width:20px;height:20px;stroke:currentColor;stroke-width:1.8;fill:none;stroke-linecap:round;stroke-linejoin:round}' +
    '.mm-foot{margin-top:auto;display:flex;flex-wrap:wrap;gap:10px;padding:28px 20px calc(24px + env(safe-area-inset-bottom,0px))}' +
    '.mm-foot button,.mm-foot select{font:600 14px var(--display,inherit);color:inherit;background:transparent;border:1.5px solid rgba(11,15,25,.14);border-radius:999px;padding:11px 16px;cursor:pointer}' +
    '.mm-foot select{max-width:100%;appearance:auto}' +
    '.mm{height:100vh;height:100dvh;bottom:auto}' +
    '.mm-foot{flex-wrap:nowrap;align-items:center;gap:12px;padding:28px 20px calc(72px + env(safe-area-inset-bottom,0px))}' +
    '.mm-foot .mm-thm{flex:none;display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;padding:0;border-radius:50%}' +
    '.mm-foot .mm-thm svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}' +
    '.mm-foot .mm-thm .i-sun{display:none}html[data-theme="dark"] .mm-foot .mm-thm .i-sun{display:block}html[data-theme="dark"] .mm-foot .mm-thm .i-moon{display:none}' +
    '.mm-foot select{flex:1 1 auto;min-width:0;height:48px;padding:0 14px;font-size:14px}' +
    'html[data-theme="dark"] .mm-bt{background:#1B1E26;color:#fff;border-color:rgba(255,255,255,.18)}' +
    'html[data-theme="dark"] .mm{background:#0E1015;color:#fff}' +
    'html[data-theme="dark"] .mm .logo{color:#fff}' +
    'html[data-theme="dark"] .mm-x,html[data-theme="dark"] .mm-foot button,html[data-theme="dark"] .mm-foot select{border-color:rgba(255,255,255,.22)}' +
    'html[data-theme="dark"] .mm-foot select{background:#1B1E26}' +
    'html[data-theme="dark"] .mm-nav a{border-bottom-color:rgba(255,255,255,.12)}' +
    'html[data-theme="dark"] .mm-sub a{color:#F2F3F7 !important;border-color:rgba(255,255,255,.26)}' +
    'html[data-theme="dark"] .mm-sub::before,html[data-theme="dark"] .mm-sub a::after{color:#A7ADBA}' +
    'html[data-theme="dark"] .mm-nav a[aria-current="page"]{color:#ff5a70}' +
    'html[data-theme="dark"] .mm-sub a{color:#b6bccb}' +
    '@media (prefers-reduced-motion:reduce){.mm{transition:none}}';

  function init() {
    var hdr = document.getElementById('hdr');
    if (!hdr || document.querySelector('.mm')) return;
    var nav = hdr.querySelector('.nav');
    var hact = hdr.querySelector('.hact');
    var logo = hdr.querySelector('.logo');
    if (!nav || !hact) return;

    var st = document.createElement('style');
    st.id = 'mm-css';
    st.textContent = css;
    document.head.appendChild(st);

    var X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    var BURGER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';

    var bt = document.createElement('button');
    bt.type = 'button';
    bt.className = 'mm-bt';
    bt.setAttribute('aria-label', 'Ouvrir le menu');
    bt.setAttribute('aria-expanded', 'false');
    bt.setAttribute('aria-controls', 'mm');
    bt.innerHTML = BURGER;
    hact.appendChild(bt);

    var p = document.createElement('div');
    p.className = 'mm';
    p.id = 'mm';
    p.setAttribute('role', 'dialog');
    p.setAttribute('aria-modal', 'true');
    p.setAttribute('aria-label', 'Menu');

    var top = document.createElement('div');
    top.className = 'mm-top';
    if (logo) top.appendChild(logo.cloneNode(true));
    var x = document.createElement('button');
    x.type = 'button';
    x.className = 'mm-x';
    x.setAttribute('aria-label', 'Fermer le menu');
    x.innerHTML = X;
    top.appendChild(x);
    p.appendChild(top);

    var mnav = document.createElement('nav');
    mnav.className = 'mm-nav';
    mnav.setAttribute('aria-label', 'Navigation principale');
    [].forEach.call(nav.querySelectorAll('a'), function (a) { if (a.classList.contains('ext')) return; mnav.appendChild(a.cloneNode(true)); });
    p.appendChild(mnav);

    var ext = hdr.querySelectorAll('.join');
    if (ext.length) {
      var sub = document.createElement('div');
      sub.className = 'mm-sub';
      [].forEach.call(ext, function (a) { var c = a.cloneNode(true); try { c.setAttribute('data-host', new URL(a.href).hostname.replace(/^www\./, '')); } catch (e) {} sub.appendChild(c); });
      p.appendChild(sub);
    }

    var hct = hact.querySelector('.hct') || hdr.querySelector('a[href="#contact"]');
    var cta = document.createElement('a');
    cta.className = 'mm-cta';
    cta.href = hct ? hct.getAttribute('href') : '#contact';
    cta.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.2 3.6c-.5.4-1.3.1-1.3-.6V16A2.5 2.5 0 0 1 4 13.5z"/><path d="M8.5 9h7M8.5 12h4.5"/></svg>Parlons de votre projet';
    p.appendChild(cta);

    var foot = document.createElement('div');
    foot.className = 'mm-foot';
    var thm = document.getElementById('thm');
    if (thm) {
      var tb = document.createElement('button');
      tb.type = 'button';
      var lab = function () { return document.documentElement.getAttribute('data-theme') === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'; };
      tb.className = 'mm-thm';
      tb.innerHTML = '<svg class="i-moon" viewBox="0 0 20 20" aria-hidden="true"><path d="M16.5 12.2A7 7 0 0 1 7.8 3.5a7 7 0 1 0 8.7 8.7z"/></svg><svg class="i-sun" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="3.6"/><path d="M10 1.8v2M10 16.2v2M1.8 10h2M16.2 10h2M4.2 4.2l1.4 1.4M14.4 14.4l1.4 1.4M4.2 15.8l1.4-1.4M14.4 5.6l1.4-1.4"/></svg>';
      tb.setAttribute('aria-label', lab());
      tb.addEventListener('click', function () { thm.click(); setTimeout(function () { tb.setAttribute('aria-label', lab()); }, 60); });
      foot.appendChild(tb);
    }
    var vp = document.getElementById('vpick');
    if (vp) {
      var sel = vp.cloneNode(true);
      sel.removeAttribute('id');
      sel.value = vp.value;
      sel.setAttribute('aria-label', 'Version du prototype');
      sel.addEventListener('change', function () { vp.value = sel.value; vp.dispatchEvent(new Event('change', { bubbles: true })); });
      foot.appendChild(sel);
    }
    p.appendChild(foot);
    document.body.appendChild(p);

    var root = document.documentElement;
    function open() {
      root.classList.add('mm-open');
      bt.setAttribute('aria-expanded', 'true');
      setTimeout(function () { x.focus(); }, 50);
    }
    function close(refocus) {
      root.classList.remove('mm-open');
      bt.setAttribute('aria-expanded', 'false');
      if (refocus) bt.focus();
    }
    bt.addEventListener('click', open);
    x.addEventListener('click', function () { close(true); });
    p.addEventListener('click', function (e) {
      var a = e.target.closest('a');
      if (a && a.getAttribute('target') !== '_blank') close(false);
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('mm-open')) close(true); });
    window.addEventListener('resize', function () { if (window.innerWidth > BP) close(false); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
