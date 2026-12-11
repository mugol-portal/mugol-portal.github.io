/* ═══════════════════════════════════════════════════════════════
   MuGöl PORTAL — Site geneli ek özellikler
   1) "İçeriğe geç" bağlantısı (klavye / ekran okuyucu erişilebilirliği)
   2) Çerez bildirimi (bir kez gösterilir, "Anladım" deyince kaybolur)
   Metinler Türkçe yazılır; seçili dile i18n.js otomatik çevirir.
   ═══════════════════════════════════════════════════════════════ */
(function () {
    'use strict';

    var COOKIE_KEY = 'mugol-cookie-ok';

    var css = [
        '.mg-skip{position:fixed;top:-60px;left:12px;z-index:100000;padding:10px 16px;border-radius:12px;',
        'background:var(--primary-color,#4318ff);color:#fff;font-weight:700;text-decoration:none;transition:top .2s}',
        '.mg-skip:focus{top:12px;outline:3px solid #fff;outline-offset:2px}',
        '.mg-cookie{position:fixed;left:16px;right:16px;bottom:20px;z-index:9000;max-width:560px;margin:0 auto;',
        'display:flex;gap:12px;align-items:center;flex-wrap:wrap;padding:14px 16px;border-radius:18px;',
        'background:var(--bg-card,#fff);color:var(--text-main,#0f172a);border:1px solid var(--border-color,#e2e8f0);',
        'box-shadow:0 12px 32px rgba(0,0,0,.18);font-size:.9rem;line-height:1.45;',
        'transform:translateY(20px);opacity:0;transition:transform .3s ease,opacity .3s ease}',
        '.mg-cookie.show{transform:none;opacity:1}',
        '.mg-cookie p{flex:1 1 220px;margin:0}',
        '.mg-cookie-actions{display:flex;gap:8px;margin-left:auto}',
        '.mg-cookie button{border:0;border-radius:12px;padding:9px 14px;font:inherit;font-weight:700;cursor:pointer}',
        '.mg-cookie .mg-cookie-ok{background:var(--primary-color,#4318ff);color:#fff}',
        '.mg-cookie .mg-cookie-more{background:transparent;color:var(--primary-color,#4318ff)}',
        '@media (max-width:992px){.mg-cookie{bottom:calc(var(--mg-nav-h,68px) + 24px + env(safe-area-inset-bottom,0px))}}',
        '@media (prefers-reduced-motion:reduce){.mg-cookie,.mg-skip{transition:none}}'
    ].join('');

    function addStyle() {
        var s = document.createElement('style');
        s.id = 'mgSiteExtrasCss';
        s.textContent = css;
        document.head.appendChild(s);
    }

    /* 1) İçeriğe geç */
    function addSkipLink() {
        var main = document.querySelector('main.main-content');
        if (!main) return;
        if (!main.id) main.id = 'mgMain';
        if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
        var a = document.createElement('a');
        a.className = 'mg-skip';
        a.href = '#' + main.id;
        a.textContent = 'İçeriğe geç';
        a.addEventListener('click', function (e) {
            e.preventDefault();
            try { main.focus({ preventScroll: false }); } catch (err) { main.focus(); }
        });
        document.body.insertBefore(a, document.body.firstChild);
    }

    /* 2) Çerez bildirimi */
    function cookieAccepted() {
        try { return localStorage.getItem(COOKIE_KEY) === '1'; } catch (e) { return true; }
    }
    function openPrivacy() {
        var item = document.querySelector('.nav-item[data-target="page-gizlilik"]');
        if (item) item.click();
    }
    function showCookie() {
        if (cookieAccepted() || document.getElementById('mgCookie')) return;
        var box = document.createElement('div');
        box.id = 'mgCookie';
        box.className = 'mg-cookie';
        box.setAttribute('role', 'region');
        box.setAttribute('aria-label', 'Çerez bildirimi');
        box.innerHTML =
            '<p>🍪 <span>Bu site, tercihlerinizi hatırlamak için tarayıcı depolamasını, reklamlar için ise Google çerezlerini kullanır.</span></p>' +
            '<div class="mg-cookie-actions">' +
            '<button type="button" class="mg-cookie-more">Gizlilik Politikası</button>' +
            '<button type="button" class="mg-cookie-ok">Anladım</button>' +
            '</div>';
        document.body.appendChild(box);
        requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add('show'); }); });
        box.querySelector('.mg-cookie-more').addEventListener('click', openPrivacy);
        box.querySelector('.mg-cookie-ok').addEventListener('click', function () {
            try { localStorage.setItem(COOKIE_KEY, '1'); } catch (e) {}
            box.classList.remove('show');
            setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 350);
        });
    }
    /* Açılış ekranı kapandıktan sonra göster */
    function whenSplashGone(fn) {
        var sp = document.getElementById('splash-screen');
        if (!sp || sp.classList.contains('hidden')) { setTimeout(fn, 1200); return; }
        var mo = new MutationObserver(function () {
            if (sp.classList.contains('hidden')) { mo.disconnect(); setTimeout(fn, 1200); }
        });
        mo.observe(sp, { attributes: true, attributeFilter: ['class'] });
        setTimeout(function () { mo.disconnect(); fn(); }, 12000);
    }

    function init() {
        addStyle();
        addSkipLink();
        if (!cookieAccepted()) whenSplashGone(showCookie);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
