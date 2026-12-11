/* ═══════════════════════════════════════════════════════════════
   MuGöl PORTAL — Android TV / kumanda desteği
   - Yalnızca TV'de devreye girer (telefon ve bilgisayarda hiçbir şey değişmez).
   - Elle açmak:  ?tv=1   ·   kapatmak:  ?tv=0   (seçim hatırlanır)
   - Ok tuşları: en yakın öğeye geçer · OK/Enter: açar
   - Geri: açık pencereyi/paneli kapatır → Ana Sayfa'ya döner → siteden çıkar
   - Menü tuşu: kartın ayrıntı menüsünü açar (uzun basma yerine)
   - Görünüm: Ayarlar'da elle seçilmediyse TV'de Tablet düzeni açılır
   ═══════════════════════════════════════════════════════════════ */
(function () {
    'use strict';

    var KEY = 'mugol-tv';
    var root = document.documentElement;

    /* ── TV mi? ── */
    function detect() {
        try {
            var q = /[?&]tv=([01])\b/.exec(location.search);
            if (q) localStorage.setItem(KEY, q[1]);
            var s = localStorage.getItem(KEY);
            if (s === '1') return true;
            if (s === '0') return false;
        } catch (e) {}
        var ua = navigator.userAgent || '';
        return /Android TV|AndroidTV|GoogleTV|BRAVIA|AFT[A-Z]|SMART-TV|SmartTV|HbbTV|Web0S|WebOS|Tizen|CrKey|AppleTV|\bTV;|; TV\b/i.test(ua);
    }
    if (!detect()) return;
    root.classList.add('mg-tv');
    window.MG_TV = true;

    /* ── TV tasarımı ── */
    var css = [
        /* Odak halkası: uzaktan net görünsün */
        'html.mg-tv .mg-tv-focus{outline:4px solid var(--primary-color,#4318ff)!important;outline-offset:4px!important;',
        'box-shadow:0 0 0 8px var(--primary-glow,rgba(67,24,255,.18)),0 18px 40px -10px rgba(0,0,0,.35)!important;',
        'position:relative;z-index:2;transition:transform .15s ease,box-shadow .15s ease,outline-color .15s ease}',
        'html.mg-tv .app-card.mg-tv-focus,html.mg-tv .category-card.mg-tv-focus,html.mg-tv .mg-fav-item.mg-tv-focus,',
        'html.mg-tv .mg-recent-item.mg-tv-focus{transform:scale(1.05)!important}',
        'html.mg-tv .nav-item.mg-tv-focus,html.mg-tv .mg-bn-item.mg-tv-focus{transform:none!important}',
        'html.mg-tv :focus:not(.mg-tv-focus){outline:none}',
        /* Fare/dokunmaya özel şeyleri gizle, imleci kapat */
        'html.mg-tv #ptr-indicator{display:none!important}',
        'html.mg-tv,html.mg-tv *{cursor:none!important}',
        /* Uzaktan okunurluk: metin biraz daha kalın, kartlar arası boşluk biraz daha geniş */
        'html.mg-tv body{-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}',
        'html.mg-tv .app-card h3,html.mg-tv .category-card h3{font-weight:800}',
        'html.mg-tv .apps-grid,html.mg-tv .category-grid{gap:20px}',
        /* Kaydırma odakla birlikte yumuşak olsun */
        'html.mg-tv .main-content,html.mg-tv{scroll-behavior:smooth}',
        '@media (prefers-reduced-motion:reduce){html.mg-tv .mg-tv-focus{transition:none}html.mg-tv .main-content,html.mg-tv{scroll-behavior:auto}}'
    ].join('');
    var st = document.createElement('style');
    st.id = 'mgTvCss';
    st.textContent = css;
    (document.head || root).appendChild(st);

    /* ── Odaklanabilir öğeler ── */
    var SEL = 'a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),' +
        '[tabindex]:not([tabindex="-1"]),[role="button"],.nav-item,.category-card,.mg-bn-item,.mg-bn-panel-item,[data-href]';
    var OVERLAYS = '#mg-interstitial-overlay,[aria-modal="true"],[role="dialog"],#mgBnPanel.bn-visible,#mgCookie';

    function visible(el) {
        if (!el || el.hidden) return false;
        var r = el.getClientRects();
        if (!r.length) return false;
        var cs = getComputedStyle(el);
        if (cs.visibility === 'hidden' || cs.display === 'none' || (cs.opacity !== '' && parseFloat(cs.opacity) === 0)) return false;
        var b = el.getBoundingClientRect();
        return b.width > 1 && b.height > 1;
    }
    function topOverlay() {
        var list = document.querySelectorAll(OVERLAYS), top = null;
        for (var i = 0; i < list.length; i++) {
            var o = list[i];
            if (o.id === 'mgCookie') continue;                 /* bildirim sayfayı kilitlemez */
            if (visible(o) && getComputedStyle(o).position !== 'static') top = o;
        }
        return top;
    }
    function candidates() {
        var scope = topOverlay() || document;
        var all = scope.querySelectorAll(SEL), out = [];
        for (var i = 0; i < all.length; i++) {
            var el = all[i];
            if (el.classList.contains('mg-skip')) continue;
            if (el.closest('[aria-hidden="true"]') && !el.closest('#mgBnPanel.bn-visible')) continue;
            if (el.parentElement && el.parentElement.closest(SEL) && !el.matches('input,select,textarea')) continue; /* iç içe olanın dışını seç */
            if (visible(el)) out.push(el);
        }
        return out;
    }
    function rectOf(el) {
        var b = el.getBoundingClientRect();
        return { l: b.left, t: b.top, r: b.right, b: b.bottom, cx: b.left + b.width / 2, cy: b.top + b.height / 2 };
    }

    /* ── Odak ── */
    var current = null;
    function setFocus(el) {
        if (!el) return;
        if (current && current !== el) current.classList.remove('mg-tv-focus');
        current = el;
        if (el.tabIndex < 0 && !el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
        try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); }
        el.classList.add('mg-tv-focus');
        try { el.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'smooth' }); } catch (e) { el.scrollIntoView(); }
    }
    function active() {
        var a = document.activeElement;
        if (a && a !== document.body && visible(a)) return a;
        if (current && visible(current) && document.contains(current)) return current;
        return null;
    }
    function firstInView() {
        var list = candidates(), h = window.innerHeight, best = null, bs = Infinity;
        var main = document.querySelector('.page-section.active') || document.querySelector('main');
        for (var i = 0; i < list.length; i++) {
            var r = rectOf(list[i]);
            if (r.b < 0 || r.t > h) continue;
            var s = r.t * 2 + r.l + (main && main.contains(list[i]) ? 0 : 5000);
            if (s < bs) { bs = s; best = list[i]; }
        }
        return best || list[0];
    }

    /* ── Yöne göre en yakın öğe ── */
    function move(dir) {
        var from = active();
        if (!from) { setFocus(firstInView()); return true; }
        var a = rectOf(from), list = candidates(), best = null, bs = Infinity;
        for (var i = 0; i < list.length; i++) {
            var el = list[i];
            if (el === from || el.contains(from) || from.contains(el)) continue;
            var c = rectOf(el), gap, perp, tie;
            if (dir === 'down') {
                if (!(c.t >= a.b - 6 || (c.cy > a.b))) continue;
                gap = Math.max(0, c.t - a.b); perp = Math.max(0, a.l - c.r, c.l - a.r); tie = Math.abs(c.cx - a.cx);
            } else if (dir === 'up') {
                if (!(c.b <= a.t + 6 || (c.cy < a.t))) continue;
                gap = Math.max(0, a.t - c.b); perp = Math.max(0, a.l - c.r, c.l - a.r); tie = Math.abs(c.cx - a.cx);
            } else if (dir === 'right') {
                if (!(c.l >= a.r - 6 || (c.cx > a.r))) continue;
                gap = Math.max(0, c.l - a.r); perp = Math.max(0, a.t - c.b, c.t - a.b); tie = Math.abs(c.cy - a.cy);
            } else {
                if (!(c.r <= a.l + 6 || (c.cx < a.l))) continue;
                gap = Math.max(0, a.l - c.r); perp = Math.max(0, a.t - c.b, c.t - a.b); tie = Math.abs(c.cy - a.cy);
            }
            var s = gap + perp * 3 + tie * 0.05;
            if (s < bs) { bs = s; best = el; }
        }
        if (best) { setFocus(best); return true; }
        /* Gidecek öğe yoksa sayfayı kaydır */
        var sc = document.querySelector('.main-content');
        var dy = dir === 'down' ? 240 : dir === 'up' ? -240 : 0;
        if (dy) {
            if (sc && sc.scrollHeight > sc.clientHeight) sc.scrollBy(0, dy); else window.scrollBy(0, dy);
            return true;
        }
        return false;
    }

    /* ── Geri ── */
    function onHome() {
        var home = document.getElementById('page-anasayfa');
        return !home || home.classList.contains('active');
    }
    function fireEscape() {
        var t = document.activeElement || document;
        var ev;
        try { ev = new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, which: 27, bubbles: true, cancelable: true }); }
        catch (e) { return; }
        ev.mgTv = true;
        t.dispatchEvent(ev);
    }
    function back(fromEscapeKey) {
        if (window._mgBackHandler && window.mgCloseInterstitial) { window.mgCloseInterstitial(); return true; }
        var panel = document.getElementById('mgBnPanel');
        if (panel && panel.classList.contains('bn-visible')) {
            var ov = document.getElementById('mgBnOverlay');
            if (ov) ov.click();
            return true;
        }
        if (topOverlay()) { if (!fromEscapeKey) fireEscape(); return true; }
        if (document.fullscreenElement && document.exitFullscreen) { document.exitFullscreen(); return true; }
        var a = document.activeElement;
        if (a && /^(INPUT|TEXTAREA)$/.test(a.tagName)) { a.blur(); return true; }
        if (!onHome()) {
            var nav = document.querySelector('.nav-item[data-target="page-anasayfa"]') ||
                      document.querySelector('.mg-bn-item[data-target="page-anasayfa"]');
            if (nav) { nav.click(); setTimeout(function () { setFocus(firstInView()); }, 350); return true; }
        }
        return false;
    }

    /* ── Tuşlar ── */
    var DIRS = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', Up: 'up', Down: 'down', Left: 'left', Right: 'right' };
    var BACK_CODES = [4, 461, 10009];      /* Android, LG webOS, Samsung Tizen */

    document.addEventListener('keydown', function (e) {
        if (e.mgTv || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
        var t = e.target, tag = t && t.tagName;
        var typing = tag === 'TEXTAREA' || (tag === 'INPUT' && !/^(button|submit|checkbox|radio|range|color|file|reset|image)$/i.test(t.type || 'text'));
        var dir = DIRS[e.key];

        if (dir) {
            if (tag === 'INPUT' && /range/i.test(t.type) && (dir === 'left' || dir === 'right')) return;
            if (typing && (dir === 'left' || dir === 'right')) {
                var v = t.value || '', s = t.selectionStart, en = t.selectionEnd;
                if (s == null || !(dir === 'left' ? (s === 0 && en === 0) : (s === v.length))) return;
            }
            if (typing && tag === 'TEXTAREA' && (dir === 'up' || dir === 'down')) return;
            if (move(dir)) { e.preventDefault(); e.stopPropagation(); }
            return;
        }

        if (e.key === 'Enter' || e.key === 'Select' || e.keyCode === 23) {
            var el = active();
            if (!el || typing) return;
            if (/^(A|BUTTON|SELECT|SUMMARY|INPUT|TEXTAREA)$/.test(el.tagName)) {
                if (e.key !== 'Enter') { e.preventDefault(); el.click(); }   /* "Select" tuşu yerlisi gibi davransın */
                return;
            }
            e.preventDefault();
            el.click();
            return;
        }

        if (e.key === 'ContextMenu' || e.key === 'Menu') {
            var c = active();
            if (c) {
                e.preventDefault();
                var r = c.getBoundingClientRect();
                c.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 }));
            }
            return;
        }

        if (e.key === 'Escape') {
            /* Açık pencere varsa sitenin kendi Escape kodu kapatır; yoksa Ana Sayfa'ya dön */
            if (!topOverlay() && back(true)) e.preventDefault();
            return;
        }

        if (e.key === 'GoBack' || e.key === 'BrowserBack' || BACK_CODES.indexOf(e.keyCode) >= 0 || (e.key === 'Backspace' && !typing)) {
            if (back(false)) { e.preventDefault(); e.stopPropagation(); }
        }
    }, true);

    /* Fare/dokunma kullanılırsa odak halkası o öğeye geçsin */
    document.addEventListener('focusin', function (e) {
        var el = e.target;
        if (el && el.nodeType === 1 && el !== current && el.matches && el.matches(SEL)) {
            if (current) current.classList.remove('mg-tv-focus');
            current = el;
            el.classList.add('mg-tv-focus');
        }
    });

    /* ── Kumandanın Geri tuşu tarayıcıda "geçmişte geri" olarak gelir ── */
    function guard() { try { history.pushState({ mgTv: 1 }, ''); } catch (e) {} }
    window.addEventListener('popstate', function () {
        if (window._mgBackHandler) return;                    /* reklam penceresi kendi işini yapar */
        if (back(false)) guard();
        else { try { history.back(); } catch (e) {} }         /* Ana Sayfa'da ve açık bir şey yok → çık */
    });

    function init() {
        guard();
        /* Açılış ekranı kapanınca ilk öğeye odaklan ve bir kez ipucu göster */
        setTimeout(function () {
            if (!active()) setFocus(firstInView());
            try {
                if (!localStorage.getItem('mugol-tv-hint') && window.mgToast) {
                    window.mgToast('📺 Kumanda: ok tuşlarıyla gez, OK ile aç, Geri ile kapat.', 'info', 6000);
                    localStorage.setItem('mugol-tv-hint', '1');
                }
            } catch (e) {}
        }, 4500);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
