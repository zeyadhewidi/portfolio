/* ------------------------------------------------------------------
   Site config. The only place you need to edit.
   Paste the repository URL for the dbt platform project between the
   quotes below; the link on the page appears on its own.
   ------------------------------------------------------------------ */
const SITE = {
  platformRepoUrl: ""
};

(function () {
  const html = document.documentElement;
  const toggle = document.getElementById('lang');
  const charts = Array.from(document.querySelectorAll('img.chart'));
  const narrow = window.matchMedia('(max-width: 640px)');
  const titles = {
    en: 'Zeyad Rashad Hewidi · Junior Business Analyst · Data & SQL',
    ar: 'زياد رشاد هويدي · محلل أعمال مبتدئ · بيانات وSQL'
  };

  function pickSrc(img, lang) {
    const size = narrow.matches ? 'narrow' : 'wide';
    return img.dataset[lang + size.charAt(0).toUpperCase() + size.slice(1)];
  }

  function applyCharts(lang) {
    charts.forEach(function (img) {
      const src = pickSrc(img, lang);
      if (src && img.getAttribute('src') !== src) img.setAttribute('src', src);
      const alt = img.dataset['alt' + lang.charAt(0).toUpperCase() + lang.slice(1)];
      if (alt) img.setAttribute('alt', alt);
    });
  }

  function applyLang(lang) {
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    html.setAttribute('data-lang', lang);
    document.title = titles[lang];
    if (toggle) {
      toggle.setAttribute('aria-pressed', lang === 'ar' ? 'true' : 'false');
      toggle.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    }
    applyCharts(lang);
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  let lang = 'en';
  try { lang = localStorage.getItem('lang') === 'ar' ? 'ar' : 'en'; } catch (e) {}
  /* ?lang=ar or ?lang=en in the URL wins, so either version can be linked to */
  const urlLang = new URLSearchParams(location.search).get('lang');
  if (urlLang === 'ar' || urlLang === 'en') lang = urlLang;
  applyLang(lang);

  if (toggle) {
    toggle.addEventListener('click', function () {
      applyLang(html.getAttribute('lang') === 'ar' ? 'en' : 'ar');
    });
  }

  if (narrow.addEventListener) {
    narrow.addEventListener('change', function () {
      applyCharts(html.getAttribute('lang'));
    });
  }

  /* header hairline once the page scrolls */
  const hdr = document.getElementById('hdr');
  if (hdr) {
    const onScroll = function () {
      hdr.classList.toggle('is-stuck', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* section highlighting in the nav */
  const links = Array.from(document.querySelectorAll('.nav a'));
  const sections = links
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const setCurrent = function (id) {
      links.forEach(function (a) {
        a.setAttribute('aria-current', a.getAttribute('href') === '#' + id ? 'true' : 'false');
      });
    };
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setCurrent(entry.target.id);
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach(function (s) { io.observe(s); });
  }

  /* the platform repository link, filled from SITE.platformRepoUrl */
  const platformLink = document.getElementById('platform-link');
  const platformNote = document.getElementById('platform-note');
  if (platformLink && SITE.platformRepoUrl) {
    platformLink.href = SITE.platformRepoUrl;
    platformLink.hidden = false;
    if (platformNote) platformNote.hidden = true;
  }
})();
