/* ═══════════════════════════════════════════════════════════════
   MuGöl PORTAL — Klavye Kısayolları sekmesi + klavyeyle gezinme
   - Mevcut kodlara dokunmaz; yalnızca ek katman ekler.
   - Sayfa içeriği (#page-kisayollar) buradaki tek listeden üretilir.
   - Tek tuşlu kısayollar sayfadaki anahtardan kapatılabilir.
   - Android TV modunda (tv.js) devreye girmez, kumanda gezintisi korunur.
   - Metinler Türkçe yazılır; seçili dile i18n.js çevirir.
   ═══════════════════════════════════════════════════════════════ */
(function () {
    'use strict';

    var LS_SINGLE = 'mugol-kbd-single';
    var IS_MAC = /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent || '');
    var MOD = IS_MAC ? '⌘' : 'Ctrl';
    var TV = !!window.MG_TV;

    /* ── Gezinme tuş haritası: g + harf ── */
    var GO = {
        h: ['page-anasayfa', 'Ana Sayfa'],
        t: ['page-tumuu', 'Tümü'],
        g: ['page-gunluk', 'Günlük'],
        e: ['page-egitim', 'Eğitim'],
        a: ['page-araclar', 'Araçlar'],
        l: ['page-eglence', 'Eğlence'],
        s: ['page-ayarlar', 'Ayarlar'],
        c: ['page-iletisim', 'İletişim'],
        p: ['page-profil', 'Profil'],
        d: ['page-destek', 'Destek Ol'],
        k: ['page-kisayollar', 'Klavye Kısayolları']
    };

    /* ── Kısayol listesi (sayfa + arama bu listeden çalışır) ──
       keys: [[tuş, tuş], ...]  → "veya" ile ayrılan alternatif tuş dizileri
       single: true → tek tuşlu (kapatılabilir)                         */
    var GROUPS = [
        {
            id: 'genel', icon: 'fa-bolt', title: 'Genel',
            items: [
                { keys: [[MOD, 'K']], text: 'Uygulama ara' },
                { keys: [['/']], text: 'Bu sayfada ara (yoksa genel arama)', single: true },
                { keys: [['?']], text: 'Kısayol panelini aç / kapat' },
                { keys: [['Esc']], text: 'Arama, panel ve pencereleri kapat' },
                { keys: [['Alt', 'T']], text: 'Temayı değiştir' },
                { keys: [['Alt', 'V']], text: 'Grid / liste görünümü' },
                { keys: [[MOD, 'B']], text: 'Menüyü aç / kapat' },
                { keys: [['Ctrl', 'H']], text: 'Ana Sayfaya git' },
                { keys: [['B']], text: 'Menüyü aç / kapat (tek tuş)', single: true }
            ]
        },
        {
            id: 'sayfalar', icon: 'fa-compass', title: 'Sayfalar arası geçiş',
            items: [
                { keys: [['1'], ['9']], range: true, text: 'Menüdeki sıradaki öğeye git' },
                { keys: [['G', 'H']], text: 'Ana Sayfa', single: true },
                { keys: [['G', 'T']], text: 'Tümü', single: true },
                { keys: [['G', 'G']], text: 'Günlük', single: true },
                { keys: [['G', 'E']], text: 'Eğitim', single: true },
                { keys: [['G', 'A']], text: 'Araçlar', single: true },
                { keys: [['G', 'L']], text: 'Eğlence', single: true },
                { keys: [['G', 'S']], text: 'Ayarlar', single: true },
                { keys: [['G', 'C']], text: 'İletişim', single: true },
                { keys: [['G', 'P']], text: 'Profil', single: true },
                { keys: [['G', 'D']], text: 'Destek Ol', single: true },
                { keys: [['G', 'K']], text: 'Klavye Kısayolları (bu sayfa)', single: true },
                { keys: [['G', 'B']], text: 'Bir önceki baktığın sayfaya dön', single: true },
                { keys: [['Alt', '↓'], ['Alt', '↑']], text: 'Sonraki / önceki sayfa' }
            ]
        },
        {
            id: 'kartlar', icon: 'fa-th-large', title: 'Uygulamalar arasında gezinme',
            items: [
                { keys: [['J'], ['K']], text: 'Sonraki / önceki uygulamaya geç (ilk basış listeye girer)', single: true },
                { keys: [['←', '↑', '↓', '→']], nojoin: true, text: 'Odaktaki kartın yanındaki kartlara geç' },
                { keys: [['Enter']], text: 'Odaktaki uygulamayı aç' },
                { keys: [['F']], text: 'Odaktaki uygulamayı favorilere ekle / çıkar', single: true },
                { keys: [['Home'], ['End']], text: 'Sayfanın başına / sonuna git' },
                { keys: [['Page Up']], text: 'Sayfanın başına git' }
            ]
        },
        {
            id: 'menu', icon: 'fa-bars', title: 'Menü ve arama',
            items: [
                { keys: [['M']], text: 'Menüye odaklan', single: true },
                { keys: [['↑', '↓']], nojoin: true, text: 'Menüde öğeler arasında gez' },
                { keys: [['→']], text: 'Menüden sayfa içeriğine geç' },
                { keys: [['←']], text: 'En soldaki karttan menüye dön' },
                { keys: [['↑', '↓'], ['Enter']], nojoin: true, text: 'Arama sonuçlarında seç ve aç (Ctrl K sonrası)' },
                { keys: [['Tab'], ['Shift', 'Tab']], text: 'Sıradaki / önceki öğeye geç' }
            ]
        }
    ];

    /* ── Yardımcılar ── */
    function $(s, r) { return (r || document).querySelector(s); }
    function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
    function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

    function singleOn() {
        try { return localStorage.getItem(LS_SINGLE) !== '0'; } catch (e) { return true; }
    }
    function setSingle(v) { try { localStorage.setItem(LS_SINGLE, v ? '1' : '0'); } catch (e) {} }

    function toast(msg) {
        if (window.mgToast) { try { window.mgToast(msg, 'info'); return; } catch (e) {} }
        var t = document.createElement('div');
        t.className = 'mgk-toast';
        t.textContent = (window.MG_T ? (window.MG_T(msg) || msg) : msg);
        document.body.appendChild(t);
        requestAnimationFrame(function () { t.classList.add('show'); });
        setTimeout(function () { t.classList.remove('show'); setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 300); }, 1800);
    }

    function isTyping(el) {
        el = el || document.activeElement;
        if (!el || el === document.body) return false;
        var tag = el.tagName;
        if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
        if (tag === 'INPUT') {
            var ty = (el.type || '').toLowerCase();
            return ['checkbox', 'radio', 'button', 'submit', 'range', 'color', 'file', 'image', 'reset'].indexOf(ty) < 0;
        }
        return !!el.isContentEditable;
    }
    function visible(el) {
        if (!el || el.hidden) return false;
        if (!el.getClientRects().length) return false;
        var cs = getComputedStyle(el);
        return cs.visibility !== 'hidden' && cs.display !== 'none';
    }
    /* Açık pencere (arama, kısayol paneli, reklam, vb.) varken sayfa kısayollarını çalıştırma */
    function overlayOpen() {
        var list = $$('#searchModal,#mgShortcutOverlay,#mg-interstitial-overlay,[aria-modal="true"]');
        for (var i = 0; i < list.length; i++) {
            if (list[i].id === 'mgCookie') continue;
            if (visible(list[i]) && getComputedStyle(list[i]).position !== 'static') return true;
        }
        var bn = $('#mgBnPanel.bn-visible');
        return !!bn;
    }

    /* ── Sayfa geçişi ── */
    function activePageId() {
        var p = $('.page-section.active');
        return p ? p.id : 'page-anasayfa';
    }
    function navItems() {
        return $$('.nav-item[data-target]').filter(function (n) {
            return !n.classList.contains('mg-hidden') && !n.classList.contains('mg-test-off') && visible(n);
        });
    }
    function goPage(id, silent) {
        var item = $('.nav-item[data-target="' + id + '"]');
        if (!item) return false;
        item.click();
        if (!silent) {
            var main = $('main.main-content') || $('.main-content');
            if (main && main.scrollTo) { try { main.scrollTo({ top: 0 }); } catch (e) {} }
        }
        return true;
    }

    /* Önceki sayfa: nav tıklamasında (yakalama aşamasında) eski sayfayı kaydet */
    var prevPage = null;
    document.addEventListener('click', function (e) {
        var n = e.target && e.target.closest && e.target.closest('.nav-item[data-target],.mg-bn-item[data-target],.mg-bn-panel-item[data-target],.category-card[data-target]');
        if (!n) return;
        var cur = activePageId(), tgt = n.getAttribute('data-target');
        if (tgt && cur && tgt !== cur) prevPage = cur;
    }, true);

    /* ── Kart gezintisi ── */
    var CARD = '.app-card,.tumuu-tile,.category-card,.mg-fav-item,.mg-recent-item';
    function pageCards() {
        var page = $('.page-section.active');
        if (!page) return [];
        return $$(CARD, page).filter(function (c) { return visible(c) && !c.closest('[aria-hidden="true"]'); });
    }
    function cardOf(el) { return el && el.closest ? el.closest(CARD) : null; }
    function focusEl(el) {
        if (!el) return;
        if (el.tabIndex < 0 && !el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
        try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); }
        try { el.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (e) {}
    }
    function rect(el) {
        var b = el.getBoundingClientRect();
        return { l: b.left, r: b.right, t: b.top, b: b.bottom, cx: b.left + b.width / 2, cy: b.top + b.height / 2 };
    }
    /* Yöne göre en yakın kart */
    function nearest(from, list, dir) {
        var a = rect(from), best = null, bs = Infinity;
        list.forEach(function (c) {
            if (c === from) return;
            var r = rect(c), dx = r.cx - a.cx, dy = r.cy - a.cy, primary, cross;
            if (dir === 'right') { if (dx <= 4) return; primary = dx; cross = Math.abs(dy); }
            else if (dir === 'left') { if (dx >= -4) return; primary = -dx; cross = Math.abs(dy); }
            else if (dir === 'down') { if (dy <= 4) return; primary = dy; cross = Math.abs(dx); }
            else { if (dy >= -4) return; primary = -dy; cross = Math.abs(dx); }
            var score = primary + cross * 2.2;
            if (score < bs) { bs = score; best = c; }
        });
        return best;
    }
    function stepCard(delta) {
        var list = pageCards();
        if (!list.length) return false;
        var cur = cardOf(document.activeElement), i = list.indexOf(cur);
        var n = i < 0 ? (delta > 0 ? 0 : list.length - 1) : Math.max(0, Math.min(list.length - 1, i + delta));
        focusEl(list[n]);
        return true;
    }

    /* ── Menüye / içeriğe odak ── */
    function focusSidebar() {
        var sb = $('#sidebar');
        if (!sb || !visible(sb)) {
            var burger = $('#hamburgerBtn');
            if (burger) burger.click();
        }
        var act = $('.nav-item.active[data-target]') || navItems()[0];
        if (act) { setTimeout(function () { focusEl(act); }, 30); return true; }
        return false;
    }
    function toggleMenu() {
        var b = $('#hamburgerBtn');
        if (b) b.click();
    }
    function focusContent() {
        var list = pageCards();
        if (list.length) { focusEl(list[0]); return true; }
        var main = $('main.main-content') || $('.main-content');
        if (main) { if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1'); main.focus({ preventScroll: true }); return true; }
        return false;
    }

    /* ── Arama ── */
    function pageFilterInput() {
        var page = $('.page-section.active');
        var inp = page && $('.mg-fb-input', page);
        return inp && visible(inp) ? inp : null;
    }
    function openSearchBox() {
        var inp = pageFilterInput();
        if (inp) { inp.focus(); inp.select && inp.select(); return; }
        if (typeof window.openSearch === 'function') { window.openSearch(); return; }
        var btn = $('#searchBtn');
        if (btn) btn.click();
    }

    /* Arama penceresinde ↑ ↓ Enter */
    var selEl = null;
    function searchItems() { return $$('#searchResults .mg-search-item'); }
    function paintSel(items) {
        items.forEach(function (it) {
            var on = it === selEl;
            it.classList.toggle('mgk-sel', on);
            it.setAttribute('aria-selected', on ? 'true' : 'false');
            if (on) { try { it.scrollIntoView({ block: 'nearest' }); } catch (e) {} }
        });
    }
    document.addEventListener('keydown', function (e) {
        if (!e.target || e.target.id !== 'searchInput' || e.isComposing) return;
        var items = searchItems();
        if (!items.length) return;
        var i = items.indexOf(selEl);          /* sonuçlar yenilenince eski eleman listede olmaz → -1 */
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            i = e.key === 'ArrowDown' ? Math.min(items.length - 1, i + 1) : Math.max(0, i - 1);
            selEl = items[i];
            paintSel(items);
        } else if (e.key === 'Enter' && i >= 0) {
            e.preventDefault();
            e.stopImmediatePropagation();      /* mevcut "ilk sonucu aç" davranışının önüne geç */
            var go = selEl; selEl = null;
            go.click();
        }
    }, true);

    /* ═════════════ Ana klavye işleyicisi ═════════════ */
    var chordTimer = null, chordOn = false, chordEl = null;
    function endChord() {
        chordOn = false; clearTimeout(chordTimer);
        if (chordEl) { chordEl.classList.remove('show'); }
    }
    function startChord() {
        chordOn = true;
        if (!chordEl) {
            chordEl = document.createElement('div');
            chordEl.className = 'mgk-chord';
            chordEl.setAttribute('role', 'status');
            chordEl.setAttribute('aria-live', 'polite');
            chordEl.innerHTML = '<kbd>G</kbd> <span>sonra bir tuş…</span>';
            document.body.appendChild(chordEl);
        }
        chordEl.classList.add('show');
        clearTimeout(chordTimer);
        chordTimer = setTimeout(endChord, 1600);
    }

    function normKey(e) {
        var k = e.key;
        if (!k || k.length !== 1) return k;
        if (k === 'İ') return 'i';
        if (k === 'I') return 'ı';
        return k.toLocaleLowerCase('tr');
    }

    function onKey(e) {
        if (e.defaultPrevented || e.isComposing) return;
        var key = normKey(e);
        var mod = e.ctrlKey || e.metaKey;

        /* Ctrl/⌘ + B → menü  ·  Ctrl/⌘ + H → ana sayfa (Ayarlar'da duyurulmuştu) */
        if (!e.altKey && !e.shiftKey && ((mod && key === 'b') || (e.ctrlKey && !e.metaKey && key === 'h'))) {
            if (isTyping() || overlayOpen()) return;
            e.preventDefault();
            if (key === 'b') toggleMenu(); else goPage('page-anasayfa');
            return;
        }

        if (mod || e.altKey) {
            /* Alt + ↓ / ↑ → sonraki / önceki sayfa */
            if (e.altKey && !mod && !isTyping() && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
                if (overlayOpen()) return;
                var items = navItems(), cur = $('.nav-item.active[data-target]'), i = items.indexOf(cur);
                if (!items.length) return;
                e.preventDefault();
                var n = e.key === 'ArrowDown' ? (i + 1) % items.length : (i - 1 + items.length) % items.length;
                items[n].click();
                focusEl(items[n]);
            }
            return;
        }

        if (isTyping()) return;
        if (overlayOpen()) { endChord(); return; }

        var ae = document.activeElement;
        var inSidebar = !!(ae && ae.closest && ae.closest('#sidebar'));
        var onCard = cardOf(ae);

        /* ── g + harf (gezinme) ── */
        if (chordOn) {
            endChord();
            if (!singleOn()) return;
            if (key === 'b') {
                e.preventDefault();
                if (prevPage && goPage(prevPage)) { /* gidildi */ } else toast('Geri dönülecek sayfa yok');
                return;
            }
            if (GO[key]) {
                e.preventDefault();
                goPage(GO[key][0]);
            }
            return;
        }

        /* ── Ok tuşları: menü ── */
        if (inSidebar && ae.classList && ae.classList.contains('nav-item')) {
            var list = navItems(), idx = list.indexOf(ae);
            if (e.key === 'ArrowDown') { e.preventDefault(); focusEl(list[Math.min(list.length - 1, idx + 1)]); return; }
            if (e.key === 'ArrowUp') { e.preventDefault(); focusEl(list[Math.max(0, idx - 1)]); return; }
            if (e.key === 'Home') { e.preventDefault(); focusEl(list[0]); return; }
            if (e.key === 'End') { e.preventDefault(); focusEl(list[list.length - 1]); return; }
            if (e.key === 'ArrowRight') { if (focusContent()) e.preventDefault(); return; }
        }

        /* ── Ok tuşları: kartlar ── */
        if (onCard && !e.shiftKey) {
            var dir = { ArrowRight: 'right', ArrowLeft: 'left', ArrowDown: 'down', ArrowUp: 'up' }[e.key];
            if (dir) {
                var cards = pageCards(), next = nearest(onCard, cards, dir);
                if (next) { e.preventDefault(); focusEl(next); }
                else if (dir === 'left' && !inSidebar && focusSidebar()) { e.preventDefault(); }
                return;
            }
        }

        /* ── Home / End: sayfa başı / sonu (odak bir kontrol üzerinde değilken) ── */
        if ((e.key === 'Home' || e.key === 'End') && !inSidebar && (!ae || ae === document.body || onCard || ae.id === 'mgMain')) {
            var mc = $('.main-content');
            if (mc && mc.scrollTo && mc.scrollHeight > mc.clientHeight) {
                e.preventDefault();
                mc.scrollTo({ top: e.key === 'Home' ? 0 : mc.scrollHeight, behavior: 'smooth' });
            }
            return;
        }

        if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ' || e.key === 'Tab') return;

        /* ── Tek tuşlu kısayollar ── */
        if (!singleOn()) return;
        if (e.repeat && key !== 'j' && key !== 'k') return;
        if (key === 'g') { e.preventDefault(); startChord(); return; }
        if (key === '/') { e.preventDefault(); openSearchBox(); return; }
        if (key === 'b') { e.preventDefault(); toggleMenu(); return; }
        if (key === 'm') { e.preventDefault(); focusSidebar(); return; }
        if (key === 'j') { if (stepCard(+1)) e.preventDefault(); return; }
        if (key === 'k') { if (stepCard(-1)) e.preventDefault(); return; }
        if (key === 'f' && onCard) {
            var fb = $('.mg-fav-btn', onCard);
            if (fb) { e.preventDefault(); fb.click(); }
            return;
        }
    }
    if (!TV) document.addEventListener('keydown', onKey);

    /* ═════════════ Sayfa (sekme) ═════════════ */
    var css = [
        '#page-kisayollar .mgk-hero{display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:1.2rem;padding:1.4rem 1.5rem;border-radius:20px;',
        'background:linear-gradient(135deg,var(--primary-color,#4318ff),#00d2ff);color:#fff;box-shadow:0 12px 28px rgba(67,24,255,.22)}',
        '#page-kisayollar .mgk-hero-ic{width:56px;height:56px;border-radius:16px;background:rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;font-size:1.6rem;flex:none}',
        '#page-kisayollar .mgk-hero h2{margin:0;font-size:1.4rem;font-weight:900;color:#fff}',
        '#page-kisayollar .mgk-hero p{margin:4px 0 0;font-weight:600;opacity:.92;font-size:.92rem;line-height:1.5}',
        '#page-kisayollar .mgk-tools{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:1rem}',
        '#page-kisayollar .mgk-search{flex:1 1 240px;display:flex;align-items:center;gap:10px;background:var(--bg-card);border:1px solid var(--border-color);border-radius:14px;padding:0 14px}',
        '#page-kisayollar .mgk-search i{color:var(--primary-color)}',
        '#page-kisayollar .mgk-search input{flex:1;min-width:0;border:0;outline:0;background:transparent;color:var(--text-main);font:inherit;font-weight:700;padding:12px 0}',
        '#page-kisayollar .mgk-search:focus-within{border-color:var(--primary-color);box-shadow:0 0 0 3px var(--primary-glow,rgba(67,24,255,.15))}',
        '#page-kisayollar .mgk-toggle{display:flex;align-items:center;gap:10px;background:var(--bg-card);border:1px solid var(--border-color);border-radius:14px;padding:10px 14px;cursor:pointer;font-weight:800;color:var(--text-main);font-size:.88rem;user-select:none}',
        '#page-kisayollar .mgk-toggle input{width:18px;height:18px;accent-color:var(--primary-color,#4318ff);cursor:pointer;margin:0}',
        '#page-kisayollar .mgk-toggle:focus-within{outline:3px solid var(--primary-color);outline-offset:2px}',
        '#page-kisayollar .mgk-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:14px}',
        '#page-kisayollar .mgk-card{background:var(--bg-card);border:1px solid var(--border-color);border-radius:18px;padding:1.1rem 1.2rem;box-shadow:0 4px 18px rgba(0,0,0,.04)}',
        '#page-kisayollar .mgk-card h3{display:flex;align-items:center;gap:10px;margin:0 0 .7rem;font-size:1rem;font-weight:900;color:var(--text-main)}',
        '#page-kisayollar .mgk-card h3 i{width:34px;height:34px;border-radius:10px;background:var(--primary-color,#4318ff);color:#fff;display:flex;align-items:center;justify-content:center;font-size:.9rem}',
        '#page-kisayollar .mgk-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 0;border-top:1px solid var(--border-color)}',
        '#page-kisayollar .mgk-row:first-of-type{border-top:0}',
        '#page-kisayollar .mgk-row>span{font-weight:700;color:var(--text-muted);font-size:.9rem;line-height:1.4}',
        '#page-kisayollar .mgk-keys{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:4px 8px;flex:0 0 auto;max-width:64%}',
        '#page-kisayollar .mgk-seq{display:flex;align-items:center;gap:4px;flex-wrap:nowrap;white-space:nowrap;justify-content:flex-end}',
        '#page-kisayollar .mgk-or{font-size:.72rem;font-weight:800;color:var(--text-muted);text-transform:uppercase}',
        '#page-kisayollar .mgk-then{font-size:.78rem;font-weight:800;color:var(--text-muted)}',
        '#page-kisayollar kbd,.mgk-chord kbd{display:inline-block;min-width:26px;text-align:center;background:var(--bg-body,#f4f7fe);border:1px solid var(--border-color);border-bottom-width:3px;',
        'border-radius:8px;padding:3px 8px;font:800 .8rem/1.3 inherit;color:var(--text-main)}',
        '#page-kisayollar .mgk-row.mgk-off{opacity:.45}',
        '#page-kisayollar .mgk-offtag{display:none;font-style:normal;font-size:.7rem;font-weight:800;color:var(--text-muted)}',
        '#page-kisayollar .mgk-row.mgk-off .mgk-offtag{display:block}',
        '.app-card,.tumuu-tile,.category-card,.mg-fav-item,.mg-recent-item{scroll-margin:96px 0}',
        '#page-kisayollar .mgk-empty{display:none;text-align:center;padding:2rem;color:var(--text-muted);font-weight:800}',
        '#page-kisayollar .mgk-tips{margin-top:14px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:12px}',
        '#page-kisayollar .mgk-tip{display:flex;gap:12px;align-items:flex-start;background:var(--bg-card);border:1px dashed var(--border-color);border-radius:16px;padding:12px 14px;font-weight:700;font-size:.88rem;color:var(--text-muted);line-height:1.5}',
        '#page-kisayollar .mgk-tip i{color:var(--primary-color);margin-top:3px}',
        /* Klavyeyle gezerken net odak halkası (yalnızca klavye odağında) */
        '.app-card:focus-visible,.tumuu-tile:focus-visible,.category-card:focus-visible,.mg-fav-item:focus-visible,.mg-recent-item:focus-visible{',
        'outline:3px solid var(--primary-color,#4318ff);outline-offset:3px;box-shadow:0 0 0 7px var(--primary-glow,rgba(67,24,255,.18))}',
        '.nav-item:focus-visible{outline:3px solid var(--primary-color,#4318ff);outline-offset:-3px}',
        '#searchResults .mg-search-item.mgk-sel{background:var(--primary-glow,rgba(67,24,255,.14))!important;outline:2px solid var(--primary-color,#4318ff);outline-offset:-2px}',
        '.mgk-chord{position:fixed;left:50%;bottom:28px;transform:translate(-50%,20px);opacity:0;pointer-events:none;z-index:9500;display:flex;align-items:center;gap:8px;',
        'padding:10px 16px;border-radius:14px;background:var(--bg-card,#fff);color:var(--text-main,#0f172a);border:1px solid var(--border-color,#e2e8f0);box-shadow:0 12px 32px rgba(0,0,0,.2);',
        'font-weight:800;font-size:.9rem;transition:transform .2s ease,opacity .2s ease}',
        '.mgk-chord.show{opacity:1;transform:translate(-50%,0)}',
        '.mgk-toast{position:fixed;left:50%;bottom:28px;transform:translate(-50%,20px);opacity:0;z-index:9500;padding:10px 16px;border-radius:14px;background:var(--bg-card,#fff);',
        'color:var(--text-main,#0f172a);border:1px solid var(--border-color,#e2e8f0);box-shadow:0 12px 32px rgba(0,0,0,.2);font-weight:800;font-size:.9rem;transition:transform .2s,opacity .2s}',
        '.mgk-toast.show{opacity:1;transform:translate(-50%,0)}',
        '@media (max-width:992px){.mgk-chord,.mgk-toast{bottom:calc(var(--mg-nav-h,68px) + 24px)}}',
        '@media (prefers-reduced-motion:reduce){.mgk-chord,.mgk-toast{transition:none}}'
    ].join('');

    function keyHtml(seq, nojoin) {
        return '<span class="mgk-seq">' + seq.map(function (k, i) {
            var j = nojoin ? '' : (seq[0] === 'G' ? '→' : '+');
            return (i && j ? '<span class="mgk-then" translate="no">' + j + '</span>' : '') +
                '<kbd translate="no" data-no-i18n>' + esc(k) + '</kbd>';
        }).join('') + '</span>';
    }
    function rowHtml(it) {
        var keys;
        if (it.range) {
            keys = '<span class="mgk-seq"><kbd translate="no" data-no-i18n>' + esc(it.keys[0][0]) + '</kbd><span class="mgk-then" translate="no">–</span><kbd translate="no" data-no-i18n>' + esc(it.keys[1][0]) + '</kbd></span>';
        } else {
            keys = it.keys.map(function (k) { return keyHtml(k, it.nojoin); }).join('<span class="mgk-or" translate="no">/</span>');
        }
        return '<div class="mgk-row' + (it.single ? ' mgk-single' : '') + '" data-single="' + (it.single ? '1' : '0') + '">' +
            '<span>' + esc(it.text) + '</span><div class="mgk-keys">' + keys + (it.single ? '<em class="mgk-offtag">kapalı</em>' : '') + '</div></div>';
    }

    function buildPage() {
        var page = $('#page-kisayollar');
        if (!page || page.getAttribute('data-built')) return;
        page.setAttribute('data-built', '1');
        var cards = GROUPS.map(function (g) {
            return '<section class="mgk-card" data-group="' + g.id + '" aria-labelledby="mgk-h-' + g.id + '">' +
                '<h3 id="mgk-h-' + g.id + '"><i class="fas ' + g.icon + '" aria-hidden="true"></i><span>' + esc(g.title) + '</span></h3>' +
                g.items.map(rowHtml).join('') + '</section>';
        }).join('');

        page.innerHTML =
            '<div class="mgk-hero">' +
              '<div class="mgk-hero-ic"><i class="fas fa-keyboard" aria-hidden="true"></i></div>' +
              '<div><h2>Klavye Kısayolları</h2>' +
              '<p>Fareye dokunmadan portalda gezin: sayfalar arasında geçin, uygulamalar arasında dolaşın ve istediğinizi anında açın.</p></div>' +
            '</div>' +
            '<div class="mgk-tools">' +
              '<label class="mgk-search"><i class="fas fa-search" aria-hidden="true"></i>' +
                '<input type="search" id="mgkFilter" placeholder="Kısayol ara…" aria-label="Kısayol ara" autocomplete="off" spellcheck="false"></label>' +
              '<label class="mgk-toggle"><input type="checkbox" id="mgkSingle"><span>Tek tuşlu kısayollar açık</span></label>' +
            '</div>' +
            '<div class="mgk-grid" id="mgkGrid">' + cards + '</div>' +
            '<div class="mgk-empty" id="mgkEmpty">Eşleşen kısayol bulunamadı.</div>' +
            '<div class="mgk-tips">' +
              '<div class="mgk-tip"><i class="fas fa-lightbulb" aria-hidden="true"></i><span>Hızlı başlangıç: / ile ara, J ile uygulamalara gir, Enter ile aç.</span></div>' +
              '<div class="mgk-tip"><i class="fas fa-universal-access" aria-hidden="true"></i><span>Ekran okuyucu veya sesli komut kullanıyorsanız, yukarıdaki anahtarla tek tuşlu kısayolları kapatabilirsiniz. Ctrl / Alt ile başlayanlar açık kalır.</span></div>' +
              '<div class="mgk-tip"><i class="fas fa-circle-info" aria-hidden="true"></i><span>Bir yazı alanındayken tek tuşlu kısayollar çalışmaz; yazmanız engellenmez.</span></div>' +
            '</div>';

        var chk = $('#mgkSingle', page), flt = $('#mgkFilter', page);
        function paintOff() {
            var on = singleOn();
            chk.checked = on;
            $$('.mgk-row[data-single="1"]', page).forEach(function (r) { r.classList.toggle('mgk-off', !on); });
        }
        chk.addEventListener('change', function () {
            setSingle(chk.checked);
            paintOff();
            toast(chk.checked ? 'Tek tuşlu kısayollar açık' : 'Tek tuşlu kısayollar kapalı');
        });
        paintOff();

        function filter() {
            var q = flt.value.trim().toLocaleLowerCase('tr'), any = false;
            $$('.mgk-card', page).forEach(function (c) {
                var shown = 0;
                $$('.mgk-row', c).forEach(function (r) {
                    var ok = !q || r.textContent.toLocaleLowerCase('tr').indexOf(q) >= 0;
                    r.style.display = ok ? '' : 'none';
                    if (ok) shown++;
                });
                c.style.display = shown ? '' : 'none';
                if (shown) any = true;
            });
            $('#mgkEmpty', page).style.display = any ? 'none' : 'block';
        }
        flt.addEventListener('input', filter);
        flt.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') { if (flt.value) { flt.value = ''; filter(); } flt.blur(); e.stopPropagation(); }
        });
        /* Dil değişince arama süzgeci yeni metinlerle çalışsın */
        document.addEventListener('mg-lang-change', function () { setTimeout(filter, 60); });
    }

    /* "?" panelinden ve Ayarlar'dan bu sayfaya bağlantı */
    function addLinks() {
        var foot = $('#mgShortcutOverlay .mg-sp-foot');
        if (foot && !foot.querySelector('.mgk-open')) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'mgk-open';
            b.style.cssText = 'margin-left:auto;border:0;border-radius:10px;padding:7px 12px;font:inherit;font-weight:800;font-size:.82rem;cursor:pointer;background:var(--primary-color,#4318ff);color:#fff';
            b.textContent = 'Tüm kısayollar →';
            b.addEventListener('click', function () {
                var ov = $('#mgShortcutOverlay');
                if (ov) ov.style.display = 'none';
                goPage('page-kisayollar');
            });
            foot.style.display = foot.style.display || 'flex';
            foot.style.alignItems = 'center';
            foot.appendChild(b);
        }
        var h4 = $$('#page-ayarlar h4').filter(function (h) { return h.textContent.trim() === 'Klavye Kısayolları'; })[0];
        var box = h4 && h4.closest('.setting-item');
        if (box && !box.querySelector('.mgk-open')) {
            var a = document.createElement('button');
            a.type = 'button';
            a.className = 'mgk-open';
            a.style.cssText = 'border:0;border-radius:12px;padding:9px 14px;font:inherit;font-weight:800;font-size:.88rem;cursor:pointer;background:var(--primary-color,#4318ff);color:#fff';
            a.textContent = 'Tüm kısayolları gör →';
            a.addEventListener('click', function () { goPage('page-kisayollar'); });
            box.appendChild(a);
        }
    }

    function init() {
        var st = document.createElement('style');
        st.id = 'mgKbdCss';
        st.textContent = css;
        document.head.appendChild(st);

        buildPage();
        addLinks();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();

    window.MG_KBD = { go: goPage, groups: GROUPS };
})();
