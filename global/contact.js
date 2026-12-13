/* İletişim: taslak saklama, mesajı kopyalama, gönderilenler listesi (yalnızca bu cihazda) */
(function () {
    var form = document.getElementById('contactForm');
    if (!form) return;
    var DRAFT = 'mg-contact-draft', SENT = 'mg-contact-sent';
    var ids = ['contact-name', 'contact-email', 'contact-category', 'contact-message'];
    var f = ids.map(function (i) { return document.getElementById(i); });
    function read(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
    function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
    function toast(m) { if (window._mgToast) window._mgToast(m, 2600); }
    function count() { f[3].dispatchEvent(new Event('input', { bubbles: true })); }

    function restore() {
        var d = read(DRAFT, []), n = '';
        try { n = localStorage.getItem('mg-profile-name') || ''; } catch (e) {}
        f.forEach(function (el, i) { if (d[i]) el.value = d[i]; });
        if (!f[0].value) f[0].value = n;
        count();
    }
    function save() { write(DRAFT, f.map(function (el) { return el.value; })); }
    form.addEventListener('input', save);
    form.addEventListener('change', save);
    /* hazır metin düğmeleri input olayı üretmese de taslak güncellensin */
    form.addEventListener('click', function (e) { if (e.target.closest('.ct-chip')) setTimeout(save, 0); });

    var copy = document.createElement('button');
    copy.type = 'button'; copy.className = 'mg-p-btn mg-c-copy'; copy.textContent = 'Mesajı Kopyala';
    form.appendChild(copy);
    copy.addEventListener('click', function () {
        var t = f[3].value.trim();
        if (!t) return toast('Önce mesajınızı yazın');
        if (!navigator.clipboard) return toast('Kopyalanamadı');
        navigator.clipboard.writeText(t).then(function () { toast('Mesaj kopyalandı'); }, function () { toast('Kopyalanamadı'); });
    });

    var box = document.createElement('div');
    box.className = 'mg-c-sent';
    form.parentNode.appendChild(box);
    function render() {
        var list = read(SENT, []);
        box.textContent = '';
        box.hidden = !list.length;
        if (!list.length) return;
        var h = document.createElement('h4'); h.textContent = 'Son Mesajlarım'; box.appendChild(h);
        list.forEach(function (m) {
            var b = document.createElement('button');
            b.type = 'button';
            b.textContent = m.date + ' · ' + m.text.slice(0, 60);
            b.addEventListener('click', function () {
                window.resetContactForm();
                restore();
                f[2].value = m.cat; f[3].value = m.text; count(); save();
                f[3].focus();
            });
            box.appendChild(b);
        });
        var c = document.createElement('button');
        c.type = 'button'; c.className = 'mg-c-clear'; c.textContent = 'Listeyi temizle';
        c.addEventListener('click', function () { write(SENT, []); render(); });
        box.appendChild(c);
    }

    form.addEventListener('submit', function () {
        var list = read(SENT, []);
        list.unshift({ date: new Date().toLocaleDateString('tr-TR'), cat: f[2].value, text: f[3].value.trim() });
        write(SENT, list.slice(0, 5));
        try { localStorage.removeItem(DRAFT); } catch (e) {}
        render();
    });
    var again = document.querySelector('#formSuccess button');
    if (again) again.addEventListener('click', restore);

    restore(); render();
})();
