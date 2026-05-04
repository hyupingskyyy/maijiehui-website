/**
 * 麦秸荟 MAIJIEHUI — Main Script
 * Progressive enhancement: page works fully without JS.
 * JS adds: sticky nav, scroll reveal, smooth anchor scroll,
 *          hamburger menu, product color swatch switcher, i18n toggle.
 */

'use strict';

// Mark <html> so CSS can enable JS-only features (reveal animations, etc.)
document.documentElement.classList.add('js-ready');


/* ------------------------------------------------
   1. STICKY NAV — Add .is-scrolled after splash
   ------------------------------------------------ */
(function initStickyNav() {
  const nav    = document.getElementById('nav');
  const splash = document.getElementById('splash');
  if (!nav) return;

  function updateNav() {
    const splashBottom = splash ? splash.getBoundingClientRect().bottom : 0;
    nav.classList.toggle('is-scrolled', splashBottom <= 0);
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav(); // run once on load
})();


/* ------------------------------------------------
   2. HAMBURGER MENU (mobile)
   ------------------------------------------------ */
(function initHamburger() {
  const btn    = document.getElementById('nav-hamburger');
  const drawer = document.getElementById('nav-mobile-drawer');
  if (!btn || !drawer) return;

  btn.addEventListener('click', function () {
    const isOpen = drawer.classList.toggle('is-open');
    btn.classList.toggle('is-open', isOpen);
    btn.setAttribute('aria-expanded', String(isOpen));
    drawer.setAttribute('aria-hidden', String(!isOpen));
  });

  // Close drawer when a link is clicked
  drawer.querySelectorAll('.nav-mobile-link').forEach(function (link) {
    link.addEventListener('click', function () {
      drawer.classList.remove('is-open');
      btn.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
    });
  });
})();


/* ------------------------------------------------
   3. SMOOTH SCROLL — anchor links with offset
   ------------------------------------------------ */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href').slice(1);
      if (!targetId) return;

      const target = document.getElementById(targetId);
      if (!target) return;

      e.preventDefault();
      const navHeight = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--nav-height'),
        10
      ) || 64;

      const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    });
  });
})();


/* ------------------------------------------------
   4. SCROLL REVEAL — IntersectionObserver
   ------------------------------------------------ */
(function initReveal() {
  if (!('IntersectionObserver' in window)) {
    // Fallback: show everything immediately
    document.querySelectorAll('.reveal-section').forEach(function (el) {
      el.classList.add('is-visible');
    });
    return;
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); // once is enough
        }
      });
    },
    { threshold: 0.08 }
  );

  document.querySelectorAll('.reveal-section').forEach(function (el) {
    observer.observe(el);
  });
})();


/* ------------------------------------------------
   5. LANGUAGE TOGGLE (CN / EN)
   ------------------------------------------------ */

// i18n strings — expand as sections are built
const I18N = {
  zh: {
    splash_title: '麦秸荟',
    splash_sub:   '替代塑料的，是麦田的温度。',
    nav_product: '产品',
    nav_origin:  '起源',
    nav_craft:   '工艺',
    nav_colors:  '色彩',
    nav_story:   '故事',
    nav_cart:    '购物袋',
    // Hero
    product_chapter_zh: '大地系列 · 随行咖啡杯',
    product_chapter_en: 'Chapter One — The Earth Tumbler',
    hero_eyebrow:       '替代塑料的，是麦田的温度',
    hero_title:         '麦秸荟',
    hero_body_1:        '一只杯子，从一片麦田开始。',
    hero_body_2:        '收割之后，麦秸不再焚烧，',
    hero_body_3:        '而是回到温润的、可被握住的形态。',
    hero_edition:       'NO. 01 · THE EARTH EDITION',
    hero_origin_label:  '河北 · 柏乡',
    stat_material_label:'MATERIAL',
    stat_material_zh:   '原生麦秸纤维',
    stat_material_en:   'Food-grade PP',
    stat_origin_label:  'ORIGIN',
    stat_origin_zh:     '河北柏乡',
    stat_origin_en:     'Boxiang, Hebei',
    stat_tolerance_label:'TOLERANCE',
    stat_tolerance_zh:  '−20°C → 120°C',
    stat_tolerance_en:  'Range',
    stat_series_label:  'SERIES',
    stat_series_zh:     '大地 · 五色',
    stat_series_en:     'Five Tones',
    // Origin
    origin_chapter_zh: '河北柏乡 · 一片被忽略的麦田',
    origin_chapter_en: 'Chapter Two — Where the Story Begins',
    origin_h_1: '收割之后，',
    origin_h_2: '麦秸去了',
    origin_h_3: '哪里？',
    origin_copy_1: '每年六月，柏乡平原一片金黄。小麦收成之后，麦秸杆——这种朴素的副产物——通常的命运是被焚烧、被堆置、被风带走。',
    origin_copy_2: '麦秸荟的工作，是把它们重新带回到生活里。从田间收回、清洗、研磨、与食品级 PP 高温压制——保留麦秸天然的颗粒感与浅金色泽，让一只杯子，承载起一片麦田的温度。',
    ostat_1_num: '4', ostat_1_unit: '年', ostat_1_tag: 'SINCE 2022', ostat_1_desc: '从一片柏乡麦田，到一千座城市的杯沿。',
    ostat_2_num: '120', ostat_2_unit: '万吨', ostat_2_tag: 'WHEAT STRAW / YEAR', ostat_2_desc: '华北平原每年的麦秸产量，多数本将焚烧。',
    ostat_3_num: '0', ostat_3_unit: '克', ostat_3_tag: 'VIRGIN PLASTIC', ostat_3_desc: '不使用任何一次性塑料原料，仅以麦秸 + 食品级 PP。',
    ostat_4_num: '5', ostat_4_unit: '种', ostat_4_tag: 'EARTH TONES', ostat_4_desc: '五种来自土地、谷物与花瓣的颜色，不靠染色。',
    // Craft
    craft_title_pre: '一只杯子的', craft_title_hi: '九道工序', craft_title_en: 'Nine Steps · From Field to Hand',
    craft_01_title: '麦秸采收', craft_01_sub: 'Harvest · 仲夏',   craft_01_desc: '每年 6 月小麦收成后，于柏乡周边 80 公里内手工采集干净麦秸杆。', craft_01_unit: 'km · 半径',
    craft_02_title: '清洗除尘', craft_02_sub: 'Cleansing · 三道水', craft_02_desc: '三道清水冲洗，去除田间尘土与杂质，仅保留麦秸纤维本身。',         craft_02_unit: '× 清水循环',
    craft_03_title: '纤维研磨', craft_03_sub: 'Milling · 微米级',  craft_03_desc: '研磨至 80 微米的纤维粉末，保留天然色泽与轻微颗粒感。',         craft_03_unit: 'μm · 粉末',
    craft_04_title: '高温压制', craft_04_sub: 'Forming · 一体成型', craft_04_desc: '180℃ 高温下与食品级 PP 一次压制成型，无胶合、无后续涂层。',   craft_04_unit: '℃ · 一次成型',
    // Colors
    colors_chapter_zh: '大地五色 · 不靠染色',
    colors_chapter_en: 'Chapter Four — Five Tones, Five Stories',
    colors_h_pre: '来自土地、花瓣、', colors_h_hi: '苔藓',
    colors_copy: '五种颜色，不靠合成染料，而是以矿物粉、花瓣粉与天然色素调入麦秸基底。每一只杯，都是一段被压在指尖的、关于土地的颜色记忆。',
    color_cream_name: '麦白', color_cream_desc: '麦壳脱去之后，最初的浅金。',
    color_clay_name:  '陶土', color_clay_desc:  '河岸边晒干的、温和的黏土。',
    color_sage_name:  '苔绿', color_sage_desc:  '北方山阴处，慢慢长起来的安静。',
    color_rose_name:  '樱粉', color_rose_desc:  '三月的院子里，一阵很淡的暖。',
    color_sand_name:  '沙茶', color_sand_desc:  '茶汤晾凉后，停在杯沿的薄茧。',
    // Closing
    closing_h_pre: '把麦田', closing_h_hi: '握在', closing_h_post: '手里',
    closing_sub: '替代塑料的，从来不是另一种工业；而是被重新看见的、来自土地的温度。',
    closing_cta_zh: '立 即 探 索', closing_cta_en: 'EXPLORE NOW',
    footer_rights: '保留所有权利',
  },
  en: {
    splash_title: 'MAIJIEHUI',
    splash_sub:   'Not plastic. The warmth of the wheat field.',
    // Hero
    product_chapter_zh: 'The Earth Series · Travel Tumbler',
    product_chapter_en: 'Chapter One — The Earth Tumbler',
    hero_eyebrow:       'Not plastic. The warmth of the wheat field.',
    hero_title:         'MAIJIEHUI',
    hero_body_1:        'A cup that begins in a wheat field.',
    hero_body_2:        'After harvest, the straw no longer burns —',
    hero_body_3:        'it returns as something warm, something held.',
    hero_edition:       'NO. 01 · THE EARTH EDITION',
    hero_origin_label:  'Boxiang, Hebei',
    stat_material_label:'MATERIAL',
    stat_material_zh:   'Wheat Fiber',
    stat_material_en:   'Food-grade PP',
    stat_origin_label:  'ORIGIN',
    stat_origin_zh:     'Boxiang',
    stat_origin_en:     'Hebei, China',
    stat_tolerance_label:'TOLERANCE',
    stat_tolerance_zh:  '−20°C → 120°C',
    stat_tolerance_en:  'Range',
    stat_series_label:  'SERIES',
    stat_series_zh:     'Earth Tones',
    stat_series_en:     'Five Colors',
    nav_product: 'Product',
    nav_origin:  'Origin',
    nav_craft:   'Craft',
    nav_colors:  'Colors',
    nav_story:   'Story',
    nav_cart:    'Bag',
    // Origin
    origin_chapter_zh: 'Boxiang, Hebei · A Forgotten Field',
    origin_chapter_en: 'Chapter Two — Where the Story Begins',
    origin_h_1: 'After the harvest,',
    origin_h_2: 'where do the',
    origin_h_3: 'straws go?',
    origin_copy_1: 'Every June, the plains of Boxiang turn gold. After the wheat is harvested, the stalks — humble by-products — are usually burned, piled, or blown away.',
    origin_copy_2: 'MAIJIEHUI's work is to bring them back. Collected from the fields, washed, milled, and compression-molded with food-grade PP — preserving the natural grain texture and warm hue of the straw, so a single cup can carry the warmth of a whole wheat field.',
    ostat_1_num: '4', ostat_1_unit: 'yrs', ostat_1_tag: 'SINCE 2022', ostat_1_desc: 'From one field in Boxiang to cups in a thousand cities.',
    ostat_2_num: '120', ostat_2_unit: 'M·t', ostat_2_tag: 'WHEAT STRAW / YEAR', ostat_2_desc: 'Annual straw yield in North China — most of it burned.',
    ostat_3_num: '0', ostat_3_unit: 'g', ostat_3_tag: 'VIRGIN PLASTIC', ostat_3_desc: 'No virgin plastic. Wheat straw + food-grade PP only.',
    ostat_4_num: '5', ostat_4_unit: 'tones', ostat_4_tag: 'EARTH TONES', ostat_4_desc: 'Five colors from soil, grain, and petals. No dye.',
    // Craft
    craft_title_pre: 'Nine Steps, ', craft_title_hi: 'One Cup', craft_title_en: 'Nine Steps · From Field to Hand',
    craft_01_title: 'Harvest',   craft_01_sub: 'Harvest · Midsummer',    craft_01_desc: 'Each June, stalks are hand-collected within 80 km of Boxiang after the wheat harvest.',   craft_01_unit: 'km · radius',
    craft_02_title: 'Cleansing', craft_02_sub: 'Cleansing · Triple Wash', craft_02_desc: 'Three rounds of clean water remove field dust and impurities, leaving only pure straw fiber.', craft_02_unit: '× water cycles',
    craft_03_title: 'Milling',   craft_03_sub: 'Milling · Micron Grade',  craft_03_desc: 'Ground to 80-micron fiber powder, retaining natural color and subtle grain texture.',       craft_03_unit: 'μm · powder',
    craft_04_title: 'Forming',   craft_04_sub: 'Forming · One-Piece',     craft_04_desc: 'Compression-molded with food-grade PP at 180 °C in a single step. No adhesive. No coating.', craft_04_unit: '°C · one shot',
    // Colors
    colors_chapter_zh: 'Five Earth Tones · No Dye',
    colors_chapter_en: 'Chapter Four — Five Tones, Five Stories',
    colors_h_pre: 'From the soil, the petals, ', colors_h_hi: 'the moss',
    colors_copy: 'Five colors — not from synthetic dye, but from mineral powder, petal pigment, and natural colorants blended into the wheat straw base. Every cup holds a color memory pressed into your palm.',
    color_cream_name: 'Cream',  color_cream_desc: 'The pale gold that remains after the husk falls away.',
    color_clay_name:  'Clay',   color_clay_desc:  'Sun-dried riverbank clay, warm and unhurried.',
    color_sage_name:  'Sage',   color_sage_desc:  'The quiet green that grows slowly on northern hillsides.',
    color_rose_name:  'Rose',   color_rose_desc:  'A faint floral scent drifting through a March courtyard.',
    color_sand_name:  'Sand',   color_sand_desc:  'The thin frost that lingers on a cooling cup of tea.',
    // Closing
    closing_h_pre: 'Hold the ', closing_h_hi: 'wheat field', closing_h_post: ' in your hand',
    closing_sub: 'Replacing plastic was never about another industry — it was about rediscovering the warmth that comes from the land.',
    closing_cta_zh: 'E X P L O R E', closing_cta_en: 'EXPLORE NOW',
    footer_rights: 'All Rights Reserved',
  }
};

let currentLang = 'zh';

function applyLang(lang) {
  const strings = I18N[lang];
  if (!strings) return;

  document.querySelectorAll('[data-i18n-key]').forEach(function (el) {
    const key = el.getAttribute('data-i18n-key');
    if (strings[key] !== undefined) el.textContent = strings[key];
  });

  // Update lang toggle button state
  const btnCn = document.querySelector('.lang-cn');
  const btnEn = document.querySelector('.lang-en');
  if (btnCn) btnCn.classList.toggle('is-active', lang === 'zh');
  if (btnEn) btnEn.classList.toggle('is-active', lang === 'en');

  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  currentLang = lang;

  // Sync swatch label to new language
  if (window.MJH && window.MJH.refreshSwatchLabel) {
    window.MJH.refreshSwatchLabel();
  }
}

(function initLangToggle() {
  const btn = document.getElementById('lang-toggle');
  if (!btn) return;

  btn.addEventListener('click', function () {
    applyLang(currentLang === 'zh' ? 'en' : 'zh');
  });
})();


/* ------------------------------------------------
   6. PRODUCT COLOR SWATCH SWITCHER
   Wired up in sprint §2 when product section is built.
   Exposed as window.MJH.initSwatches() for easy call.
   ------------------------------------------------ */
window.MJH = window.MJH || {};

window.MJH.initSwatches = function () {
  const swatches = document.querySelectorAll('.swatch-btn');
  const mainImg  = document.getElementById('product-main-img');
  const label    = document.getElementById('swatch-label');
  if (!swatches.length || !mainImg) return;

  swatches.forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.classList.contains('is-active')) return;

      // Update ARIA + active class
      swatches.forEach(function (s) {
        s.classList.remove('is-active');
        s.setAttribute('aria-checked', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-checked', 'true');

      // Fade out → swap src → fade in
      const imgSrc = btn.getAttribute('data-img');
      if (imgSrc) {
        mainImg.classList.add('is-switching');
        setTimeout(function () {
          mainImg.src = imgSrc;
          mainImg.alt = btn.getAttribute('data-name') || '';
          mainImg.classList.remove('is-switching');
        }, 200);
      }

      // Update selected color label (respects current language)
      if (label) {
        const nameKey = currentLang === 'en' ? 'data-name-en' : 'data-name';
        label.textContent = btn.getAttribute(nameKey) || btn.getAttribute('data-name') || '';
      }
    });
  });

  // Expose so applyLang() can refresh the label on language switch
  window.MJH.refreshSwatchLabel = function () {
    const active = document.querySelector('.swatch-btn.is-active');
    if (active && label) {
      const nameKey = currentLang === 'en' ? 'data-name-en' : 'data-name';
      label.textContent = active.getAttribute(nameKey) || active.getAttribute('data-name') || '';
    }
  };
};

// Init as soon as DOM is ready
window.MJH.initSwatches();
