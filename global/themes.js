/* Ayarlar: tema seçimi (Klasik, Okyanus, Orman, ...) */
(function () {
    var row = document.getElementById('mgSkins');
    if (!row) return;
    function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
    /* Eski vurgu rengi tercihi kaldırıldı: kalıntıyı temizle */
    try { localStorage.removeItem('mugol-primary-color'); } catch (e) {}
    document.documentElement.style.removeProperty('--primary-color');

    /* Temalar: [kimlik, ad] — renkler style.css içinde */
    var SKINS = [['', 'Klasik'], ['okyanus', 'Okyanus'], ['orman', 'Orman'], ['gunbatimi', 'Gün Batımı'], ['gul', 'Gül'],
        ['lavanta', 'Lavanta'], ['nane', 'Nane'], ['kahve', 'Kahve'], ['limon', 'Limon'], ['gece', 'Gece'], ['grafit', 'Grafit']];
    /* Açılır liste (dil seçimi gibi) */
    var sel = document.createElement('select');
    sel.className = 'mg-skin-select';
    sel.setAttribute('aria-label', 'Tema');
    SKINS.forEach(function (s) { sel.add(new Option(s[1], s[0])); });
    row.textContent = '';
    row.appendChild(sel);
    function skin(id) { if (id) document.documentElement.setAttribute('data-skin', id); else document.documentElement.removeAttribute('data-skin'); }
    sel.addEventListener('change', function () { skin(sel.value); set('mg-skin', sel.value); });
    var saved = '';
    try { saved = localStorage.getItem('mg-skin') || ''; } catch (e) {}
    skin(saved); sel.value = saved;
})();
