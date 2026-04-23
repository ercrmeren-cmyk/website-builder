/**
 * Eren Web Studio — agency site: i18n, theme, testimonials slider, nav
 */

(function () {
  "use strict";

  var STORAGE_THEME = "eren-theme";
  var STORAGE_LANG = "eren-lang";

  var translations = {
    en: {
      metaTitle: "Eren Web Studio — Digital Agency",
      metaDescription:
        "Eren Web Studio — We craft modern websites, interfaces, and custom software for ambitious brands.",
      navServices: "Services",
      navProjects: "Projects",
      navProcess: "Process",
      navTestimonials: "Testimonials",
      navContact: "Contact",
      navGetQuote: "Get a Quote",
      heroEyebrow: "Digital agency · Ship with confidence",
      heroTitle: "We Build Modern Websites & Digital Products",
      heroSubtitle:
        "Strategy, design, and engineering under one roof—meticulous craftsmanship for brands that care about detail.",
      heroCtaQuote: "Get a Quote",
      heroCtaProjects: "View Projects",
      servicesEyebrow: "What we do",
      servicesTitle: "Services built around your roadmap",
      servicesLede:
        "From first workshop to launch, we partner with product and marketing teams to ship polished experiences.",
      svcWebTitle: "Web Development",
      svcWebDesc:
        "Performant sites and web apps—React, semantic HTML, and APIs that scale with your traffic.",
      svcUiTitle: "UI/UX Design",
      svcUiDesc:
        "Research-backed flows, design systems, and prototypes your developers can implement without guesswork.",
      svcEcomTitle: "E-commerce Solutions",
      svcEcomDesc:
        "Stores that convert—catalogs, checkout, payments, and ops integrations tailored to how you sell.",
      svcCustomTitle: "Custom Software Development",
      svcCustomDesc:
        "Dashboards, internal tools, and integrations—clean architecture and documentation your team can own.",
      projectsEyebrow: "Portfolio",
      projectsTitle: "Selected work",
      projectsLede: "Recent engagements—brand sites, commerce, and internal platforms.",
      tagFintech: "Fintech",
      tagRetail: "Retail",
      tagHealth: "Health",
      tagSaas: "SaaS",
      proj1: "Atlas Banking",
      proj2: "North Supply Co.",
      proj3: "Vita Patient Portal",
      proj4: "Pulse Analytics",
      processEyebrow: "How we work",
      processTitle: "How We Work",
      processLede: "A transparent rhythm—so you always know what ships next.",
      p1t: "Discovery",
      p1d:
        "Goals, users, constraints—we align stakeholders and define success metrics together.",
      p2t: "Design",
      p2d:
        "Wireframes to high-fidelity UI—iterative reviews until the experience feels inevitable.",
      p3t: "Development",
      p3d:
        "Clean code, staging previews, and QA—shipping in milestones you can demo internally.",
      p4t: "Launch",
      p4d:
        "Performance checks, analytics, handover docs—and optional retainers for what comes next.",
      testEyebrow: "Clients",
      testTitle: "What partners say",
      t1q:
        "“Eren Web Studio shipped our marketing site ahead of schedule—communication was crisp every week.”",
      t1n: "Sarah Chen",
      t1r: "VP Marketing · Atlas Banking",
      t2q:
        "“They translated our brand guidelines into a storefront our ops team can actually run day to day.”",
      t2n: "James Miller",
      t2r: "Founder · North Supply Co.",
      t3q:
        "“Our patient portal finally feels trustworthy—accessibility and performance were non‑negotiable; they delivered.”",
      t3n: "Dr. Elena Ruiz",
      t3r: "Clinical Director · Vita Health",
      contactTitle: "Start Your Project",
      contactLede:
        "Tell us about scope, timeline, and budget—we respond within two business days.",
      labelName: "Name",
      labelEmail: "Email",
      labelMessage: "Project details",
      phName: "Your name",
      phEmail: "you@company.com",
      phMessage: "Briefly describe goals and timeline",
      contactSubmit: "Send message",
      footerCopy: "© 2026 Eren Web Studio. All rights reserved.",
      themeToggle: "Toggle color theme",
      sliderPrev: "Previous testimonial",
      sliderNext: "Next testimonial",
      menuTitle: "Menu",
      menuClose: "Close menu",
    },
    tr: {
      metaTitle: "Eren Web Studio — Dijital Ajans",
      metaDescription:
        "Eren Web Studio — Hırslı markalar için modern web siteleri, arayüzler ve özel yazılımlar üretiyoruz.",
      navServices: "Hizmetler",
      navProjects: "Projeler",
      navProcess: "Süreç",
      navTestimonials: "Referanslar",
      navContact: "İletişim",
      navGetQuote: "Teklif Al",
      heroEyebrow: "Dijital ajans · Güvenle yayına alın",
      heroTitle: "Modern Web Siteleri ve Dijital Ürünler İnşa Ediyoruz",
      heroSubtitle:
        "Strateji, tasarım ve geliştirme tek çatı altında—detayı önemseyen markalar için özenli işçilik.",
      heroCtaQuote: "Teklif Al",
      heroCtaProjects: "Projeleri Gör",
      servicesEyebrow: "Ne yapıyoruz",
      servicesTitle: "Yol haritanıza uygun hizmetler",
      servicesLede:
        "İlk atölyeden yayına kadar ürün ve pazarlama ekipleriyle birlikte cilalı deneyimler teslim ediyoruz.",
      svcWebTitle: "Web Geliştirme",
      svcWebDesc:
        "Performanslı siteler ve web uygulamaları—React, anlamsal HTML ve trafiğinize uyumlu API’ler.",
      svcUiTitle: "UI/UX Tasarım",
      svcUiDesc:
        "Araştırmaya dayalı akışlar, tasarım sistemleri ve geliştiricilerin tahmin etmeden kodlayabileceği prototipler.",
      svcEcomTitle: "E-ticaret Çözümleri",
      svcEcomDesc:
        "Dönüşüm odaklı mağazalar—katalog, ödeme ve operasyon entegrasyonları satış modelinize göre.",
      svcCustomTitle: "Özel Yazılım Geliştirme",
      svcCustomDesc:
        "Panolar, iç araçlar ve entegrasyonlar—ekibinizin devralabileceği mimari ve dokümantasyon.",
      projectsEyebrow: "Portfolyo",
      projectsTitle: "Seçilmiş işler",
      projectsLede: "Son dönem iş ortaklıkları—marka siteleri, e-ticaret ve iç platformlar.",
      tagFintech: "Fintech",
      tagRetail: "Perakende",
      tagHealth: "Sağlık",
      tagSaas: "SaaS",
      proj1: "Atlas Banking",
      proj2: "North Supply Co.",
      proj3: "Vita Hasta Portalı",
      proj4: "Pulse Analytics",
      processEyebrow: "Nasıl çalışıyoruz",
      processTitle: "Nasıl Çalışıyoruz",
      processLede: "Şeffaf bir tempo—bir sonraki teslimatın her zaman net olması için.",
      p1t: "Keşif",
      p1d:
        "Hedefler, kullanıcılar, kısıtlar—paydaşları hizalar ve başarı ölçütlerini birlikte tanımlarız.",
      p2t: "Tasarım",
      p2d:
        "Tel kafesden üst düzey arayüze—deneyim kaçınılmaz hissedilene kadar iteratif geri bildirim.",
      p3t: "Geliştirme",
      p3d:
        "Temiz kod, staging önizlemeleri ve QA—içeride demo edebileceğiniz kilometre taşlarıyla teslim.",
      p4t: "Yayın",
      p4d:
        "Performans kontrolleri, analitik, devretme dokümanları—ve sonrası için isteğe bağlı bakım.",
      testEyebrow: "Müşteriler",
      testTitle: "İş ortakları ne diyor",
      t1q:
        "“Eren Web Studio pazarlama sitemizi takvimi önden yayına aldı—her hafta iletişim çok netti.”",
      t1n: "Sarah Chen",
      t1r: "Pazarlama VP · Atlas Banking",
      t2q:
        "“Marka kılavuzumuzu günlük operasyonu yönetebileceğimiz bir vitrine çevirdiler.”",
      t2n: "James Miller",
      t2r: "Kurucu · North Supply Co.",
      t3q:
        "“Hasta portalımız sonunda güven veriyor—erişilebilirlik ve performans şartsızdı; teslim ettiler.”",
      t3n: "Dr. Elena Ruiz",
      t3r: "Klinik Direktörü · Vita Health",
      contactTitle: "Projenize Başlayın",
      contactLede:
        "Kapsam, zaman çizelgesi ve bütçeyi yazın—iki iş günü içinde dönüş yapıyoruz.",
      labelName: "Ad Soyad",
      labelEmail: "E-posta",
      labelMessage: "Proje detayları",
      phName: "Adınız",
      phEmail: "siz@sirket.com",
      phMessage: "Hedefleri ve zaman çizelgesini kısaca anlatın",
      contactSubmit: "Gönder",
      footerCopy: "© 2026 Eren Web Studio. Tüm hakları saklıdır.",
      themeToggle: "Renk temasını değiştir",
      sliderPrev: "Önceki referans",
      sliderNext: "Sonraki referans",
      menuTitle: "Menü",
      menuClose: "Menüyü kapat",
    },
  };

  var KEY_MAP = {
    "meta.title": "metaTitle",
    "meta.description": "metaDescription",
    "nav.services": "navServices",
    "nav.projects": "navProjects",
    "nav.process": "navProcess",
    "nav.testimonials": "navTestimonials",
    "nav.contact": "navContact",
    "nav.getQuote": "navGetQuote",
    "hero.eyebrow": "heroEyebrow",
    "hero.title": "heroTitle",
    "hero.subtitle": "heroSubtitle",
    "hero.ctaQuote": "heroCtaQuote",
    "hero.ctaProjects": "heroCtaProjects",
    "services.eyebrow": "servicesEyebrow",
    "services.title": "servicesTitle",
    "services.lede": "servicesLede",
    "services.web.title": "svcWebTitle",
    "services.web.desc": "svcWebDesc",
    "services.ui.title": "svcUiTitle",
    "services.ui.desc": "svcUiDesc",
    "services.ecom.title": "svcEcomTitle",
    "services.ecom.desc": "svcEcomDesc",
    "services.custom.title": "svcCustomTitle",
    "services.custom.desc": "svcCustomDesc",
    "projects.eyebrow": "projectsEyebrow",
    "projects.title": "projectsTitle",
    "projects.lede": "projectsLede",
    "projects.tag1": "tagFintech",
    "projects.tag2": "tagRetail",
    "projects.tag3": "tagHealth",
    "projects.tag4": "tagSaas",
    "projects.item1.title": "proj1",
    "projects.item2.title": "proj2",
    "projects.item3.title": "proj3",
    "projects.item4.title": "proj4",
    "process.eyebrow": "processEyebrow",
    "process.title": "processTitle",
    "process.lede": "processLede",
    "process.step1.title": "p1t",
    "process.step1.desc": "p1d",
    "process.step2.title": "p2t",
    "process.step2.desc": "p2d",
    "process.step3.title": "p3t",
    "process.step3.desc": "p3d",
    "process.step4.title": "p4t",
    "process.step4.desc": "p4d",
    "testimonials.eyebrow": "testEyebrow",
    "testimonials.title": "testTitle",
    testimonial1: { quote: "t1q", name: "t1n", role: "t1r" },
    testimonial2: { quote: "t2q", name: "t2n", role: "t2r" },
    testimonial3: { quote: "t3q", name: "t3n", role: "t3r" },
    "contact.title": "contactTitle",
    "contact.lede": "contactLede",
    "contact.labelName": "labelName",
    "contact.labelEmail": "labelEmail",
    "contact.labelMessage": "labelMessage",
    "contact.placeholderName": "phName",
    "contact.placeholderEmail": "phEmail",
    "contact.placeholderMessage": "phMessage",
    "contact.submit": "contactSubmit",
    "footer.copy": "footerCopy",
    "theme.toggle": "themeToggle",
    "menu.title": "menuTitle",
  };

  function getString(lang, keyId) {
    var pack = translations[lang];
    return pack[keyId] || "";
  }

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /* ---------- Theme ---------- */

  function getStoredTheme() {
    try {
      var v = localStorage.getItem(STORAGE_THEME);
      if (v === "dark" || v === "light") return v;
    } catch (e) {}
    return "light";
  }

  function setTheme(mode) {
    document.documentElement.setAttribute("data-theme", mode);
    try {
      localStorage.setItem(STORAGE_THEME, mode);
    } catch (e) {}
  }

  function toggleTheme() {
    var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    setTheme(next);
  }

  function initTheme() {
    setTheme(getStoredTheme());

    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        toggleTheme();
      });
    });
  }

  /* ---------- i18n ---------- */

  function getLang() {
    var fromDoc = document.documentElement.getAttribute("lang");
    if (fromDoc === "tr" || fromDoc === "en") return fromDoc;
    try {
      var s = localStorage.getItem(STORAGE_LANG);
      if (s === "tr" || s === "en") return s;
    } catch (e) {}
    return "en";
  }

  function setLang(lang) {
    if (lang !== "en" && lang !== "tr") return;
    document.documentElement.setAttribute("lang", lang);
    try {
      localStorage.setItem(STORAGE_LANG, lang);
    } catch (e) {}
    syncLangButtons(lang);
    applyTranslations(lang);
  }

  function syncLangButtons(activeLang) {
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      var isEn = btn.getAttribute("data-lang") === "en";
      var match = (isEn && activeLang === "en") || (!isEn && activeLang === "tr");
      btn.classList.toggle("is-active", match);
      btn.setAttribute("aria-pressed", match ? "true" : "false");
    });
  }

  function applyTranslations(lang) {
    var pack = translations[lang];
    if (!pack) return;

    document.title = pack.metaTitle;
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", pack.metaDescription);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (!key) return;

      var testimonialMatch = /^testimonial(\d)\.(quote|name|role)$/.exec(key);
      if (testimonialMatch) {
        var map = KEY_MAP["testimonial" + testimonialMatch[1]];
        if (map && map[testimonialMatch[2]]) {
          el.textContent = getString(lang, map[testimonialMatch[2]]);
        }
        return;
      }

      var keyId = KEY_MAP[key];
      if (typeof keyId === "string") {
        el.textContent = getString(lang, keyId);
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      var keyId = KEY_MAP[key];
      if (keyId) el.setAttribute("placeholder", getString(lang, keyId));
    });

    var tt = getString(lang, "themeToggle");
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-label", tt);
    });

    var prevBtn = document.querySelector("[data-slider-prev]");
    var nextBtn = document.querySelector("[data-slider-next]");
    if (prevBtn) prevBtn.setAttribute("aria-label", getString(lang, "sliderPrev"));
    if (nextBtn) nextBtn.setAttribute("aria-label", getString(lang, "sliderNext"));

    var menuCloseBtn = document.querySelector("[data-menu-close]");
    if (menuCloseBtn) menuCloseBtn.setAttribute("aria-label", getString(lang, "menuClose"));
  }

  function initLangSwitch() {
    syncLangButtons(getLang());

    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lang = btn.getAttribute("data-lang");
        if (lang === "en" || lang === "tr") setLang(lang);
      });
    });

    applyTranslations(getLang());
  }

  /* ---------- Nav ---------- */

  function initNav() {
    var nav = document.querySelector("[data-nav]");
    if (!nav) return;

    function onScroll() {
      nav.setAttribute("data-scrolled", window.scrollY > 12 ? "true" : "false");
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initMobileMenu() {
    var toggle = document.querySelector("[data-menu-toggle]");
    var menu = document.querySelector("[data-mobile-menu]");
    var backdrop = document.querySelector("[data-nav-backdrop]");
    var closeBtn = document.querySelector("[data-menu-close]");
    if (!toggle || !menu) return;

    function isDesktop() {
      return window.matchMedia("(min-width: 1040px)").matches;
    }

    function setOpen(open) {
      if (isDesktop()) {
        open = false;
      }

      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      menu.hidden = !open;
      menu.setAttribute("aria-hidden", open ? "false" : "true");
      if (open) {
        menu.setAttribute("aria-modal", "true");
      } else {
        menu.removeAttribute("aria-modal");
      }
      if (backdrop) {
        backdrop.hidden = !open;
        backdrop.setAttribute("aria-hidden", open ? "false" : "true");
      }

      document.body.classList.toggle("nav-menu-open", open);
      document.documentElement.classList.toggle("nav-menu-open", open);

      if (open && closeBtn) {
        window.requestAnimationFrame(function () {
          closeBtn.focus();
        });
      }
    }

    function toggleMenu() {
      var open = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!open);
    }

    toggle.addEventListener("click", function (e) {
      e.stopPropagation();
      toggleMenu();
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        setOpen(false);
        toggle.focus();
      });
    }

    if (backdrop) {
      backdrop.addEventListener("click", function () {
        setOpen(false);
        toggle.focus();
      });
    }

    menu.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener(
      "keydown",
      function (e) {
        if (e.key !== "Escape") return;
        if (toggle.getAttribute("aria-expanded") !== "true") return;
        e.preventDefault();
        setOpen(false);
        toggle.focus();
      },
      true
    );

    window.addEventListener(
      "resize",
      function () {
        if (isDesktop()) setOpen(false);
      },
      { passive: true }
    );

    setOpen(false);
  }

  /* ---------- Quote slider ---------- */

  function initQuoteSlider() {
    var root = document.querySelector("[data-quote-slider]");
    var viewport = root ? root.querySelector(".quote-slider__viewport") : null;
    var track = document.querySelector("[data-slider-track]");
    var prev = document.querySelector("[data-slider-prev]");
    var next = document.querySelector("[data-slider-next]");
    var dotsWrap = document.querySelector("[data-slider-dots]");
    if (!root || !viewport || !track || !prev || !next || !dotsWrap) return;

    var slides = track.querySelectorAll(".quote-slider__slide");
    var n = slides.length;
    if (!n) return;

    var index = 0;
    var dots = [];
    var timer;

    function slideWidth() {
      return viewport.getBoundingClientRect().width;
    }

    function go(i) {
      index = (i + n) % n;
      var px = -index * slideWidth();
      track.style.transform = "translateX(" + px + "px)";
      dots.forEach(function (d, j) {
        d.classList.toggle("is-active", j === index);
      });
    }

    for (var d = 0; d < n; d++) {
      (function (j) {
        var dot = document.createElement("button");
        dot.type = "button";
        dot.className = "quote-slider__dot";
        dot.setAttribute("aria-label", "Slide " + (j + 1));
        dot.addEventListener("click", function () {
          go(j);
          restartTimer();
        });
        dotsWrap.appendChild(dot);
        dots.push(dot);
      })(d);
    }

    function restartTimer() {
      if (prefersReducedMotion()) return;
      if (timer) clearInterval(timer);
      timer = window.setInterval(function () {
        go(index + 1);
      }, 7000);
    }

    go(0);
    restartTimer();

    window.addEventListener(
      "resize",
      function () {
        go(index);
      },
      { passive: true }
    );

    prev.addEventListener("click", function () {
      go(index - 1);
      restartTimer();
    });
    next.addEventListener("click", function () {
      go(index + 1);
      restartTimer();
    });
  }

  /* ---------- Scroll reveal ---------- */

  function initContactForm() {
    var form = document.querySelector(".contact__form");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
    });
  }

  function initReveal() {
    if (prefersReducedMotion()) {
      document.querySelectorAll(".reveal").forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var nodes = document.querySelectorAll(
      ".hero .hero__grid > *, .section .section__header, .services__grid > *, .portfolio__card, .process__step, .quote-slider, .contact__card"
    );

    nodes.forEach(function (el, i) {
      el.classList.add("reveal");
      el.style.transitionDelay = Math.min(i * 35, 380) + "ms";
    });

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
    );

    nodes.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ---------- Boot ---------- */

  function boot() {
    initTheme();
    initLangSwitch();
    initNav();
    initMobileMenu();
    initReveal();
    initQuoteSlider();
    initContactForm();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
