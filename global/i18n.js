/* ═══════════════════════════════════════════════════════════
   MuGöl PORTAL — i18n.js  (Language layer · English / Turkish)
   - Orijinal Türkçe kodlara DOKUNMAZ: sayfa Türkçe yazılmıştır,
     İngilizce modunda metinler bu dosyadaki sözlükle anında çevrilir.
   - Yeni bir metin eklerseniz ve İngilizcesi çıkmazsa: aşağıdaki
     "SÖZLÜK" bölümüne  'Türkçe metin': 'English text'  satırı ekleyin.
   - Varsayılan dil: DEFAULT_LANG ('en'). Seçim "mugol-lang" anahtarında saklanır.
   - Bu dosya index.html'de EN ÜSTTE (head içinde) yüklenmelidir.
═══════════════════════════════════════════════════════════ */
(function () {
    'use strict';

    var LS_KEY = 'mugol-lang';
    var DEFAULT_LANG = 'en';          /* ← Varsayılan dil: 'en' veya 'tr' */
    var SUPPORTED = ['en', 'tr'];
    var NAMES = { tr: 'Türkçe', en: 'English', de: 'Deutsch', fr: 'Français', es: 'Español', ru: 'Русский' };
    var LOC = { en: 'en-US', de: 'de-DE', fr: 'fr-FR', es: 'es-ES', ru: 'ru-RU' };
    /* Temel arayüz çevirileri; burada olmayan metinler İngilizce görünür */
    var EXTRA = {};   /* çeviriler lang-xx.js dosyalarından gelir */
    ['de', 'fr', 'es', 'ru'].forEach(function (l) {
        var src = (window.MG_LANGS || {})[l] || {};
        EXTRA[l] = {};
        Object.keys(src).forEach(function (k) { EXTRA[l][k.replace(/\s+/g, ' ').trim()] = src[k]; });
    });

    /* ═════════════ SÖZLÜK (Türkçe → İngilizce) ═════════════ */
    var DICT = {
"Genel": "General",
"Sayfalar aras\u0131 ge\u00e7i\u015f": "Moving between pages",
"Uygulamalar aras\u0131nda gezinme": "Moving between apps",
"Men\u00fc ve arama": "Menu and search",
"Uygulama ara": "Search apps",
"Bu sayfada ara (yoksa genel arama)": "Search this page (or global search if none)",
"K\u0131sayol panelini a\u00e7 / kapat": "Open / close the shortcuts panel",
"Arama, panel ve pencereleri kapat": "Close search, panels and windows",
"Temay\u0131 de\u011fi\u015ftir": "Switch theme",
"Grid / liste g\u00f6r\u00fcn\u00fcm\u00fc": "Grid / list view",
"Men\u00fcy\u00fc a\u00e7 / kapat": "Open / close the menu",
"Men\u00fcy\u00fc a\u00e7 / kapat (tek tu\u015f)": "Open / close the menu (single key)",
"Ana Sayfaya git": "Go to Home",
"Men\u00fcdeki s\u0131radaki \u00f6\u011feye git": "Jump to the nth item in the menu",
"Klavye K\u0131sayollar\u0131 (bu sayfa)": "Keyboard Shortcuts (this page)",
"Bir \u00f6nceki bakt\u0131\u011f\u0131n sayfaya d\u00f6n": "Return to the page you were on before",
"Sonraki / \u00f6nceki sayfa": "Next / previous page",
"Sonraki / \u00f6nceki uygulamaya ge\u00e7 (ilk bas\u0131\u015f listeye girer)": "Move to the next / previous app (first press enters the list)",
"Odaktaki kart\u0131n yan\u0131ndaki kartlara ge\u00e7": "Move to the neighbouring card",
"Odaktaki uygulamay\u0131 a\u00e7": "Open the focused app",
"Odaktaki uygulamay\u0131 favorilere ekle / \u00e7\u0131kar": "Add / remove the focused app from favourites",
"Sayfan\u0131n ba\u015f\u0131na / sonuna git": "Go to the top / bottom of the page",
"Sayfan\u0131n ba\u015f\u0131na git": "Go to the top of the page",
"Men\u00fcye odaklan": "Focus the menu",
"Men\u00fcde \u00f6\u011feler aras\u0131nda gez": "Move between menu items",
"Men\u00fcden sayfa i\u00e7eri\u011fine ge\u00e7": "Move from the menu to the page content",
"En soldaki karttan men\u00fcye d\u00f6n": "Return to the menu from the leftmost card",
"Arama sonu\u00e7lar\u0131nda se\u00e7 ve a\u00e7 (Ctrl K sonras\u0131)": "Pick and open a search result (after Ctrl K)",
"S\u0131radaki / \u00f6nceki \u00f6\u011feye ge\u00e7": "Move to the next / previous item",
"Fareye dokunmadan portalda gezin: sayfalar aras\u0131nda ge\u00e7in, uygulamalar aras\u0131nda dola\u015f\u0131n ve istedi\u011finizi an\u0131nda a\u00e7\u0131n.": "Get around the portal without touching the mouse: switch pages, move between apps and open what you need instantly.",
"K\u0131sayol ara\u2026": "Search shortcuts\u2026",
"K\u0131sayol ara": "Search shortcuts",
"Tek tu\u015flu k\u0131sayollar a\u00e7\u0131k": "Single-key shortcuts on",
"Tek tu\u015flu k\u0131sayollar kapal\u0131": "Single-key shortcuts off",
"E\u015fle\u015fen k\u0131sayol bulunamad\u0131.": "No matching shortcut found.",
"H\u0131zl\u0131 ba\u015flang\u0131\u00e7: / ile ara, J ile uygulamalara gir, Enter ile a\u00e7.": "Quick start: press / to search, J to enter the apps, Enter to open one.",
"Ekran okuyucu veya sesli komut kullan\u0131yorsan\u0131z, yukar\u0131daki anahtarla tek tu\u015flu k\u0131sayollar\u0131 kapatabilirsiniz. Ctrl / Alt ile ba\u015flayanlar a\u00e7\u0131k kal\u0131r.": "If you use a screen reader or voice control, you can turn off single-key shortcuts with the switch above. Ones that start with Ctrl / Alt stay on.",
"Bir yaz\u0131 alan\u0131ndayken tek tu\u015flu k\u0131sayollar \u00e7al\u0131\u015fmaz; yazman\u0131z engellenmez.": "Single-key shortcuts don't work while you are typing in a field, so typing is never blocked.",
"kapal\u0131": "off",
"sonra bir tu\u015f\u2026": "then press a key\u2026",
"Geri d\u00f6n\u00fclecek sayfa yok": "No page to go back to",
"T\u00fcm k\u0131sayollar \u2192": "All shortcuts \u2192",
"T\u00fcm k\u0131sayollar\u0131 g\u00f6r \u2192": "See all shortcuts \u2192",
", reklam ki\u015fiselle\u015ftirme amac\u0131yla Google'\u0131n \u00e7erez politikas\u0131na g\u00f6re \u00e7erez yerle\u015ftirebilir. Bu \u00e7erezler Google'\u0131n gizlilik politikas\u0131 kapsam\u0131nda y\u00f6netilir ve MuG\u00f6l PORTAL'\u0131n do\u011frudan kontrol\u00fcnde de\u011fildir.": ", shown on the page, may place cookies for ad personalization in line with Google's cookie policy. These cookies are managed under Google's privacy policy and are not under MuG\u00f6l PORTAL's direct control.",
"MuG\u00f6l PORTAL kendi b\u00fcnyesinde \u00e7erez (cookie) kullanmaz. Ancak sayfada g\u00f6sterilen": "MuG\u00f6l PORTAL does not use cookies of its own. However, the",
"20 g\u00fcn \u015fart\u0131 olmadan belgeyi hemen olu\u015fturun.": "Create the certificate right away, without the 20-day requirement.",
"Adres \u00e7ubu\u011fundaki \u2295 simgesi": "The \u2295 icon in the address bar",
"Ad\u0131n\u0131z Soyad\u0131n\u0131z": "Your Full Name",
"Aktif": "Active",
"Al\u0131\u015fveri\u015f Listem": "My Shopping List",
"Ana Sayfa": "Home",
"Ana Sayfaya Git": "Go to Home",
"Ana ekrana eklenir": "Added to your home screen",
"Android 8.0+ desteklenir": "Android 8.0+ supported",
"Android cihazlar i\u00e7in resmi uygulama": "Official app for Android devices",
"Anl\u0131k deprem verileri ve sismik hareket takibi.": "Real-time earthquake data and seismic activity tracking.",
"Arama / Paneli kapat": "Search / Close panel",
"Arama A\u00e7": "Open Search",
"Arama Kapat": "Close Search",
"Ara\u00e7": "Tool",
"Ara\u00e7lar": "Tools",
"Ayarlar": "Settings",
"A\u00e7": "Open",
"A\u015fa\u011f\u0131daki manuel ad\u0131mlar\u0131 takip edebilirsin.": "You can follow the manual steps below.",
"Ba\u011flant\u0131y\u0131 Kopyala": "Copy Link",
"Belki Sonra": "Maybe Later",
"Bildirim Ge\u00e7mi\u015fi": "Notification History",
"Bildirimler": "Notifications",
"Bize Ula\u015f\u0131n": "Contact Us",
"Bo\u015f vakitlerinizi de\u011ferlendirebilece\u011finiz e\u011flenceli oyunlar.": "Fun games to enjoy in your free time.",
"Bu paneli a\u00e7 / kapat": "Open / close this panel",
"Bu sayfada reklam\u0131n y\u00fcklenmesine izin ver.": "Allow ads to load on this page.",
"Buhari": "Bukhari",
"B\u00f6lgesel ve g\u00fcnl\u00fck meteorolojik hava tahminleri.": "Regional and daily weather forecasts.",
"Cevaplamak i\u00e7in dokun": "Tap to answer",
"Daha Fazla": "More",
"Ders notlar\u0131n\u0131z\u0131 girin, a\u011f\u0131rl\u0131kl\u0131 ortalaman\u0131z\u0131 hesaplay\u0131n ve karne durumunuzu an\u0131nda \u00f6\u011frenin.": "Enter your course grades, calculate your weighted average and see your report card status instantly.",
"Destek Ol": "Support Us",
"Destek talebi": "Support request",
"Dijital D\u00fcnyan": "Your Digital World",
"Dijital k\u00fct\u00fcphane ve e\u011fitim portallar\u0131": "Digital library and education portals",
"Di\u011fer Uygulamalarla Payla\u015f": "Share via Other Apps",
"Duygular\u0131n Soka\u011f\u0131": "Street of Emotions",
"D\u00fcnyada hayat\u0131n bir tek manas\u0131 varsa o da sevmektir.": "If life has only one meaning in this world, it is to love.",
"E-Posta Adresiniz": "Your Email Address",
"E-Posta G\u00f6nder": "Send Email",
"E-posta uygulamas\u0131 a\u00e7\u0131ld\u0131!": "Email app opened!",
"Edebi yaz\u0131lar, makaleler ve duygu dolu bir \u015fiir soka\u011f\u0131.": "Literary writings, articles and a street full of poetry.",
"E\u011fitim": "Education",
"E\u011flence": "Entertainment",
"Fikirleriniz, \u00f6nerileriniz veya destek talepleriniz bizim i\u00e7in \u00e7ok de\u011ferli. Formu doldurarak do\u011frudan ekibimize mesaj g\u00f6nderebilirsiniz.": "Your ideas, suggestions and support requests are very valuable to us. You can message our team directly by filling out the form.",
"Geli\u015ftirici": "Developer",
"Geli\u015ftirmede Kullan\u0131lan Yapay Zekalar": "AI Tools Used in Development",
"Geri say\u0131m, kronometre ve \u00e7ok ama\u00e7l\u0131 dijital saya\u00e7 arac\u0131.": "Countdown, stopwatch and multi-purpose digital counter.",
"Gizle": "Hide",
"Gizlilik": "Privacy",
"Gizlilik Politikas\u0131": "Privacy Policy",
"Google Play'den \u0130ndir": "Get it on Google Play",
"Google analitik hizmetleri": "Google analytics services",
"Grid / Liste ge\u00e7i\u015f": "Grid / List toggle",
"G\u00dcN\u00dcN HAD\u0130S\u0130": "HADITH OF THE DAY",
"G\u00dcN\u00dcN SORUSU": "QUESTION OF THE DAY",
"G\u00dcN\u00dcN S\u00d6Z\u00dc": "QUOTE OF THE DAY",
"G\u00f6r\u00fcn\u00fcm Modu": "Layout Mode",
"G\u00f6z yorgunlu\u011funu azaltmak i\u00e7in aray\u00fcz\u00fc koyu renklerle kullan\u0131n.": "Use dark colors to reduce eye strain.",
"G\u00fcncel d\u00f6viz kurlar\u0131 ve piyasa ekonomi verileri.": "Live exchange rates and market data.",
"G\u00fcncel haberler ve \u00f6nemli geli\u015fmeler.": "Latest news and important developments.",
"G\u00fcncelleme Yap": "Update",
"G\u00fcnl\u00fck": "Daily",
"G\u00fcnl\u00fck ihtiya\u00e7lar\u0131n\u0131z\u0131 ve al\u0131\u015fveri\u015f listenizi y\u00f6netin.": "Manage your daily needs and shopping list.",
"G\u00fcnl\u00fck planlar\u0131n\u0131z\u0131 ve etkinliklerinizi buradan takip edin.": "Keep track of your daily plans and events here.",
"G\u00fcn\u00fcn sorusu y\u00fckleniyor\u2026": "Loading question of the day\u2026",
"G\u00fcvenli (HTTPS)": "Secure (HTTPS)",
"G\u00fcvenlik": "Security",
"G\u00fcvenlik ve Sorumluluk": "Security & Responsibility",
"Hadis-i \u015eerif": "Hadith",
"Hangi Veriler, Nerede Saklan\u0131r?": "What Data Is Stored, and Where?",
"Hangi bildirimleri okudu\u011funuza dair bilgi cihaz\u0131n\u0131zdaki localStorage'a kaydedilir. \u0130\u00e7erik d\u0131\u015far\u0131ya aktar\u0131lmaz.": "Information about which notifications you have read is saved to your device's localStorage. Content is not transmitted elsewhere.",
"Hangisini Se\u00e7meliyim?": "Which Should I Choose?",
"Hata bildirimi": "Bug report",
"Haz\u0131r Metinler": "Quick Templates",
"Hen\u00fcz uygulama a\u00e7mad\u0131n\u0131z.": "You haven't opened any apps yet.",
"Hesap Bilgileri": "Account Information",
"Hesap Durumu": "Account Status",
"H\u0131zl\u0131 a\u00e7\u0131l\u0131r": "Opens quickly",
"H\u0131zl\u0131, pratik ve fonksiyonel dijital hesap makinesi.": "A fast, practical and functional digital calculator.",
"IQ testleri ve zeka geli\u015ftirici e\u011flenceli sorularla kendinizi \u00f6l\u00e7\u00fcn.": "Measure yourself with IQ tests and fun brain-training questions.",
"Karanl\u0131k Mod": "Dark Mode",
"Karne Not Hesaplama": "Report Card Grade Calculator",
"Kart": "Card",
"Kart ba\u011flam men\u00fcs\u00fc": "Card context menu",
"Kategori": "Category",
"Kategori se\u00e7in...": "Select a category...",
"Kategoriler": "Categories",
"Kay\u0131tl\u0131 \u00dcye": "Registered Member",
"Kendi kartlar\u0131n\u0131z\u0131 kolayca tasarlay\u0131n ve \u00f6zelle\u015ftirin.": "Easily design and customize your own cards.",
"Ki\u015fisel dijital panonuzu olu\u015fturun, widget'larla \u00f6zelle\u015ftirin.": "Build your personal digital board and customize it with widgets.",
"Klavye K\u0131sayollar\u0131": "Keyboard Shortcuts",
"Kod aktive edildikten sonra \u00f6zel \u00f6zellikler etkinle\u015fir.": "Special features become active once the code is activated.",
"Kodu \u0130ptal Et": "Cancel Code",
"Konumunuza \u00f6zel g\u00fcncel namaz ve iftar vakitleri.": "Up-to-date prayer and iftar times for your location.",
"Kopyala": "Copy",
"Kullan\u0131c\u0131": "User",
"Kullan\u0131c\u0131 Ad\u0131": "Username",
"Kurucu & Geli\u015ftirici": "Founder & Developer",
"Kurulu\u015f": "Founded",
"Kurulu\u015f Tarihi: 2 Ekim 2025": "Founded: October 2, 2025",
"K\u00fcrk Mantolu Madonna": "Madonna in a Fur Coat",
"K\u0131sayollar": "Shortcuts",
"Liste": "List",
"MEN\u00dc": "MENU",
"Manuel Kurulum": "Manual Installation",
"Masa\u00fcst\u00fc": "Desktop",
"Matemati\u011fi e\u011flenceli ve anla\u015f\u0131l\u0131r k\u0131lan interaktif sorular, al\u0131\u015ft\u0131rmalar ve \u00f6\u011fretici i\u00e7erikler.": "Interactive questions, exercises and tutorials that make math fun and easy to understand.",
"Men\u00fc \u00f6\u011fesine git": "Go to menu item",
"Men\u00fcy\u00fc A\u00e7/Kapat": "Toggle Menu",
"Merhaba \ud83d\udc4b": "Hello \ud83d\udc4b",
"Mesaj Kategorisi": "Message Category",
"Mesaj\u0131n\u0131z": "Your Message",
"Mesaj\u0131n\u0131z\u0131 e-posta uygulaman\u0131zdan g\u00fcvenle g\u00f6nderebilirsiniz.": "You can safely send your message from your email app.",
"Mobil": "Mobile",
"Mobil, tablet veya masa\u00fcst\u00fc d\u00fczenini se\u00e7in.": "Choose a mobile, tablet or desktop layout.",
"Modern ve kapsaml\u0131 dijital e\u011fitim portal\u0131 eri\u015fimi.": "Access to a modern, comprehensive digital education portal.",
"MuG\u00f6l Dijital Pano": "MuG\u00f6l Digital Board",
"MuG\u00f6l Bilgi Ekran\u0131": "MuG\u00f6l Info Screen",
"G\u00fcncel bilgileri tek ekranda g\u00f6r\u00fcnt\u00fcleyin.": "View up-to-date information on a single screen.",
"MuG\u00f6l Edebiyat": "MuG\u00f6l Literature",
"MuG\u00f6l Ekonomi": "MuG\u00f6l Economy",
"MuG\u00f6l Haber": "MuG\u00f6l News",
"MuG\u00f6l Hava Durumu": "MuG\u00f6l Weather",
"MuG\u00f6l Hesap": "MuG\u00f6l Calculator",
"MuG\u00f6l Hikayeler": "MuG\u00f6l Stories",
"MuG\u00f6l Karne Not Hesaplama": "MuG\u00f6l Grade Calculator",
"MuG\u00f6l Kart At\u00f6lyesi": "MuG\u00f6l Card Studio",
"MuG\u00f6l Not Defterim": "MuG\u00f6l Notebook",
"MuG\u00f6l QR Kod Okuyucu": "MuG\u00f6l QR Code Scanner",
"MuG\u00f6l Renk Paleti": "MuG\u00f6l Color Palette",
"MuG\u00f6l Saya\u00e7": "MuG\u00f6l Counter",
"MuG\u00f6l Sa\u011fl\u0131k": "MuG\u00f6l Health",
"MuG\u00f6l Sismik Radar": "MuG\u00f6l Seismic Radar",
"MuG\u00f6l Takvim": "MuG\u00f6l Calendar",
"MuG\u00f6l T\u00fcrk\u00e7e": "MuG\u00f6l Turkish",
"MuG\u00f6l \u00d6zge\u00e7mi\u015f": "MuG\u00f6l Resume",
"MuG\u00f6l \u0130msak Vakti": "MuG\u00f6l Prayer Times",
"MuG\u00f6l PORTAL | Dijital D\u00fcnyan Tek Bir Portalda": "MuG\u00f6l PORTAL | Your Digital World in One Portal",
"MuG\u00f6l PORTAL \u2014 Dijital D\u00fcnyan Tek Bir Portalda": "MuG\u00f6l PORTAL \u2014 Your Digital World in One Portal",
"MuG\u00f6l PORTAL \u00fccretsiz ve herkese a\u00e7\u0131k. A\u015fa\u011f\u0131daki reklam\u0131 izleyerek siteyi ya\u015fatmam\u0131za katk\u0131da bulunabilirsin. Te\u015fekk\u00fcrler! \ud83d\udc99": "MuG\u00f6l PORTAL is free and open to everyone. You can help keep the site alive by watching the ad below. Thank you! \ud83d\udc99",
"MuG\u00f6l PORTAL \u00fcyesi": "MuG\u00f6l PORTAL member",
"MuG\u00f6l PORTAL \u2014 K\u0131sayol Rehberi": "MuG\u00f6l PORTAL \u2014 Shortcut Guide",
"MuG\u00f6l PORTAL'\u0131 Seviyor Musun?": "Do You Like MuG\u00f6l PORTAL?",
"MuG\u00f6l PORTAL'\u0131 arkada\u015flar\u0131nla payla\u015f": "Share MuG\u00f6l PORTAL with your friends",
"MuG\u00f6l PORTAL'\u0131 \u0130ndir": "Download MuG\u00f6l PORTAL",
"MuG\u00f6l PORTAL'\u0131n mevcut lisansl\u0131 ve g\u00fcncel s\u00fcr\u00fcm bilgisi.": "Current licensed version information for MuG\u00f6l PORTAL.",
"MuG\u00f6l PORTAL, dijital ara\u00e7lar\u0131 tek \u00e7at\u0131 alt\u0131nda toplayarak g\u00fcnl\u00fck ya\u015fam\u0131 kolayla\u015ft\u0131rmay\u0131 hedefleyen bir platform projesidir. E\u011fitim, g\u00fcnl\u00fck takip ve e\u011flence kategorilerinde sunulan uygulamalarla kullan\u0131c\u0131lar\u0131n hayat\u0131n\u0131 daha verimli ve d\u00fczenli h\u00e2le getirmeyi ama\u00e7lar.": "MuG\u00f6l PORTAL is a platform project that aims to make daily life easier by bringing digital tools together under one roof. With apps offered in the education, daily tracking and entertainment categories, it aims to make users' lives more efficient and organized.",
"MuG\u00f6l PORTAL, tema ve dil gibi yerel tercihlerinizi yaln\u0131zca cihaz\u0131n\u0131z\u0131n taray\u0131c\u0131 depolama alan\u0131nda (localStorage) saklar. Verileriniz \u00fc\u00e7\u00fcnc\u00fc \u015fah\u0131slarla payla\u015f\u0131lmaz, sat\u0131lmaz ve reklam amac\u0131yla kullan\u0131lmaz.": "MuG\u00f6l PORTAL stores local preferences such as theme and language only in your device's browser storage (localStorage). Your data is not shared with third parties, sold, or used for advertising.",
"Nas\u0131l destek olabilirsin?": "How can you help?",
"Not Defterim": "My Notebook",
"Otomatik g\u00fcncellemeler": "Automatic updates",
"Oturum S\u00fcresi": "Session Duration",
"Oyunlar ve e\u011flenceli uygulamalar": "Games and fun apps",
"PDF dosyalar\u0131 olu\u015fturun, d\u00fczenleyin ve kolayca y\u00f6netin.": "Create, edit and easily manage PDF files.",
"Payla\u015f": "Share",
"Platform S\u00fcr\u00fcm\u00fc": "Platform Version",
"Platformun varsay\u0131lan dilini se\u00e7in.": "Choose the platform's default language.",
"Play Store'da 5 y\u0131ld\u0131z vererek destek olabilirsin!": "You can support us by giving 5 stars on the Play Store!",
"Play Store'da De\u011ferlendir": "Rate on Play Store",
"Portali daha h\u0131zl\u0131 kullanmak i\u00e7in k\u0131sayollar\u0131 \u00f6\u011frenin.": "Learn the shortcuts to use the portal faster.",
"Portal\u0131 tam ekran olarak g\u00f6r\u00fcnt\u00fclemek i\u00e7in butona t\u0131klay\u0131n.": "Click the button to view the portal in full screen.",
"Profesyonel \u00f6zge\u00e7mi\u015f olu\u015fturma ve d\u00fczenleme arac\u0131.": "A professional r\u00e9sum\u00e9 builder and editor.",
"Profil": "Profile",
"Profilim": "My Profile",
"QR Kod Okuyucu": "QR Code Scanner",
"QR kodlar\u0131n\u0131 h\u0131zl\u0131ca okuyun ve i\u00e7eriklerine an\u0131nda ula\u015f\u0131n.": "Scan QR codes quickly and access their contents instantly.",
"Reklam": "Ad",
"Reklams\u0131z eri\u015fim i\u00e7in size verilen \u00f6zel kodu girin.": "Enter the special code you were given for ad-free access.",
"Reklam\u0131 \u0130zle & Destek Ol": "Watch Ad & Support Us",
"Renkler olu\u015fturun, hex/rgb kodlar\u0131n\u0131 ke\u015ffedin ve paleti kaydedin.": "Create colors, explore hex/rgb codes and save your palette.",
"Rozetlerim": "My Badges",
"Sayfa Yukar\u0131": "Page Up",
"Sayfa ba\u015f\u0131na git": "Go to top of page",
"Sa\u011f T\u0131k": "Right Click",
"Sa\u011fl\u0131k": "Health",
"Sa\u011fl\u0131k verileri, \u00f6l\u00e7\u00fcmleri ve takip ara\u00e7lar\u0131.": "Health data, measurements and tracking tools.",
"Sekme men\u00fcden kalkar. A\u00e7mak i\u00e7in Ayarlar'da s\u00fcr\u00fcme 5 kez bas\u0131n.": "The tab disappears from the menu. To open it, tap the version 5 times in Settings.",
"Sesli kitapl\u0131k ve hikaye platformu. Dinle, oku, favorile ve kendi hikaye yolculu\u011funu ke\u015ffet.": "An audiobook and story platform. Listen, read, favorite and discover your own story journey.",
"Se\u00e7ti\u011finiz koyu/a\u00e7\u0131k tema, renk paleti ve dil ayar\u0131 taray\u0131c\u0131 localStorage'\u0131nda tutulur. Sayfay\u0131 kapatsan\u0131z da tercihleriniz korunur.": "Your chosen dark/light theme, color palette and language setting are kept in your browser's localStorage. Your preferences are preserved even if you close the page.",
"Sismik Radar": "Seismic Radar",
"Sistem Dili": "System Language",
"Sistem S\u00fcr\u00fcm\u00fc": "System Version",
"Siteyi arkada\u015flar\u0131nla payla\u015f.": "Share the site with your friends.",
"Sizin en hay\u0131rl\u0131n\u0131z, Kur'an'\u0131 \u00f6\u011frenen ve \u00f6\u011fretendir.": "The best among you are those who learn the Qur'an and teach it.",
"Son A\u00e7\u0131lanlar": "Recently Opened",
"Son Kullan\u0131lanlar": "Recently Used",
"Sosyal Medya Hesaplar\u0131m\u0131z": "Our Social Media Accounts",
"Sunucu depolama yoktur": "No server-side storage",
"Takvim, hava, haber ve daha fazlas\u0131": "Calendar, weather, news and more",
"Tam Ekran Modu": "Fullscreen Mode",
"Tam Ekrana Ge\u00e7": "Enter Fullscreen",
"Taray\u0131c\u0131 men\u00fcs\u00fc \u2192 \"Ana ekrana ekle\"": "Browser menu \u2192 \"Add to Home screen\"",
"Taray\u0131c\u0131n\u0131zda \u00e7al\u0131\u015fan masa\u00fcst\u00fc deneyimi, MuG\u00f6l'\u00fcn kendi i\u015fletim sistemi aray\u00fcz\u00fc.": "A desktop experience running in your browser \u2014 MuG\u00f6l's own operating system interface.",
"Tek Bir Portalda": "In One Portal",
"Tema, Renk ve Dil Tercihleri": "Theme, Color and Language Preferences",
"Temay\u0131 De\u011fi\u015ftir": "Toggle Theme",
"Temizle": "Clear",
"Test Et": "Test",
"Test Sekmesini Gizle": "Hide Test Tab",
"Te\u015fekk\u00fcr": "Thanks",
"Te\u015fekk\u00fcr Belgesi": "Certificate of Appreciation",
"T\u00fcm b\u00f6l\u00fcmler ve ara\u00e7lar": "All sections and tools",
"T\u00fcm platformdaki metin boyutlar\u0131n\u0131 ihtiyac\u0131n\u0131za g\u00f6re ayarlay\u0131n.": "Adjust text size across the whole platform to suit your needs.",
"T\u00fcm veriler yaln\u0131zca cihaz\u0131n\u0131z\u0131n taray\u0131c\u0131 deposunda (localStorage) saklan\u0131r. Verilerinizi temizlemek i\u00e7in taray\u0131c\u0131n\u0131z\u0131n \"Site Verilerini Temizle\" \u00f6zelli\u011fini kullanabilirsiniz.": "All data is stored only in your device's browser storage (localStorage). To clear your data, use your browser's \"Clear Site Data\" feature.",
"T\u00fcm\u00fc": "All",
"T\u00fcm\u00fcn\u00fc Okundu \u0130\u015faretle": "Mark All as Read",
"T\u00fcrk ve d\u00fcnya edebiyat\u0131na dair yaz\u0131lar, \u015fiirler ve edebi i\u00e7erikler.": "Writings, poems and literary content on Turkish and world literature.",
"T\u00fcrk\u00e7e dil becerilerini geli\u015ftiren al\u0131\u015ft\u0131rmalar, yaz\u0131m kurallar\u0131 ve zengin dil e\u011fitim i\u00e7erikleri.": "Exercises, spelling rules and rich language-learning content to improve your Turkish skills.",
"Uygula": "Apply",
"Uygulama": "App",
"Uygulama Ara": "Search Apps",
"Uygulamay\u0131 Payla\u015f": "Share the App",
"Uygulamay\u0131 Play Store'da puanla.": "Rate the app on the Play Store.",
"Uygulamay\u0131 Y\u00fckle": "Install the App",
"Uygulamay\u0131 cihaz\u0131na ekleyerek internet olmadan da kullanabilirsin.": "Add the app to your device to use it even without internet.",
"Uygulamay\u0131 nas\u0131l de\u011ferlendirirsin?": "How would you rate the app?",
"Veri sat\u0131\u015f\u0131 yoktur": "No data sales",
"Verileriniz G\u00fcvenli Bulut Altyap\u0131s\u0131nda Saklan\u0131r": "Your Data Is Stored on Secure Cloud Infrastructure",
"Video Reklam": "Video Ad",
"Word belgelerini taray\u0131c\u0131da a\u00e7\u0131n, d\u00fczenleyin ve kaydedin.": "Open, edit and save Word documents in your browser.",
"Yapay zeka destekli ak\u0131ll\u0131 asistan\u0131n\u0131z, sorular\u0131n\u0131za an\u0131nda yan\u0131t versin.": "Your AI-powered smart assistant \u2014 get instant answers to your questions.",
"Yaz\u0131 Boyutu": "Text Size",
"Yeni Mesaj G\u00f6nder": "Send New Message",
"Yeni Sekmede A\u00e7": "Open in New Tab",
"Yenilemek i\u00e7in \u00e7ekin": "Pull to refresh",
"Y\u00fckleniyor...": "Loading...",
"\u00c7erezler (Cookies)": "Cookies",
"\u00c7evrimd\u0131\u015f\u0131 \u00e7al\u0131\u015f\u0131r": "Works offline",
"\u00d6nbelle\u011fi temizleyerek portal\u0131 en g\u00fcncel s\u00fcr\u00fcm\u00fcne g\u00fcnceller.": "Clears the cache and updates the portal to its latest version.",
"\u00d6nemli g\u00fcnlerde a\u00e7\u0131l\u0131\u015fta \u00e7\u0131kan tebrik ekran\u0131n\u0131 \u015fimdi \u00f6nizleyin.": "Preview the greeting screen shown at launch on special days.",
"\u00d6nemli notlar\u0131n\u0131z\u0131 h\u0131zl\u0131ca yaz\u0131n ve g\u00fcvenle saklay\u0131n.": "Quickly jot down important notes and store them safely.",
"\u00d6neri": "Suggestion",
"\u00d6zel G\u00fcnler \u00b7 Kutlama Ekran\u0131": "Special Days \u00b7 Celebration Screen",
"\u00d6zel e\u011fitim i\u00e7erikleri, dijital k\u00fct\u00fcphane ve d\u00f6k\u00fcmanlar.": "Special educational content, digital library and documents.",
"\u00d6zellik iste\u011fi": "Feature request",
"\u00dccretsiz": "Free",
"\u00dccretsiz Plan": "Free Plan",
"\u00dcyelik Kodu": "Membership Code",
"\u00dcyelik Tipi": "Membership Type",
"\u00dc\u00e7\u00fcnc\u00fc taraf payla\u015f\u0131m\u0131 yoktur": "No third-party sharing",
"\u0130leti\u015fim": "Contact",
"\u0130lginiz i\u00e7in te\u015fekk\u00fcrler!": "Thank you for your interest!",
"\u0130lk Kay\u0131t Tarihi": "First Registration Date",
"\u0130ndir": "Download",
"\u0130ngilizce \u00f6\u011frenmek, pratik yapmak ve kelime da\u011farc\u0131\u011f\u0131n\u0131z\u0131 geli\u015ftirmek i\u00e7in interaktif e\u011fitim platformu.": "An interactive education platform for learning English, practicing and building your vocabulary.",
"\u0130\u015f birli\u011fi": "Collaboration",
"\u0130\u015finizi kolayla\u015ft\u0131ran dijital ara\u00e7lar": "Digital tools that make your work easier",
"\u2192 \"Ana Ekrana Ekle\"": "\u2192 \"Add to Home Screen\"",
"\u26a0\ufe0f Taray\u0131c\u0131n otomatik kurulumu desteklemiyor.": "\u26a0\ufe0f Your browser doesn't support automatic installation.",
"\u2705 Arka planda \u00e7al\u0131\u015f\u0131r": "\u2705 Runs in the background",
"\u2705 Bildirim deste\u011fi": "\u2705 Notification support",
"\u2705 D\u00fc\u015f\u00fck depolama": "\u2705 Low storage",
"\u2705 Her platformda": "\u2705 Works on every platform",
"\u2705 Kurulum gerekmez": "\u2705 No installation needed",
"\u2705 Otomatik g\u00fcncelleme": "\u2705 Automatic updates",
"\ud83c\udd98 Destek Talebi": "\ud83c\udd98 Support Request",
"\ud83d\udc1b Hata Bildirimi": "\ud83d\udc1b Bug Report",
"\ud83d\udca1 \u00d6neri": "\ud83d\udca1 Suggestion",
"\ud83d\udcac Di\u011fer": "\ud83d\udcac Other",
"\ud83d\udcf1 Yaln\u0131zca Android": "\ud83d\udcf1 Android only",
"\ud83e\udd1d \u0130\u015f Birli\u011fi": "\ud83e\udd1d Collaboration",
"\u00b7 dokun, mesaja eklensin": "\u00b7 tap to add to message",
"Alt Men\u00fc": "Bottom Menu",
"Ana Men\u00fc": "Main Menu",
"Arama kutusu": "Search box",
"Aramay\u0131 Kapat": "Close Search",
"Ara\u00e7 Uygulamalar\u0131": "Tool Apps",
"Ba\u011flant\u0131y\u0131 kopyala": "Copy link",
"Bildirim Paneli": "Notification Panel",
"B\u00fcy\u00fck Boyut": "Large Size",
"Dil se\u00e7imi": "Language selection",
"E\u011fitim Uygulamalar\u0131": "Education Apps",
"E\u011flence Uygulamalar\u0131": "Entertainment Apps",
"Ge\u00e7mi\u015fi temizle": "Clear history",
"Grid / Liste G\u00f6r\u00fcn\u00fcm\u00fc": "Grid / List View",
"Grid g\u00f6r\u00fcn\u00fcm\u00fc": "Grid view",
"G\u00f6r\u00fcn\u00fcm modu": "Layout mode",
"G\u00f6r\u00fcn\u00fcm se\u00e7imi": "View selection",
"G\u00f6r\u00fc\u015f\u00fcn\u00fcz\u00fc payla\u015f\u0131n (iste\u011fe ba\u011fl\u0131)...": "Share your feedback (optional)...",
"G\u00fcnl\u00fck Uygulamalar": "Daily Apps",
"G\u00fcn\u00fcn hadisi \u2014 MuG\u00f6l \u0130msak Vakti": "Hadith of the day \u2014 MuG\u00f6l Prayer Times",
"G\u00fcn\u00fcn sorusu \u2014 cevaplamak i\u00e7in a\u00e7": "Question of the day \u2014 open to answer",
"G\u00fcn\u00fcn s\u00f6z\u00fc \u2014 MuG\u00f6l Edebiyat": "Quote of the day \u2014 MuG\u00f6l Literature",
"G\u00fcn\u00fcn s\u00f6z\u00fc, hadisi ve sorusu": "Quote, hadith and question of the day",
"Hakk\u0131m\u0131zda Sayfas\u0131": "About Page",
"Kapat": "Close",
"Kart Se\u00e7enekleri": "Card Options",
"Kart g\u00f6r\u00fcn\u00fcm\u00fc": "Card view",
"Klavye k\u0131sayollar\u0131": "Keyboard shortcuts",
"Klavye k\u0131sayollar\u0131n\u0131 g\u00f6ster": "Show keyboard shortcuts",
"Kullan\u0131c\u0131 men\u00fcs\u00fc": "User menu",
"Kurucu Foto\u011fraf\u0131 - Muhammet G\u00f6lp\u0131nar": "Founder Photo - Muhammet G\u00f6lp\u0131nar",
"K\u00fc\u00e7\u00fck Boyut": "Small Size",
"Liste g\u00f6r\u00fcn\u00fcm\u00fc": "List view",
"L\u00fctfen mesaj\u0131n\u0131z\u0131 buraya yaz\u0131n...": "Please write your message here...",
"Men\u00fcde ara": "Search menu",
"Men\u00fcde ara...": "Search menu...",
"MuG\u00f6l Portal a\u00e7\u0131l\u0131\u015f animasyonu": "MuG\u00f6l Portal intro animation",
"Platform \u0130statistikleri": "Platform Statistics",
"Play Store De\u011ferlendirme": "Play Store Rating",
"Profil men\u00fcs\u00fc": "Profile menu",
"Sayfay\u0131 Yenile": "Refresh Page",
"Sistem Ayarlar\u0131": "System Settings",
"Son kullan\u0131lanlar": "Recently used",
"Son kullan\u0131lanlar\u0131 temizle": "Clear recently used",
"Son ziyaret edilenler": "Recently visited",
"Takvim, hava durumu, ekonomi, e\u011fitim, sa\u011fl\u0131k, deprem takibi, not defteri ve daha fazlas\u0131. T\u00fcm dijital uygulamalar\u0131n\u0131z tek platformda.": "Calendar, weather, economy, education, health, earthquake tracking, notebook and more. All your digital apps on a single platform.",
"MuG\u00f6l PORTAL \u2013 Takvim, hava durumu, ekonomi, e\u011fitim, sa\u011fl\u0131k, deprem takibi, not defteri ve daha fazlas\u0131. T\u00fcm dijital uygulamalar\u0131n\u0131z tek platformda.": "MuG\u00f6l PORTAL \u2013 Calendar, weather, economy, education, health, earthquake tracking, notebook and more. All your digital apps on a single platform.",
"Takvim, hava durumu, ekonomi, e\u011fitim, sa\u011fl\u0131k ve daha fazlas\u0131. MuG\u00f6l PORTAL ile t\u00fcm dijital ara\u00e7lar\u0131n\u0131za tek yerden ula\u015f\u0131n.": "Calendar, weather, economy, education, health and more. Access all your digital tools in one place with MuG\u00f6l PORTAL.",
"Takvim, hava durumu, ekonomi, e\u011fitim, sa\u011fl\u0131k ve daha fazlas\u0131. T\u00fcm dijital ara\u00e7lar\u0131n\u0131za tek yerden ula\u015f\u0131n.": "Calendar, weather, economy, education, health and more. Access all your digital tools in one place.",
"Tema De\u011fi\u015ftir": "Change Theme",
"T\u00fcm Uygulamalar": "All Apps",
"T\u00fcrk\u00e7e": "Turkish",
"Uygulama Ara (Ctrl+K)": "Search Apps (Ctrl+K)",
"Uygulama Arama": "App Search",
"Uygulama ara...": "Search apps...",
"Yaz\u0131 boyutu ayar\u0131": "Text size setting",
"Yaz\u0131 boyutunu b\u00fcy\u00fct": "Increase text size",
"Yaz\u0131 boyutunu k\u00fc\u00e7\u00fclt": "Decrease text size",
"Varsay\u0131lan Boyut": "Default Size",
"Varsay\u0131lan yaz\u0131 boyutu": "Default text size",
"Yeni mesaj g\u00f6nder": "Send new message",
"Yenile": "Refresh",
"ornek@email.com": "name@example.com",
"\u00d6RNEK: MUGOL-2025": "EXAMPLE: MUGOL-2025",
"\u00d6nbelle\u011fi temizle ve sayfay\u0131 yenile": "Clear cache and reload page",
"\u00d6nizlenecek kutlamay\u0131 se\u00e7in": "Select a celebration to preview",
"\u00d6rn: Ad Soyad": "E.g. Full Name",
"\u0130leti\u015fim Bilgileri": "Contact Information",
"G\u00f6nderen": "From",
"E-posta": "Email",
"Tarih": "Date",
"Merhaba, MuG\u00f6l PORTAL i\u00e7in bir \u00f6nerim var:": "Hello, I have a suggestion for MuG\u00f6l PORTAL:",
"Merhaba, portalda \u015fu \u00f6zelli\u011fin olmas\u0131n\u0131 \u00e7ok isterim:": "Hello, I would really like the portal to have this feature:",
"Merhaba, bir hata ile kar\u015f\u0131la\u015ft\u0131m. Nerede: Ne oldu: Cihaz / taray\u0131c\u0131:": "Hello, I ran into a bug.\nWhere: \nWhat happened: \nDevice / browser:",
"Merhaba, yard\u0131ma ihtiyac\u0131m var. Sorunum \u015fu:": "Hello, I need help. My problem is:",
"Merhaba, sizinle i\u015f birli\u011fi yapmak istiyorum. Teklifim:": "Hello, I would like to collaborate with you. My proposal:",
"Merhaba, MuG\u00f6l PORTAL i\u00e7in te\u015fekk\u00fcr etmek istedim.": "Hello, I wanted to say thank you for MuG\u00f6l PORTAL.",
"Ba\u015flat\u0131l\u0131yor": "Starting",
"Uygulamalar haz\u0131rlan\u0131yor": "Preparing apps",
"Son ayarlar yap\u0131l\u0131yor": "Finalizing settings",
"Ho\u015f geldiniz": "Welcome",
"Sonu\u00e7 bulunamad\u0131.": "No results found.",
"Ho\u015f Geldiniz! \ud83d\udc4b": "Welcome! \ud83d\udc4b",
"Reklams\u0131z Plan": "Ad-Free Plan",
"Premium \u00dcye": "Premium Member",
"\u2705 \u00dcyelik kodu kald\u0131r\u0131ld\u0131.": "\u2705 Membership code removed.",
"\u2705 Kod zaten aktif! Reklamlar kapal\u0131.": "\u2705 Code is already active! Ads are off.",
"\u26a0\ufe0f L\u00fctfen bir kod girin.": "\u26a0\ufe0f Please enter a code.",
"\ud83c\udf89 Tebrikler! Kod aktive edildi. Art\u0131k reklams\u0131z deneyim ya\u015f\u0131yorsunuz!": "\ud83c\udf89 Congratulations! Code activated. You now enjoy an ad-free experience!",
"\u274c Ge\u00e7ersiz kod. L\u00fctfen do\u011fru kodu girin.": "\u274c Invalid code. Please enter the correct code.",
"Uygulama A\u00e7\u0131l\u0131yor": "Opening App",
"L\u00fctfen reklam\u0131 izleyin": "Please watch the ad",
"Reklam \u00b7 MuG\u00f6l PORTAL": "Ad \u00b7 MuG\u00f6l PORTAL",
"Ge\u00e7 \u2192": "Skip \u2192",
"\u2713 Ge\u00e7ebilirsiniz": "\u2713 You can skip",
"Zeka": "Brain",
"Aksiyon": "Action",
"Bulmaca": "Puzzle",
"Strateji": "Strategy",
"Sim\u00fclasyon": "Simulation",
"Beceri": "Skill",
"Uzay": "Space",
"Klasik": "Classic",
"Yar\u0131\u015f": "Racing",
"Kelime": "Word",
"Bilgi": "Trivia",
"Zeka & Bulmaca": "Brain & Puzzle",
"YEN\u0130": "NEW",
"POP\u00dcLER": "POPULAR",
"Ok Labirenti": "Arrow Maze",
"Enerji T\u00fcpleri": "Energy Tubes",
"Kuantum Kalkan\u0131": "Quantum Shield",
"U\u00e7ak Sim\u00fclasyonu": "Flight Simulator",
"Haf\u0131za Kartlar\u0131": "Memory Cards",
"Y\u0131lan Oyunu": "Snake",
"Araba Yar\u0131\u015f\u0131": "Car Racing",
"Kelime \u00dcstad\u0131": "Word Wizard",
"Dama Oyunu": "Turkish Draughts",
"K\u0131zma Birader": "Ludo",
"Adam Asmaca": "Hangman",
"Kelime Puzzle": "Word Puzzle",
"Oklar\u0131 takip ederek do\u011fru \u00e7\u0131k\u0131\u015f\u0131 bul!": "Follow the arrows and find the right exit!",
"Ekrana bas\u0131l\u0131 tut, kuleyi y\u0131k, \u00f6fke modunu a\u00e7!": "Hold the screen, smash the tower, unleash rage mode!",
"Neon \u0131\u015f\u0131klar alt\u0131nda yapay zekaya kar\u015f\u0131 kap\u0131\u015f!": "Face off against the AI under neon lights!",
"Kozmik uzayda kelimeleri bul, zekan\u0131 test et!": "Find words in cosmic space and test your mind!",
"Say\u0131lar\u0131 birle\u015ftir, 2048'e ula\u015f!": "Merge the numbers and reach 2048!",
"T\u00fcpleri ba\u011fla, enerjiyi ak\u0131t!": "Connect the tubes and let the energy flow!",
"Kalkan\u0131n\u0131 y\u00f6net, d\u00fc\u015fmanlar\u0131 savu\u015f!": "Control your shield and fend off the enemies!",
"Gizli kelimeleri bul, siber d\u00fcnyan\u0131n hakimi ol!": "Find the hidden words and rule the cyber world!",
"3D kokpite ge\u00e7, g\u00f6ky\u00fcz\u00fcn\u00fc fethet!": "Jump into the 3D cockpit and conquer the skies!",
"Bloklar\u0131 yerle\u015ftir, kombolar yap!": "Place the blocks and chain combos!",
"B\u0131\u00e7aklar\u0131n\u0131 bile, meyveleri kes.": "Sharpen your blades and slice the fruit.",
"Borular\u0131n aras\u0131ndan ge\u00e7 ve rekoru k\u0131r.": "Fly through the pipes and break the record.",
"Galaksiyi d\u00fc\u015fman istilas\u0131ndan kurtar!": "Save the galaxy from the enemy invasion!",
"Bloklar\u0131 \u00fcst \u00fcste diz, kule in\u015fa et.": "Stack the blocks and build a tower.",
"Ayn\u0131 renk toplar\u0131 e\u015fle\u015ftir ve patlat.": "Match balls of the same color and pop them.",
"Kartlar\u0131 e\u015fle\u015ftir, haf\u0131zan\u0131 zorla.": "Match the cards and challenge your memory.",
"Klasik efsane! Yemi ye, uza.": "The classic legend! Eat the food and grow.",
"Trafikte makas at, rekor k\u0131r.": "Weave through traffic and set a new record.",
"Harfleri birle\u015ftir, kelime t\u00fcret.": "Combine letters and form words.",
"T\u00fcrk damas\u0131 kurallar\u0131yla rakibini alt et.": "Beat your opponent with Turkish draughts rules.",
"Zarlar\u0131n\u0131 at, piyonlar\u0131n\u0131 eve ula\u015ft\u0131r.": "Roll the dice and bring your pieces home.",
"Kim Milyoner Olmak \u0130ster tarz\u0131 bilgi yar\u0131\u015fmas\u0131!": "A \"Who Wants to Be a Millionaire?\"-style quiz game!",
"Harfleri tahmin et, adam\u0131 kurtar!": "Guess the letters and save the man!",
"Oyun bulunamad\u0131.": "No games found.",
"Y\u0131lba\u015f\u0131": "New Year's Day",
"8 Mart Kad\u0131nlar G\u00fcn\u00fc": "March 8 \u00b7 International Women's Day",
"18 Mart \u00c7anakkale (anma)": "March 18 \u00b7 \u00c7anakkale Victory (commemoration)",
"23 Nisan": "April 23 \u00b7 National Sovereignty and Children's Day",
"1 May\u0131s": "May 1 \u00b7 Labour Day",
"19 May\u0131s": "May 19 \u00b7 Youth and Sports Day",
"Anneler G\u00fcn\u00fc": "Mother's Day",
"Babalar G\u00fcn\u00fc": "Father's Day",
"15 Temmuz (anma)": "July 15 \u00b7 Democracy and National Unity Day (commemoration)",
"30 A\u011fustos Zafer Bayram\u0131": "August 30 \u00b7 Victory Day",
"29 Ekim Cumhuriyet Bayram\u0131": "October 29 \u00b7 Republic Day",
"10 Kas\u0131m (anma)": "November 10 \u00b7 Atat\u00fcrk Memorial Day (commemoration)",
"\u00d6\u011fretmenler G\u00fcn\u00fc": "Teachers' Day",
"Ramazan Ba\u015flang\u0131c\u0131": "Start of Ramadan",
"Ramazan Bayram\u0131 Arefesi": "Eve of Eid al-Fitr",
"Ramazan Bayram\u0131": "Eid al-Fitr",
"Kurban Bayram\u0131 Arefesi": "Eve of Eid al-Adha",
"Kurban Bayram\u0131": "Eid al-Adha",
"Mira\u00e7 Kandili": "Isra and Mi'raj Night",
"Berat Kandili": "Mid-Sha'ban Night (Barat)",
"Do\u011fru bildin \u2713": "You got it right \u2713",
"Cevapland\u0131": "Answered",
"Se\u00e7imin kaydedildi. Do\u011fru cevab\u0131 MuG\u00f6l Bilgin'de g\u00f6rebilirsin.": "Your choice was saved. You can see the correct answer on MuG\u00f6l Bilgin.",
"\ud83c\udf89 Do\u011fru bildin! Serin ba\u015flad\u0131, yar\u0131n da gel!": "\ud83c\udf89 Correct! Your streak has started \u2014 come back tomorrow!",
"Bu soru i\u00e7in \u015f\u0131klar y\u00fcklenemedi. Cevaplamak i\u00e7in MuG\u00f6l Bilgin'e g\u00f6z at.": "The options couldn't be loaded for this question. Check out MuG\u00f6l Bilgin to answer it.",
"MuG\u00f6l Bilgin'de daha fazla soru": "More questions on MuG\u00f6l Bilgin",
"Te\u015fekk\u00fcrler": "Thank you",
"Tebrik metni kopyaland\u0131": "Greeting copied",
"Favorilerden \u00e7\u0131kar\u0131ld\u0131": "Removed from favorites",
"Favorilerden \u00e7\u0131kar": "Remove from favorites",
"Favorilere ekle": "Add to favorites",
"Bu uygulama i\u00e7in hen\u00fcz a\u00e7\u0131klama eklenmemi\u015f.": "No description has been added for this app yet.",
"Kopyalanamad\u0131": "Couldn't copy",
"\ud83d\udd17 Ba\u011flant\u0131 kopyaland\u0131": "\ud83d\udd17 Link copied",
"\ud83d\udca1 \u2605 ile favori ekle \u00b7 ayr\u0131nt\u0131 i\u00e7in karta uzun bas": "\ud83d\udca1 Tap \u2605 to add a favorite \u00b7 long-press a card for details",
"Bu uygulama i\u00e7in hen\u00fcz a\u00e7\u0131klama eklenmemi\u015f": "No description has been added for this app yet",
"\u015eu an g\u00f6sterilecek reklam yok, biraz sonra tekrar dene.": "No ads to show right now, please try again later.",
"Reklam y\u00fcklenemedi. Reklam engelleyiciyi kapat\u0131p tekrar dene.": "The ad couldn't be loaded. Turn off your ad blocker and try again.",
"Reklam y\u00fckleniyor\u2026": "Loading ad\u2026",
"Te\u015fekk\u00fcrler, destek oldu\u011fun i\u00e7in sa\u011f ol! \ud83d\udc99": "Thanks for your support! \ud83d\udc99",
"Reklam atland\u0131. \u0130stersen tekrar izleyebilirsin.": "Ad skipped. You can watch it again if you like.",
"MuG\u00f6l PORTAL\u2019a ho\u015f geldin! \ud83d\udc99": "Welcome to MuG\u00f6l PORTAL! \ud83d\udc99",
"Portal \u00fccretsiz ve herkese a\u00e7\u0131k. Be\u011fendiysen": "The portal is free and open to everyone. If you like it, you can support us by checking out the",
"sekmesine g\u00f6z atarak bize katk\u0131da bulunabilirsin.": "tab.",
"\u015eimdi de\u011fil": "Not now",
"\u0130lk Ad\u0131m": "First Step",
"Portala ilk giri\u015fini yapt\u0131n.": "You logged in to the portal for the first time.",
"Al\u0131\u015f\u0131yoruz": "Getting Used to It",
"3 farkl\u0131 g\u00fcnde portal\u0131 kulland\u0131n.": "You used the portal on 3 different days.",
"Haftal\u0131k Dost": "Weekly Friend",
"7 farkl\u0131 g\u00fcnde portal\u0131 kulland\u0131n.": "You used the portal on 7 different days.",
"Sad\u0131k Kullan\u0131c\u0131": "Loyal User",
"14 farkl\u0131 g\u00fcnde portal\u0131 kulland\u0131n.": "You used the portal on 14 different days.",
"Portal Dostu": "Portal Friend",
"20 g\u00fcn kulland\u0131n. Te\u015fekk\u00fcr belgen haz\u0131r!": "You used it for 20 days. Your certificate is ready!",
"Ke\u015fif\u00e7i": "Explorer",
"5 farkl\u0131 uygulama a\u00e7t\u0131n.": "You opened 5 different apps.",
"B\u00fcy\u00fck Gezgin": "Grand Traveler",
"15 farkl\u0131 uygulama a\u00e7t\u0131n.": "You opened 15 different apps.",
"Bilgin": "Scholar",
"G\u00fcn\u00fcn sorusunda 3 g\u00fcnl\u00fck seri yapt\u0131n.": "You hit a 3-day streak on the question of the day.",
"Gece Ku\u015fu": "Night Owl",
"Gece 23:00'ten sonra portala girdin.": "You visited the portal after 11 PM.",
"Erken Ku\u015f": "Early Bird",
"Sabah 05:00\u201307:00 aras\u0131nda girdin.": "You visited between 5 and 7 AM.",
"Tema Ustas\u0131": "Theme Master",
"Karanl\u0131k modu denedin.": "You tried dark mode.",
"Hep Yan\u0131nda": "Always With You",
"\u0130nternetsizken de portal\u0131 a\u00e7t\u0131n.": "You opened the portal while offline.",
"Cebimde": "In My Pocket",
"Portal\u0131 ana ekrana ekledin.": "You added the portal to your home screen.",
"20 g\u00fcn\u00fc tamamlad\u0131n, tebrikler!": "You completed 20 days \u2014 congratulations!",
"Belgede g\u00f6r\u00fcnecek ad": "Name to appear on the certificate",
"Ad\u0131n Soyad\u0131n": "Your Full Name",
"Belgemi olu\u015ftur": "Create my certificate",
"Her farkl\u0131 g\u00fcn portal\u0131 a\u00e7t\u0131\u011f\u0131nda saya\u00e7 bir artar. Pe\u015f pe\u015fe olmas\u0131 gerekmez.": "The counter goes up by one each different day you open the portal. The days don't have to be consecutive.",
"Haz\u0131rlan\u0131yor\u2026": "Preparing\u2026",
"Te\u015fekk\u00fcr belgesi \u00f6nizleme": "Certificate preview",
"Yeniden olu\u015ftur": "Regenerate",
"MuG\u00f6l PORTAL Te\u015fekk\u00fcr Belgesi": "MuG\u00f6l PORTAL Certificate of Appreciation",
"TE\u015eEKK\u00dcR BELGES\u0130": "CERTIFICATE OF APPRECIATION",
"Bu belge": "This certificate is presented to",
"i\u00e7tenlikle te\u015fekk\u00fcr eder, g\u00fczel dileklerimizi sunar\u0131z.": "with our sincere thanks and best wishes.",
"TAR\u0130H": "DATE",
"KURUCU & GEL\u0130\u015eT\u0130R\u0130C\u0130": "FOUNDER & DEVELOPER",
"G\u00dcN": "DAYS",
"\ud83d\udce1 \u0130nternet yok. Bu uygulama \u00e7evrimd\u0131\u015f\u0131 a\u00e7\u0131lamaz.": "\ud83d\udce1 No internet. This app can't be opened offline.",
"Son kullan\u0131lanlar temizlendi": "Recently used cleared",
"\ud83d\udce1 \u00c7evrimd\u0131\u015f\u0131s\u0131n \u00b7 kay\u0131tl\u0131 sayfalar a\u00e7\u0131k": "\ud83d\udce1 You're offline \u00b7 saved pages are available",
"\u2705 Tekrar \u00e7evrimi\u00e7isin": "\u2705 You're back online",
"\ud83d\uddd1\ufe0f Ge\u00e7mi\u015f temizlendi": "\ud83d\uddd1\ufe0f History cleared",
"Pop\u00fcler": "Popular",
"\u2605 \u00d6ne \u00c7\u0131kan": "\u2605 Featured",
"A\u00e7\u0131k Temaya Ge\u00e7": "Switch to Light Theme",
"Koyu Temaya Ge\u00e7": "Switch to Dark Theme",
"\u2600\ufe0f A\u00e7\u0131k tema": "\u2600\ufe0f Light theme",
"\ud83c\udf19 Koyu tema": "\ud83c\udf19 Dark theme",
"\ud83d\udd17 Ba\u011flant\u0131 kopyaland\u0131!": "\ud83d\udd17 Link copied!",
"\u2630 Liste g\u00f6r\u00fcn\u00fcm\u00fc": "\u2630 List view",
"\u229e Grid g\u00f6r\u00fcn\u00fcm\u00fc": "\u229e Grid view",
"K\u00fc\u00e7\u00fclt": "Minimize",
"Tam Ekrandan \u00c7\u0131k": "Exit Fullscreen",
"G\u00fcncelleme Yapmak \u0130stedi\u011finize Emin Misiniz?": "Are You Sure You Want to Update?",
"Bu i\u015flem s\u0131ras\u0131nda a\u015fa\u011f\u0131daki veriler temizlenecektir:": "The following data will be cleared during this process:",
"\u26a0\ufe0f Giri\u015f oturumu (yeniden giri\u015f gerekir)": "\u26a0\ufe0f Login session (you'll need to sign in again)",
"\u26a0\ufe0f Uygulama \u00f6nbelle\u011fi ve Service Worker": "\u26a0\ufe0f App cache and Service Worker",
"\u26a0\ufe0f \u00c7erezler ve ge\u00e7ici site verileri": "\u26a0\ufe0f Cookies and temporary site data",
"\u2705 Tema ve g\u00f6r\u00fcn\u00fcm ayarlar\u0131 korunur": "\u2705 Theme and layout settings are preserved",
"\u2715 Vazge\u00e7": "\u2715 Cancel",
"G\u00fcncelleniyor...": "Updating...",
"\u00d6nbellek temizleniyor": "Clearing cache",
"Service Worker kald\u0131r\u0131l\u0131yor": "Removing Service Worker",
"Yeni versiyon y\u00fckleniyor": "Loading new version",
"\u2705 G\u00fcncelleme tamamland\u0131!": "\u2705 Update complete!",
"Kopyaland\u0131!": "Copied!",
"\u00c7ok k\u00f6t\u00fc \ud83d\ude1e": "Terrible \ud83d\ude1e",
"\u0130dare eder \ud83d\ude10": "It's okay \ud83d\ude10",
"Fena de\u011fil \ud83d\ude42": "Not bad \ud83d\ude42",
"G\u00fczel! \ud83d\ude0a": "Nice! \ud83d\ude0a",
"M\u00fckemmel! \ud83e\udd29": "Excellent! \ud83e\udd29",
"\u2b50 Te\u015fekk\u00fcrler! Play Store a\u00e7\u0131l\u0131yor...": "\u2b50 Thank you! Opening Play Store...",
"\u2705 Uygulama zaten cihaz\u0131na y\u00fckl\u00fc! Ana ekrandan a\u00e7abilirsin.": "\u2705 The app is already installed on your device! You can open it from your home screen.",
"Zaten Y\u00fckl\u00fc": "Already Installed",
"\ud83c\udf89 Bu uygulama cihaz\u0131na y\u00fcklenebilir! Butona t\u0131kla.": "\ud83c\udf89 This app can be installed on your device! Tap the button.",
"\u2705 Uygulama ba\u015far\u0131yla y\u00fcklendi! Ana ekrandan a\u00e7abilirsin.": "\u2705 App installed successfully! You can open it from your home screen.",
"Y\u00fcklendi!": "Installed!",
"\u2705 Uygulama y\u00fcklendi!": "\u2705 App installed!",
"\u2705 Harika! Uygulama y\u00fckleniyor...": "\u2705 Great! Installing the app...",
"\u2139\ufe0f Y\u00fckleme iptal edildi. \u0130stedi\u011fin zaman tekrar deneyebilirsin.": "\u2139\ufe0f Installation cancelled. You can try again any time.",
"\u26a0\ufe0f Taray\u0131c\u0131n otomatik kurulumu desteklemiyor. A\u015fa\u011f\u0131daki ad\u0131mlar\u0131 takip et.": "\u26a0\ufe0f Your browser doesn't support automatic installation. Follow the steps below.",
"\u26a0\ufe0f Taray\u0131c\u0131n otomatik kurulumu desteklemiyor. A\u015fa\u011f\u0131daki manuel ad\u0131mlar\u0131 takip edebilirsin.": "\u26a0\ufe0f Your browser doesn't support automatic installation. You can follow the manual steps below.",
"\ud83d\udca1 Alt men\u00fcy\u00fc yukar\u0131 kayd\u0131rarak t\u00fcm uygulamalara ula\u015f!": "\ud83d\udca1 Swipe the bottom menu up to reach all apps!",
"\ud83e\uddea Test sekmesi zaten a\u00e7\u0131k": "\ud83e\uddea Test tab is already open",
"\ud83e\uddea Test sekmesi a\u00e7\u0131ld\u0131": "\ud83e\uddea Test tab opened",
"Az \u00f6nce": "Just now",
"2 g\u00fcn \u00f6nce": "2 days ago",
"3 g\u00fcn \u00f6nce": "3 days ago",
"Hen\u00fcz bildirim yok.": "No notifications yet.",
"Yak\u0131nla\u015ft\u0131rmak i\u00e7in dokunun \u00b7 \u00e7imdikleyin": "Tap or pinch to zoom",
"\u2713 Ba\u015far\u0131": "\u2713 Success",
"\u26a0 Uyar\u0131": "\u26a0 Warning",
"\u2715 Hata": "\u2715 Error",
"\u2139 Bildirim": "\u2139 Notification",
"\u2197 \u0130ncele": "\u2197 View",
"\ud83d\udd0d B\u00fcy\u00fct": "\ud83d\udd0d Zoom",
"MuG\u00f6l PORTAL v9.0.0 Yay\u0131nda!": "MuG\u00f6l PORTAL v9.0.0 Is Live!",
"Yeni tasar\u0131m, g\u00fcncelleme animasyonu ve geli\u015fmi\u015f bildirim sistemi eklendi.": "A new design, update animation and an improved notification system have been added.",
"H\u0131zl\u0131 Arama": "Quick Search",
"Ctrl+K k\u0131sayoluyla t\u00fcm uygulamalar\u0131 an\u0131nda arayabilirsiniz.": "Use the Ctrl+K shortcut to instantly search all apps.",
"G\u00fcncelleme Butonu": "Update Button",
"Ayarlar'daki \"G\u00fcncelleme Yap\" butonu ile \u00f6nbelle\u011fi temizleyip en son s\u00fcr\u00fcm\u00fc alabilirsiniz.": "Use the \"Update\" button in Settings to clear the cache and get the latest version.",
"Pazar": "Sunday",
"Pazartesi": "Monday",
"Sal\u0131": "Tuesday",
"\u00c7ar\u015famba": "Wednesday",
"Per\u015fembe": "Thursday",
"Cuma": "Friday",
"Cumartesi": "Saturday",
"Ocak": "January",
"\u015eubat": "February",
"Mart": "March",
"Nisan": "April",
"May\u0131s": "May",
"Haziran": "June",
"Temmuz": "July",
"A\u011fustos": "August",
"Eyl\u00fcl": "September",
"Ekim": "October",
"Kas\u0131m": "November",
"Aral\u0131k": "December",
"Gizlilik politikas\u0131yla ilgili sorular\u0131n\u0131z i\u00e7in:": "For any questions about the privacy policy:",
"Yeni": "New",
"Tamam": "OK",
"Bildirim": "Notification",
"Favorilerim": "My Favorites",
"Uygulamalarda ara": "Search apps",
"Bu sayfada ara\u2026": "Search this page\u2026",
"\u2713 Onayla": "\u2713 Confirm",
"İçeriğe geç": "Skip to content",
"Çerez bildirimi": "Cookie notice",
"Bu site, tercihlerinizi hatırlamak için tarayıcı depolamasını, reklamlar için ise Google çerezlerini kullanır.": "This site uses browser storage to remember your preferences and Google cookies for ads.",
"Anladım": "Got it",
"📺 Kumanda: ok tuşlarıyla gez, OK ile aç, Geri ile kapat.": "📺 Remote: move with the arrow keys, OK to open, Back to close."
};

    /* ═════════════ İNGİLİZCE İÇERİK (günün sözü / hadisi / sorusu) ═════════════ */
    var DATA = {
        quotes: [
            { authorName: 'Sabahattin Ali', text: 'If life has only one meaning in this world, it is to love.', book: 'Madonna in a Fur Coat' },
            { authorName: 'Fyodor Dostoevsky', text: 'Each of us is guilty before everyone, for everyone and for everything.', book: 'The Brothers Karamazov' },
            { authorName: 'Oğuz Atay', text: 'Words, colonel, cannot carry some meanings.', book: 'Dangerous Games' },
            { authorName: 'Nâzım Hikmet', text: 'Living is no laughing matter: you must live with great seriousness.', book: 'On Living' },
            { authorName: 'Cemal Süreya', text: 'Life is short, the birds are flying.', book: 'Words of Love' },
            { authorName: 'Oscar Wilde', text: 'Life imitates art far more than art imitates life.', book: 'The Decay of Lying' },
            { authorName: 'Leo Tolstoy', text: 'All happy families are alike; each unhappy family is unhappy in its own way.', book: 'Anna Karenina' },
            { authorName: 'Victor Hugo', text: 'The supreme happiness of life is the conviction that we are loved.', book: 'Les Misérables' },
            { authorName: 'Jane Austen', text: 'There is no charm equal to tenderness of heart.', book: 'Emma' },
            { authorName: 'Charlotte Brontë', text: 'I am no bird; and no net ensnares me: I am a free human being with an independent will.', book: 'Jane Eyre' },
            { authorName: 'William Shakespeare', text: 'All the world\u2019s a stage, and all the men and women merely players.', book: 'As You Like It' },
            { authorName: 'Charles Dickens', text: 'No one is useless in this world who lightens the burden of it for anyone else.', book: 'Our Mutual Friend' }
        ],
        hadith: [
            { text: 'The best among you are those who learn the Qur\u2019an and teach it.', source: 'Bukhari' },
            { text: 'Allah does not look at your appearance or your wealth, but He looks at your hearts and your deeds.', source: 'Muslim' },
            { text: 'Prayer is the pillar of religion; whoever abandons it has demolished the religion.', source: 'Tirmidhi' },
            { text: 'Actions are judged by their intentions.', source: 'Bukhari & Muslim' },
            { text: 'None of you truly believes until he loves for his brother what he loves for himself.', source: 'Bukhari' },
            { text: 'The strong person is not the one who overcomes people by strength, but the one who controls himself in anger.', source: 'Bukhari' },
            { text: 'A good word is charity.', source: 'Bukhari & Muslim' }
        ],
        questions: [
            { text: 'Which is the largest ocean on Earth?', cat: 'General Knowledge', opts: ['Atlantic Ocean', 'Indian Ocean', 'Pacific Ocean', 'Arctic Ocean'], ans: 2 },
            { text: 'In which year did the Berlin Wall fall?', cat: 'History', opts: ['1985', '1987', '1989', '1991'], ans: 2 },
            { text: 'Approximately how fast does light travel in a vacuum (km/s)?', cat: 'Physics', opts: ['150,000', '300,000', '30,000', '3,000,000'], ans: 1 },
            { text: 'What is the capital city of Australia?', cat: 'Geography', opts: ['Sydney', 'Melbourne', 'Canberra', 'Perth'], ans: 2 },
            { text: 'What is the chemical symbol for gold?', cat: 'Chemistry', opts: ['Ag', 'Au', 'Gd', 'Fe'], ans: 1 },
            { text: 'Which planet is known as the Red Planet?', cat: 'Astronomy', opts: ['Venus', 'Mars', 'Jupiter', 'Mercury'], ans: 1 },
            { text: 'Who painted the Mona Lisa?', cat: 'Art', opts: ['Michelangelo', 'Raphael', 'Leonardo da Vinci', 'Donatello'], ans: 2 },
            { text: 'How many continents are there on Earth?', cat: 'Geography', opts: ['5', '6', '7', '8'], ans: 2 },
            { text: 'Which is the largest hot desert in the world?', cat: 'Geography', opts: ['Gobi', 'Sahara', 'Kalahari', 'Arabian'], ans: 1 },
            { text: 'What is the hardest naturally occurring substance?', cat: 'Science', opts: ['Quartz', 'Topaz', 'Diamond', 'Corundum'], ans: 2 },
            { text: 'Who wrote \u201CRomeo and Juliet\u201D?', cat: 'Literature', opts: ['Charles Dickens', 'William Shakespeare', 'Jane Austen', 'Mark Twain'], ans: 1 },
            { text: 'What is the chemical formula of water?', cat: 'Chemistry', opts: ['CO\u2082', 'H\u2082O', 'O\u2082', 'NaCl'], ans: 1 },
            { text: 'How many bones does an adult human body have?', cat: 'Biology', opts: ['186', '206', '226', '256'], ans: 1 },
            { text: 'What is the smallest prime number?', cat: 'Mathematics', opts: ['0', '1', '2', '3'], ans: 2 }
        ]
    };

    /* ═════════════ <head> metinleri (SEO / paylaşım) ═════════════ */
    var HEAD = {
        en: {
            title: 'MuGöl PORTAL | Your Digital World in One Portal',
            desc: 'MuGöl PORTAL – Calendar, weather, economy, education, health, earthquake tracking, notebook and more. All your digital apps on a single platform.',
            ogDesc: 'Calendar, weather, economy, education, health and more. Access all your digital tools in one place with MuGöl PORTAL.',
            twDesc: 'Calendar, weather, economy, education, health and more. Access all your digital tools in one place.',
            locale: 'en_US'
        },
        tr: {
            title: 'MuGöl PORTAL | Dijital Dünyan Tek Bir Portalda',
            desc: 'MuGöl PORTAL – Takvim, hava durumu, ekonomi, eğitim, sağlık, deprem takibi, not defteri ve daha fazlası. Tüm dijital uygulamalarınız tek platformda.',
            ogDesc: 'Takvim, hava durumu, ekonomi, eğitim, sağlık ve daha fazlası. MuGöl PORTAL ile tüm dijital araçlarınıza tek yerden ulaşın.',
            twDesc: 'Takvim, hava durumu, ekonomi, eğitim, sağlık ve daha fazlası. Tüm dijital araçlarınıza tek yerden ulaşın.',
            locale: 'tr_TR'
        }
    };

    /* ═════════════ Durum ═════════════ */
    var lang = DEFAULT_LANG;
    try {
        var saved = localStorage.getItem(LS_KEY);
        if (SUPPORTED.indexOf(saved) >= 0) lang = saved;
        else {
            /* İlk ziyaret: tarayıcının dil tercihine göre seç (ör. de-AT → de) */
            var prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
            for (var pi = 0; pi < prefs.length; pi++) {
                var code = String(prefs[pi] || '').toLowerCase().split('-')[0];
                if (SUPPORTED.indexOf(code) >= 0) { lang = code; break; }
            }
        }
    } catch (e) {}
    document.documentElement.setAttribute('lang', lang);

    function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }

    /* Sonradan eklenen metinler */
    Object.assign(DICT, {
        'Arka plan ve renk takımını seçin.': 'Choose the background and color set.',
        'Okyanus': 'Ocean', 'Orman': 'Forest', 'Gün Batımı': 'Sunset', 'Gül': 'Rose', 'Lavanta': 'Lavender',
        'Nane': 'Mint', 'Kahve': 'Coffee', 'Limon': 'Lemon', 'Gece': 'Night', 'Grafit': 'Graphite',
        'Mesajı Kopyala': 'Copy Message'
    });

    var NORM = Object.create(null);
    Object.keys(DICT).forEach(function (k) { NORM[norm(k)] = DICT[k]; });

    /* Ay ve gün adları tarayıcıdan (Intl) alınır */
    var TR_DAYS = 'Pazar Pazartesi Salı Çarşamba Perşembe Cuma Cumartesi'.split(' ');
    var TR_MONTHS = 'Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık'.split(' ');
    try {
        Object.keys(EXTRA).forEach(function (l) {
            var d = new Intl.DateTimeFormat(LOC[l], { weekday: 'long', timeZone: 'UTC' });
            var m = new Intl.DateTimeFormat(LOC[l], { month: 'long', timeZone: 'UTC' });
            TR_DAYS.forEach(function (n, i) { EXTRA[l][n] = EXTRA[l][n] || d.format(new Date(Date.UTC(2023, 0, 1 + i))); });
            TR_MONTHS.forEach(function (n, i) { EXTRA[l][n] = EXTRA[l][n] || m.format(new Date(Date.UTC(2023, i, 1))); });
        });
    } catch (e) {}

    /* ═════════════ Kurallı çeviriler (sayı / tarih içerenler) ═════════════ */
    var DAYS_RE = 'Pazar|Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi';
    var MONTHS_RE = 'Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık';
    var GREET = { 'Günaydın': 'Good morning', 'İyi günler': 'Good afternoon', 'İyi akşamlar': 'Good evening', 'İyi geceler': 'Good night' };
    function pl(n, one, many) { return n + ' ' + (Number(n) === 1 ? one : many); }
    function tx(s) { var t = enT(s); return t == null ? s : t; }

    var RULES = [
        [/^🏅 Yeni rozet: (.+)$/, function (m) { return '🏅 New badge: ' + tx(m[1]); }],
        [/^(.+) sekmesine git$/, function (m) { return 'Go to the ' + tx(m[1]) + ' tab'; }],
        [/^(\d+) Uygulama$/, function (m) { return pl(m[1], 'App', 'Apps'); }],
        [/^(.+) Kategorisi - (\d+) Uygulama$/, function (m) { return tx(m[1]) + ' Category - ' + pl(m[2], 'App', 'Apps'); }],
        [/^Sürüm (.+)$/, function (m) { return 'Version ' + m[1]; }],
        [/^Uygulama Sürümü (.+)$/, function (m) { return 'App Version ' + m[1]; }],
        [/^Son güncelleme: (\S+) (\d{4}) · (.+)$/, function (m) { return 'Last updated: ' + tx(m[1]) + ' ' + m[2] + ' · ' + m[3]; }],
        [/^(\d+) gün$/, function (m) { return pl(m[1], 'day', 'days'); }],
        [/^(\d+) \/ (\d+) gün$/, function (m) { return m[1] + ' / ' + m[2] + ' days'; }],
        [/^🔥 (\d+) gün$/, function (m) { return '🔥 ' + pl(m[1], 'day', 'days'); }],
        [/^🏆 Rekor (\d+)$/, function (m) { return '🏆 Best ' + m[1]; }],
        [/^(\d+) gün kullan, belgeni kazan$/, function (m) { return 'Use it for ' + m[1] + ' days to earn your certificate'; }],
        [/^(\d+) gün önce$/, function (m) { return pl(m[1], 'day ago', 'days ago'); }],
        [/^(\d+) saat önce$/, function (m) { return pl(m[1], 'hour ago', 'hours ago'); }],
        [/^(\d+) dk önce$/, function (m) { return m[1] + ' min ago'; }],
        [/^Tümü \((\d+)\)$/, function (m) { return 'All (' + m[1] + ')'; }],
        [/^(\d+) sonuç$/, function (m) { return pl(m[1], 'result', 'results'); }],
        [/^Adım (\d+)$/, function (m) { return 'Step ' + m[1]; }],
        [new RegExp('^(' + DAYS_RE + '), (\\d+) (' + MONTHS_RE + ')$'), function (m) { return tx(m[1]) + ', ' + tx(m[3]) + ' ' + m[2]; }],
        [/^(Günaydın|İyi günler|İyi akşamlar|İyi geceler) (.+)$/, function (m) { return GREET[m[1]] + ' ' + m[2]; }],
        [/^(.*?)( · )?(Cevaplamak için dokun|Doğru bildin ✓|Cevaplandı)$/, function (m) { return (m[1] || '') + (m[2] || '') + tx(m[3]); }],
        [/^🎉 Doğru bildin! (\d+) günlük serin devam ediyor\.$/, function (m) { return '🎉 Correct! Your ' + m[1] + '-day streak continues.'; }],
        [/^Olmadı\. Doğru cevap: (.+)\. Yarın yeni soruyla serini yeniden başlat\.$/, function (m) { return 'Not quite. The correct answer: ' + m[1] + '. Start your streak again tomorrow with a new question.'; }],
        [/^(.+) uygulamasını aç$/, function (m) { return 'Open ' + tx(m[1]) + ' app'; }],
        [/^(.+) — büyütmek için dokun$/, function (m) { return tx(m[1]) + ' — tap to enlarge'; }],
        [/^MuGöl PORTAL[’'](?:ı|a) (\d+) gün boyunca kullanarak gösterdiği ilgi ve destek için$/, function (m) { return 'for the interest and support shown by using MuGöl PORTAL for ' + m[1] + ' days,'; }],
        [/^MuGöl PORTAL[’']ı (\d+) gün boyunca kullandı$/, function (m) { return 'Used MuGöl PORTAL for ' + m[1] + ' days'; }]
    ];

    /* Bir metni çevir (bulunamazsa null). Girdi boşluklarla gelebilir. */
    function enT(s) {
        if (s == null) return null;
        var k = norm(s);
        if (!k) return null;
        var v = NORM[k];
        if (v !== undefined) return v;
        for (var i = 0; i < RULES.length; i++) {
            var m = RULES[i][0].exec(k);
            if (m) return RULES[i][1](m);
        }
        return null;
    }

    /* ═════════════ DE / FR / ES / RU: sayı ve isim içeren metinler ═════════════
       {1},{2} = yakalanan parçalar (sayı değilse çevrilir). "a|b|c" = tekil|az|çok */
    var LPAT = [
        ['badge', /^🏅 Yeni rozet: (.+)$/], ['goTab', /^(.+) sekmesine git$/],
        ['apps', /^(\d+) [Uu]ygulama$/], ['catApps', /^(.+) Kategorisi - (\d+) Uygulama$/],
        ['ver', /^Sürüm (.+)$/], ['appVer', /^Uygulama Sürümü (.+)$/],
        ['days', /^(\d+) gün$/], ['daysOf', /^(\d+) \/ (\d+) gün$/], ['streak', /^🔥 (\d+) gün$/],
        ['best', /^🏆 Rekor (\d+)$/], ['useDays', /^(\d+) gün kullan, belgeni kazan$/],
        ['dAgo', /^(\d+) gün önce$/], ['hAgo', /^(\d+) saat önce$/], ['mAgo', /^(\d+) dk önce$/],
        ['all', /^Tümü \((\d+)\)$/], ['res', /^(\d+) sonuç$/], ['step', /^Adım (\d+)$/],
        ['openApp', /^(.+) uygulamasını aç$/], ['enlarge', /^(.+) — büyütmek için dokun$/],
        ['upd', /^Son güncelleme: (\S+) (\d{4}) · (.+)$/],
        ['ans', /^(.*?)( · )?(Cevaplamak için dokun|Doğru bildin ✓|Cevaplandı)$/]
    ];
    var LT = {
        de: { badge: '🏅 Neues Abzeichen: {1}', goTab: 'Zu „{1}“ wechseln', apps: '{1} App|{1} Apps', catApps: 'Kategorie {1} - {2} App|Kategorie {1} - {2} Apps',
              ver: 'Version {1}', appVer: 'App-Version {1}', days: '{1} Tag|{1} Tage', daysOf: '{1} / {2} Tagen', streak: '🔥 {1} Tag|🔥 {1} Tage',
              best: '🏆 Rekord {1}', useDays: 'Nutze es {1} Tage und erhalte deine Urkunde', dAgo: 'vor {1} Tag|vor {1} Tagen', hAgo: 'vor {1} Std.',
              mAgo: 'vor {1} Min.', all: 'Alle ({1})', res: '{1} Ergebnis|{1} Ergebnisse', step: 'Schritt {1}', openApp: '{1} öffnen', enlarge: '{1} — zum Vergrößern tippen', upd: 'Zuletzt aktualisiert: {1} {2} · {3}', ans: '{1}{2}{3}',
              greet: { 'Günaydın': 'Guten Morgen', 'İyi günler': 'Guten Tag', 'İyi akşamlar': 'Guten Abend', 'İyi geceler': 'Gute Nacht' } },
        fr: { badge: '🏅 Nouveau badge : {1}', goTab: 'Aller à l’onglet {1}', apps: '{1} appli|{1} applis', catApps: 'Catégorie {1} - {2} appli|Catégorie {1} - {2} applis',
              ver: 'Version {1}', appVer: 'Version de l’appli {1}', days: '{1} jour|{1} jours', daysOf: '{1} / {2} jours', streak: '🔥 {1} jour|🔥 {1} jours',
              best: '🏆 Record {1}', useDays: 'Utilisez-le {1} jours pour obtenir votre certificat', dAgo: 'Il y a {1} jour|Il y a {1} jours', hAgo: 'Il y a {1} h',
              mAgo: 'Il y a {1} min', all: 'Tout ({1})', res: '{1} résultat|{1} résultats', step: 'Étape {1}', openApp: 'Ouvrir {1}', enlarge: '{1} — touchez pour agrandir', upd: 'Dernière mise à jour : {1} {2} · {3}', ans: '{1}{2}{3}',
              greet: { 'Günaydın': 'Bonjour', 'İyi günler': 'Bonjour', 'İyi akşamlar': 'Bonsoir', 'İyi geceler': 'Bonne nuit' } },
        es: { badge: '🏅 Nueva insignia: {1}', goTab: 'Ir a la pestaña {1}', apps: '{1} app|{1} apps', catApps: 'Categoría {1} - {2} app|Categoría {1} - {2} apps',
              ver: 'Versión {1}', appVer: 'Versión de la app {1}', days: '{1} día|{1} días', daysOf: '{1} / {2} días', streak: '🔥 {1} día|🔥 {1} días',
              best: '🏆 Récord {1}', useDays: 'Úsalo {1} días y consigue tu certificado', dAgo: 'Hace {1} día|Hace {1} días', hAgo: 'Hace {1} h',
              mAgo: 'Hace {1} min', all: 'Todo ({1})', res: '{1} resultado|{1} resultados', step: 'Paso {1}', openApp: 'Abrir {1}', enlarge: '{1} — toca para ampliar', upd: 'Última actualización: {1} {2} · {3}', ans: '{1}{2}{3}',
              greet: { 'Günaydın': 'Buenos días', 'İyi günler': 'Buenas tardes', 'İyi akşamlar': 'Buenas noches', 'İyi geceler': 'Buenas noches' } },
        ru: { badge: '🏅 Новый значок: {1}', goTab: 'Перейти во вкладку «{1}»', apps: '{1} приложение|{1} приложения|{1} приложений',
              catApps: 'Категория {1} - {2} приложение|Категория {1} - {2} приложения|Категория {1} - {2} приложений',
              ver: 'Версия {1}', appVer: 'Версия приложения {1}', days: '{1} день|{1} дня|{1} дней', daysOf: '{1} / {2} дн.', streak: '🔥 {1} день|🔥 {1} дня|🔥 {1} дней',
              best: '🏆 Рекорд {1}', useDays: 'Пользуйтесь {1} дн. и получите грамоту', dAgo: '{1} день назад|{1} дня назад|{1} дней назад',
              hAgo: '{1} ч назад', mAgo: '{1} мин назад', all: 'Все ({1})', res: '{1} результат|{1} результата|{1} результатов', step: 'Шаг {1}',
              openApp: 'Открыть {1}', enlarge: '{1} — нажмите, чтобы увеличить', upd: 'Последнее обновление: {1} {2} · {3}', ans: '{1}{2}{3}',
              greet: { 'Günaydın': 'Доброе утро', 'İyi günler': 'Добрый день', 'İyi akşamlar': 'Добрый вечер', 'İyi geceler': 'Доброй ночи' } }
    };
    function plIdx(n) {
        try {
            var c = new Intl.PluralRules(LOC[lang]).select(n);
            return c === 'one' ? 0 : c === 'few' ? 1 : 2;
        } catch (e) { return n === 1 ? 0 : 2; }
    }
    function locT(k) {
        var L = LT[lang];
        if (!L) return null;
        var g = /^(Günaydın|İyi günler|İyi akşamlar|İyi geceler) (.+)$/.exec(k);
        if (g) return L.greet[g[1]] + ' ' + g[2];
        var dm = new RegExp('^(' + DAYS_RE + '), (\\d+) (' + MONTHS_RE + ')$').exec(k);
        if (dm) {
            try {
                var dd = new Intl.DateTimeFormat(LOC[lang], { day: 'numeric', month: 'long' })
                    .format(new Date(2023, TR_MONTHS.indexOf(dm[3]), +dm[2]));
                var wd = T(dm[1]) || dm[1];
                var out = wd + (lang === 'fr' ? ' ' : ', ') + dd;
                return out.charAt(0).toUpperCase() + out.slice(1);
            } catch (e) {}
        }
        for (var i = 0; i < LPAT.length; i++) {
            var m = LPAT[i][1].exec(k);
            if (!m) continue;
            var forms = L[LPAT[i][0]].split('|'), num = null;
            for (var j = 1; j < m.length; j++) if (/^\d+$/.test(m[j])) { num = Number(m[j]); break; }
            var f = forms.length === 1 || num === null ? forms[0] : forms[Math.min(plIdx(num), forms.length - 1)];
            return f.replace(/\{(\d)\}/g, function (_, d) {
                var v = m[+d];
                if (v == null) return '';
                if (/^[\d.]+$/.test(v) || !/\S/.test(v) || v.trim() === '·') return v;
                var t = T(v);
                return t == null ? v : t;
            });
        }
        return null;
    }

    /* Seçili dile göre: kendi dil sözlüğü → kurallar → İngilizce */
    /* Ters sözlük: başka bir dilde kalmış metin (ör. önceki dilde kopyalanan
       başlık "Home") → Türkçe anahtar. Böylece dil değişince o metin de değişir. */
    var REV = null;
    function rev(k) {
        if (!REV) {
            REV = Object.create(null);
            Object.keys(NORM).forEach(function (tk) { var v = norm(NORM[tk]); if (!(v in NORM)) REV[v] = REV[v] || tk; });
            Object.keys(EXTRA).forEach(function (l) {
                Object.keys(EXTRA[l]).forEach(function (tk) { var v = norm(EXTRA[l][tk] || ''); if (v && !(v in NORM)) REV[v] = REV[v] || tk; });
            });
        }
        if (k in NORM) return null;
        if (REV[k]) return REV[k];
        if (!/^MuGöl\b/i.test(k) && REV['MuGöl ' + k]) return REV['MuGöl ' + k].replace(/^MuGöl\s*/, '');
        return null;
    }
    function lookup(k) {
        var own = EXTRA[lang];
        if (own && own[k]) return own[k];
        var r = locT(k);
        return r != null ? r : enT(k);
    }
    /* Seçili dile göre: kendi sözlüğü → kurallar → İngilizce → ters sözlük → kısa uygulama adı */
    function T(s) {
        if (s == null) return null;
        var k = norm(s);
        if (!k) return null;
        var r = lookup(k);
        if (r == null) { var tk = rev(k); if (tk) r = lookup(norm(tk)); }
        if (r == null && !/^MuGöl\b/i.test(k)) {
            var p = lookup('MuGöl ' + k);
            if (p != null) r = p.replace(/^MuGöl\s*/, '');
        }
        return r;
    }
    /* DOM için: Türkçe seçiliyse yalnızca başka dilde kalmış metni Türkçeye döndürür */
    function X(s) {
        if (lang !== 'tr') return T(s);
        return rev(norm(s));
    }

    /* Tarayıcının kendi çevirisi (⋮ → Çevir) açıksa metinlere karışma:
       yoksa tarayıcının Türkçeye çevirdiği yazıyı tekrar İngilizceye döndürürüz */
    function browserTranslated(el) {
        return /\btranslated-(ltr|rtl)\b/.test(document.documentElement.className || '') ||
            !!(el && (el.nodeName === 'FONT' || (el.hasAttribute && el.hasAttribute('_msttexthash'))));
    }

    /* Dil listesi (eski EN/TR düğmelerinin yerine) */
    function buildPickers() {
        /* Dil seçici arayüzü kaldırıldı: dil tarayıcıdan otomatik seçilir */
        if (!document.querySelector('.mg-lang-seg') && !document.querySelector('.lang-btn')) {
            if (!document.getElementById('mgLangStyle')) {
                var st0 = document.createElement('style'); st0.id = 'mgLangStyle';
                st0.textContent = 'html:not([lang="tr"]) .mg-sq-site{display:none!important}';
                document.head.appendChild(st0);
            }
            return;
        }
        var seg = document.querySelector('.mg-lang-seg');
        var old = document.querySelector('.lang-btn');
        [[seg, false], [old && old.parentNode, true]].forEach(function (p) {
            var box = p[0];
            if (!box || box.querySelector('select')) return;
            box.textContent = '';
            box.setAttribute('data-no-i18n', '');
            box.setAttribute('translate', 'no');
            var sel = document.createElement('select');
            sel.className = 'mg-lang-select';
            sel.setAttribute('aria-label', 'Language / Dil');
            SUPPORTED.forEach(function (l) { sel.add(new Option(p[1] ? NAMES[l] : l.toUpperCase(), l)); });
            sel.value = lang;
            sel.onchange = function () { setLang(sel.value); };
            box.appendChild(sel);
        });
        if (!document.getElementById('mgLangStyle')) {
            var st = document.createElement('style');
            st.id = 'mgLangStyle';
            st.textContent = '.mg-lang-select{font:inherit;font-weight:800;font-size:.8rem;min-height:32px;padding:4px 10px;border:0;border-radius:999px;background:var(--bg-card);color:var(--text-main);cursor:pointer}.mg-lang-select:focus-visible{outline:2px solid var(--primary-color)}html:not([lang="tr"]) .mg-sq-site{display:none!important}';
            document.head.appendChild(st);
        }
    }

    /* Dışarıya açık yardımcı: dil EN ise çevirir, boşlukları korur */
    function MG_T(s) {
        if (lang === 'tr' || typeof s !== 'string') return s;
        var t = T(s);
        if (t == null) return s;
        var lead = s.match(/^\s*/)[0], trail = s.match(/\s*$/)[0];
        return lead + t + trail;
    }

    /* ═════════════ DOM çevirisi ═════════════ */
    var ATTRS = ['title', 'aria-label', 'placeholder', 'alt', 'data-title', 'data-label'];
    var ATTR_SEL = '[title],[aria-label],[placeholder],[alt],[data-title],[data-label]';
    var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1, CODE: 1, PRE: 1 };

    var textRec = new WeakMap();      /* node → {o, t} */
    var textSet = new Set();
    var attrRec = new WeakMap();      /* element → { attr: {o, t} } */
    var attrSet = new Set();
    var parsing = true;               /* sayfa hâlâ ayrıştırılıyor (flush çağrılana dek) */

    function skipNode(n) {
        var p = n.parentNode;
        if (!p || SKIP[p.nodeName] || browserTranslated(p)) return true;
        if (p.nodeType === 1 && p.closest && p.closest('[data-no-i18n]')) return true;
        return false;
    }

    function doText(n) {
        if (n.nodeType !== 3) return;
        var v = n.nodeValue, rec = textRec.get(n);
        if (rec && v === rec.t) return;                       /* kendi yazdığımız değer */
        if (!v || !/\S/.test(v)) return;
        if (skipNode(n)) return;
        /* Ayrıştırma sürerken, ebeveynin son çocuğu henüz eksik olabilir → bekle */
        if (parsing && n === n.parentNode.lastChild) return;
        var t = X(v);
        if (t == null) { if (rec) textRec.delete(n); return; }
        var lead = v.match(/^\s*/)[0], trail = v.match(/\s*$/)[0];
        var out = lead + t + trail;
        textRec.set(n, { o: v, t: out });
        textSet.add(n);
        n.nodeValue = out;
    }

    function doAttr(el, name) {
        if (!el || el.nodeType !== 1) return;
        var v = el.getAttribute(name);
        if (!v || browserTranslated(el)) return;
        var recs = attrRec.get(el), rec = recs && recs[name];
        if (rec && v === rec.t) return;
        if (el.closest && el.closest('[data-no-i18n]')) return;
        var t = X(v);
        if (t == null) { if (rec) delete recs[name]; return; }
        if (!recs) { recs = {}; attrRec.set(el, recs); }
        recs[name] = { o: v, t: t };
        attrSet.add(el);
        el.setAttribute(name, t);
    }

    function walk(root) {
        if (!root) return;
        if (root.nodeType === 3) { doText(root); return; }
        if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
        if (root.nodeType === 1) {
            if (root.nodeName === 'SCRIPT' || root.nodeName === 'STYLE') return;
            ATTRS.forEach(function (a) { if (root.hasAttribute(a)) doAttr(root, a); });
        }
        var tw = document.createTreeWalker(root, 1 | 4, {
            acceptNode: function (n) {
                return 1;   /* SKIP öğelerinin metni doText içinde elenir; nitelikleri (placeholder vb.) yine çevrilir */
            }
        });
        var n;
        while ((n = tw.nextNode())) {
            if (n.nodeType === 3) doText(n);
            else ATTRS.forEach(function (a) { if (n.hasAttribute(a)) doAttr(n, a); });
        }
        prune();
    }

    function prune() {
        if (textSet.size > 4000) textSet.forEach(function (n) { if (!n.isConnected) textSet.delete(n); });
        if (attrSet.size > 4000) attrSet.forEach(function (e) { if (!e.isConnected) attrSet.delete(e); });
    }

    function restoreAll() {
        textSet.forEach(function (n) {
            var rec = textRec.get(n);
            if (rec && n.nodeValue === rec.t) n.nodeValue = rec.o;
            textRec.delete(n);
        });
        textSet.clear();
        attrSet.forEach(function (el) {
            var recs = attrRec.get(el);
            if (recs) Object.keys(recs).forEach(function (a) {
                if (el.getAttribute(a) === recs[a].t) el.setAttribute(a, recs[a].o);
            });
            attrRec.delete(el);
        });
        attrSet.clear();
    }

    var observer = null;
    function onMutations(list) {
        if (lang === 'tr') return;
        for (var i = 0; i < list.length; i++) {
            var m = list[i];
            if (m.type === 'childList') {
                for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
            } else if (m.type === 'characterData') {
                doText(m.target);
            } else if (m.type === 'attributes') {
                doAttr(m.target, m.attributeName);
            }
        }
    }
    function startObserver() {
        if (observer || typeof MutationObserver === 'undefined') return;
        observer = new MutationObserver(onMutations);
        observer.observe(document.documentElement, {
            childList: true, subtree: true, characterData: true,
            attributes: true, attributeFilter: ATTRS
        });
    }

    /* <head> (meta/title) */
    function applyHead() {
        var h = HEAD[lang] || HEAD.en;
        try {
            document.title = h.title;
            var set = function (sel, attr, val) {
                var el = document.querySelector(sel);
                if (el) el.setAttribute(attr, val);
            };
            set('meta[name="description"]', 'content', h.desc);
            set('meta[property="og:title"]', 'content', h.title);
            set('meta[property="og:description"]', 'content', h.ogDesc);
            set('meta[property="og:locale"]', 'content', h.locale);
            set('meta[name="twitter:title"]', 'content', h.title);
            set('meta[name="twitter:description"]', 'content', h.twDesc);
        } catch (e) {}
    }

    /* Dil düğmelerinin görünümü */
    function syncUI() {
        var sels = document.querySelectorAll('select.mg-lang-select');
        for (var k = 0; k < sels.length; k++) sels[k].value = lang;
        var els = document.querySelectorAll('[data-lang]');
        for (var i = 0; i < els.length; i++) {
            var on = els[i].getAttribute('data-lang') === lang;
            els[i].classList.toggle('active', on);
            if (els[i].hasAttribute('aria-pressed') || els[i].classList.contains('mg-lang-opt')) {
                els[i].setAttribute('aria-pressed', on ? 'true' : 'false');
            }
        }
    }

    var listeners = [];
    function setLang(l, opts) {
        if (SUPPORTED.indexOf(l) < 0) return;
        var changed = l !== lang;
        lang = l;
        try { localStorage.setItem(LS_KEY, l); } catch (e) {}
        document.documentElement.setAttribute('lang', l);
        if (changed) {
            restoreAll();
            if (l !== 'tr') startObserver();
            walk(document.documentElement);
        }
        applyHead();
        syncUI();
        if (changed) {
            for (var i = 0; i < listeners.length; i++) { try { listeners[i](l); } catch (e) {} }
            try { document.dispatchEvent(new CustomEvent('mg-lang-change', { detail: { lang: l } })); } catch (e) {}
            if (!(opts && opts.silent) && window.mgToast) {
                try { window.mgToast(l === 'tr' ? 'Dil: Türkçe' : 'Language: ' + NAMES[l], 'success'); } catch (e) {}
            }
        }
    }

    /* ═════════════ Tarih / canvas yamaları ═════════════ */
    ['toLocaleDateString', 'toLocaleString', 'toLocaleTimeString'].forEach(function (fn) {
        var orig = Date.prototype[fn];
        if (!orig) return;
        Date.prototype[fn] = function (loc) {
            var args = Array.prototype.slice.call(arguments);
            if (lang !== 'tr' && (loc === 'tr-TR' || loc === 'tr')) args[0] = LOC[lang];
            return orig.apply(this, args);
        };
    });
    try {
        var cp = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype;
        if (cp && cp.fillText) {
            var origFill = cp.fillText;
            cp.fillText = function (text) {
                var args = Array.prototype.slice.call(arguments);
                if (lang !== 'tr' && typeof text === 'string') { var t = T(text); if (t != null) args[0] = t; }
                return origFill.apply(this, args);
            };
        }
    } catch (e) {}

    /* ═════════════ Tıklamalar (ana ekran + Ayarlar düğmeleri) ═════════════ */
    document.addEventListener('click', function (e) {
        var b = e.target && e.target.closest && e.target.closest('[data-lang]');
        if (!b) return;
        var l = b.getAttribute('data-lang');
        if (SUPPORTED.indexOf(l) >= 0) setLang(l);
    });

    /* ═════════════ Dışa açılan API ═════════════ */
    window.MG_I18N = {
        lang: function () { return lang; },
        setLang: setLang,
        t: MG_T,
        translate: T,
        onChange: function (fn) { if (typeof fn === 'function') listeners.push(fn); },
        get data() { var d = (window.MG_LANGS_DATA || {})[lang]; return d && d.quotes ? d : DATA; },
        /* script.js'ten ÖNCE çağrılır: o ana dek ayrıştırılmış her şeyi çevirir */
        flush: function () {
            parsing = false;
            if (lang !== 'tr') { startObserver(); walk(document.documentElement); }
            applyHead();
            syncUI();
        }
    };
    window.MG_T = MG_T;

    /* Erken başlat: ayrıştırma sürerken gelen düğümleri yakala */
    if (lang !== 'tr') startObserver();

    function ready() {
        parsing = false;
        buildPickers();
        if (lang !== 'tr') startObserver();
        walk(document.documentElement);
        applyHead();
        syncUI();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
    else ready();
    window.addEventListener('load', function () { if (lang !== 'tr') walk(document.documentElement); });
})();
