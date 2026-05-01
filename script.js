/**
 * Ern Web Studio — agency site: i18n, theme, testimonials slider, nav
 */

(function () {
  "use strict";

  var STORAGE_THEME = "ern-theme";
  var STORAGE_LANG = "ern-lang";
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var MESSAGE_LIMIT = 750;
  var SUSPICIOUS_RE = /<\s*script|<\/\s*script|javascript:|on\w+\s*=|<\s*iframe|<\s*object|<\s*embed|data:\s*text\/html/i;

  var docEl = document.documentElement;
  var body = document.body;
  var metaDesc = document.querySelector('meta[name="description"]');

  var nav = document.querySelector("[data-nav]");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav__links a[href^='#']"));
  var menuToggle = document.querySelector("[data-menu-toggle]");
  var mobileMenu = document.querySelector("[data-mobile-menu]");
  var navBackdrop = document.querySelector("[data-nav-backdrop]");
  var menuCloseBtn = document.querySelector("[data-menu-close]");
  var mobileMenuAnchorLinks = mobileMenu ? mobileMenu.querySelectorAll("a[href^='#']") : [];

  var themeToggles = document.querySelectorAll("[data-theme-toggle]");
  var langButtons = document.querySelectorAll("[data-lang]");
  var siteStatus = document.querySelector("[data-site-status]");

  var sliderRoot = document.querySelector("[data-quote-slider]");
  var sliderViewport = sliderRoot ? sliderRoot.querySelector(".quote-slider__viewport") : null;
  var sliderTrack = document.querySelector("[data-slider-track]");
  var sliderPrev = document.querySelector("[data-slider-prev]");
  var sliderNext = document.querySelector("[data-slider-next]");
  var sliderDotsWrap = document.querySelector("[data-slider-dots]");

  var contactForm = document.querySelector(".contact__form");
  var contactStatus = document.querySelector("[data-contact-status]");

  var translations = {
    en: {
      metaTitle: "Ern Web Studio — Digital Agency",
      metaDescription:
        "Ern Web Studio — We craft modern websites, interfaces, and custom software for ambitious brands.",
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
      heroBadge: "Trusted partner",
      heroFeature1Title: "Pixel-perfect delivery",
      heroFeature1Sub: "Every detail crafted with intent",
      heroFeature2Title: "Transparent process",
      heroFeature2Sub: "Clear milestones, no surprises",
      heroFeature3Title: "Remote & local projects",
      heroFeature3Sub: "Istanbul-based, working globally",
      heroStat1: "Projects delivered",
      heroStat2: "Client satisfaction",
      heroStat3: "Avg. response time",
      heroTrust1: "Secure workflow",
      heroTrust2: "Fast delivery",
      heroTrust3: "SEO optimized",
      heroTrust4: "Premium design",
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
      svcSeoTitle: "SEO",
      svcSeoDesc:
        "Search-engine optimized architecture, metadata strategy, and content structure built to rank.",
      svcMarketingTitle: "Digital Marketing",
      svcMarketingDesc:
        "Campaigns, funnels, and paid strategies that convert attention into measurable results.",
      svcGraphicTitle: "Graphic Design",
      svcGraphicDesc:
        "Brand identity, visual systems, and production-ready assets that communicate quality.",
      svcSocialTitle: "Social Media",
      svcSocialDesc:
        "Content planning, community management, and growth strategies across key platforms.",
      svcMobileTitle: "Mobile Applications",
      svcMobileDesc:
        "Cross-platform mobile apps with clean UX, fast performance, and maintainable codebases.",
      svcEcommerce2Title: "E-Commerce Solutions",
      svcEcommerce2Desc:
        "End-to-end e-commerce: platform selection, integration, catalog, checkout, and operations.",
      servicesFeatureEyebrow: "Full-service digital studio",
      servicesFeatureTitle: "From first idea to live product — and beyond.",
      servicesFeatureDesc:
        "We handle strategy, design, development, and growth so you can focus on building your business. Every service is connected, every deliverable is intentional.",
      servicesFeatureCta: "Start a project",
      whyUsEyebrow: "Why Ern Web Studio",
      whyUsTitle: "Everything you need. Nothing you don't.",
      whyUsLede: "We build complete digital presences — not just websites.",
      whyUsItem1Title: "Fast & SEO-Ready",
      whyUsItem1Desc: "Optimized loading, semantic HTML, and structured data from day one.",
      whyUsItem2Title: "Fully Responsive",
      whyUsItem2Desc: "Every layout adapts beautifully across phones, tablets, and desktops.",
      whyUsItem3Title: "Conversion-Focused",
      whyUsItem3Desc: "Strategic CTA placement, trust signals, and user flows built to convert.",
      whyUsItem4Title: "Easy to Manage",
      whyUsItem4Desc:
        "Admin panels and CMS integrations so your team can update content independently.",
      whyUsItem5Title: "WhatsApp Integration",
      whyUsItem5Desc:
        "Instant contact via WhatsApp button — a proven conversion boost for Turkish markets.",
      whyUsItem6Title: "Blog & SEO Content",
      whyUsItem6Desc:
        "Built-in blog architecture to publish SEO content and grow organic traffic over time.",
      statsServices: "Services offered",
      statsProjects: "Projects delivered",
      statsSatisfaction: "Client satisfaction",
      statsResponse: "Avg. response time",
      visualCaption: "End-to-end digital solutions — from strategy to launch.",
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
      p1d: "Goals, users, constraints—we align stakeholders and define success metrics together.",
      p2t: "Design",
      p2d: "Wireframes to high-fidelity UI—iterative reviews until the experience feels inevitable.",
      p3t: "Development",
      p3d: "Clean code, staging previews, and QA—shipping in milestones you can demo internally.",
      p4t: "Launch",
      p4d: "Performance checks, analytics, handover docs—and optional retainers for what comes next.",
      testEyebrow: "Clients",
      testTitle: "What partners say",
      t1q:
        "“Ern Web Studio shipped our marketing site ahead of schedule—communication was crisp every week.”",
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
      contactLede: "Tell us about scope, timeline, and budget—we respond within two business days.",
      labelName: "Name",
      labelEmail: "Email",
      labelMessage: "Project details",
      phName: "Your name",
      phEmail: "you@company.com",
      phMessage: "Briefly describe goals and timeline",
      contactSubmit: "Send message",
      contactSuccess: "Message sent!",
      contactCaptchaNote: "Spam protection enabled.",
      contactMessageHelp: "Use up to 750 characters. Keep it clear and specific.",
      formErrorName: "Please enter your name.",
      formErrorEmail: "Please enter a valid email address.",
      formErrorMessage: "Please add a short project message.",
      formErrorMessageLong: "Your message is too long. Please keep it under 750 characters.",
      formErrorMessageUnsafe: "Your message contains unsafe content. Please remove code-like snippets.",
      formErrorSpam: "Your submission looks automated. Please try again in a moment.",
      formErrorCaptcha: "Please complete the spam protection check.",
      formErrorGeneric: "Please review the highlighted fields and try again.",
      formErrorSubmit: "We could not send your message right now. Please try again.",
      imageFallback: "Visual unavailable right now.",
      sectionUnavailable: "This section is temporarily unavailable.",
      navTargetMissing: "Requested section could not be found.",
      footerCopy: "© 2026 Ern Web Studio. All rights reserved.",
      footerTagline: "Meaningful digital experiences.",
      footerContactTitle: "Get in Touch",
      footerLegalTitle: "Legal",
      footerPrivacy: "Privacy Policy",
      footerTerms: "Terms of Use",
      legalPrivacyTitle: "Privacy Policy",
      legalPrivacyControllerTitle: "Veri Sorumlusu / Data Controller",
      legalPrivacyControllerBody:
        "Ern Web Studio acts as the data controller and manages your requests via ernwebstudio@gmail.com.",
      legalPrivacyDataTitle: "Hangi Verileri Topluyoruz? / What Data Do We Collect?",
      legalPrivacyDataBody:
        "We collect only the information you provide through the contact form, such as name, email address, and message content.",
      legalPrivacyUsageTitle: "Veriler Nasıl Kullanılıyor? / How Is Data Used?",
      legalPrivacyUsageBody:
        "Data is used only to respond to your inquiry, maintain project communication, and improve service quality; it is never sold to third parties.",
      legalPrivacyCookiesTitle: "Çerezler / Cookies",
      legalPrivacyCookiesBody:
        "The site may use session and preference cookies (such as theme and language). No tracking or advertising cookies are used.",
      legalPrivacyRightsTitle: "Kullanıcı Hakları / User Rights",
      legalPrivacyRightsBody:
        "Under KVKK Article 11, you have rights to access, correct, delete, and object to processing of your personal data.",
      legalPrivacyContactTitle: "İletişim / Contact",
      legalTermsTitle: "Terms of Use",
      legalTermsAcceptanceTitle: "Kabul / Acceptance",
      legalTermsAcceptanceBody: "By using this website, you accept these terms of use.",
      legalTermsScopeTitle: "Hizmet Kapsamı / Scope of Service",
      legalTermsScopeBody:
        "This website is for informational purposes and does not constitute a guarantee of specific outcomes.",
      legalTermsIpTitle: "Fikri Mülkiyet / Intellectual Property",
      legalTermsIpBody:
        "Unless otherwise stated, all text, visual assets, and brand elements on this site belong to Ern Web Studio.",
      legalTermsDisclaimerTitle: "Sorumluluk Reddi / Disclaimer",
      legalTermsDisclaimerBody:
        "The website is provided as-is. Liability is not accepted for downtime, errors, or third-party access issues.",
      legalTermsLawTitle: "Uygulanacak Hukuk / Governing Law",
      legalTermsLawBody: "The laws of the Republic of Turkey apply.",
      legalTermsContactTitle: "İletişim / Contact",
      legalLastUpdatedTitle: "Güncelleme Tarihi / Last Updated",
      legalLastUpdatedBody: "01 May 2026",
      themeToggle: "Toggle color theme",
      sliderPrev: "Previous testimonial",
      sliderNext: "Next testimonial",
      menuTitle: "Menu",
      menuClose: "Close menu"
    },
    tr: {
      metaTitle: "Ern Web Studio — Dijital Ajans",
      metaDescription:
        "Ern Web Studio — Hırslı markalar için modern web siteleri, arayüzler ve özel yazılımlar üretiyoruz.",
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
      heroBadge: "Güvenilir iş ortağı",
      heroFeature1Title: "Piksel kusursuz teslim",
      heroFeature1Sub: "Her detay bilinçli şekilde tasarlanır",
      heroFeature2Title: "Şeffaf süreç",
      heroFeature2Sub: "Net kilometre taşları, sürprizsiz ilerleme",
      heroFeature3Title: "Uzak ve yerel projeler",
      heroFeature3Sub: "İstanbul merkezli, global çalışan ekip",
      heroStat1: "Teslim edilen proje",
      heroStat2: "Müşteri memnuniyeti",
      heroStat3: "Ort. yanıt süresi",
      heroTrust1: "Güvenli iş akışı",
      heroTrust2: "Hızlı teslim",
      heroTrust3: "SEO uyumlu",
      heroTrust4: "Premium tasarım",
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
      svcSeoTitle: "SEO",
      svcSeoDesc:
        "Arama motoru uyumlu mimari, metadata stratejisi ve sıralama odaklı içerik yapısı sunuyoruz.",
      svcMarketingTitle: "Dijital Pazarlama",
      svcMarketingDesc:
        "Kampanyalar, funnel kurguları ve ücretli stratejilerle ilgiyi ölçülebilir sonuca dönüştürüyoruz.",
      svcGraphicTitle: "Grafik Tasarım",
      svcGraphicDesc:
        "Kaliteyi yansıtan marka kimliği, görsel sistemler ve üretime hazır tasarım varlıkları.",
      svcSocialTitle: "Sosyal Medya",
      svcSocialDesc:
        "Önemli platformlarda içerik planlama, topluluk yönetimi ve büyüme stratejileri.",
      svcMobileTitle: "Mobil Uygulamalar",
      svcMobileDesc:
        "Temiz UX, yüksek performans ve sürdürülebilir kod tabanı ile çapraz platform mobil uygulamalar.",
      svcEcommerce2Title: "E-Ticaret Çözümleri",
      svcEcommerce2Desc:
        "Platform seçiminden entegrasyonlara, katalogdan ödeme akışına kadar uçtan uca e-ticaret.",
      servicesFeatureEyebrow: "Tam hizmet dijital stüdyo",
      servicesFeatureTitle: "İlk fikirden canlı ürüne — ve sonrasına.",
      servicesFeatureDesc:
        "Strateji, tasarım, geliştirme ve büyümeyi birlikte ele alıyoruz. Her hizmet bağlantılı, her teslimat amaç odaklıdır.",
      servicesFeatureCta: "Proje başlat",
      whyUsEyebrow: "Neden Ern Web Studio",
      whyUsTitle: "İhtiyacınız olan her şey. Gereksiz hiçbir şey yok.",
      whyUsLede: "Sadece web sitesi değil, bütünsel dijital varlıklar inşa ediyoruz.",
      whyUsItem1Title: "Hızlı ve SEO Hazır",
      whyUsItem1Desc: "İlk günden optimize yükleme, semantik HTML ve yapılandırılmış veri.",
      whyUsItem2Title: "Tam Duyarlı Tasarım",
      whyUsItem2Desc: "Her düzen telefon, tablet ve masaüstünde kusursuz uyum sağlar.",
      whyUsItem3Title: "Dönüşüm Odaklı",
      whyUsItem3Desc: "Stratejik CTA yerleşimi, güven sinyalleri ve dönüşüm odaklı kullanıcı akışları.",
      whyUsItem4Title: "Kolay Yönetim",
      whyUsItem4Desc: "Ekibinizin içeriği bağımsız yönetebilmesi için panel ve CMS entegrasyonları.",
      whyUsItem5Title: "WhatsApp Entegrasyonu",
      whyUsItem5Desc: "WhatsApp ile anlık iletişim, Türkiye pazarında kanıtlı bir dönüşüm artışı sağlar.",
      whyUsItem6Title: "Blog ve SEO İçeriği",
      whyUsItem6Desc:
        "Organik trafiği büyütmek için SEO odaklı içerik yayınlayabileceğiniz blog altyapısı.",
      statsServices: "Sunulan hizmet",
      statsProjects: "Teslim edilen proje",
      statsSatisfaction: "Müşteri memnuniyeti",
      statsResponse: "Ort. yanıt süresi",
      visualCaption: "Stratejiden yayına, uçtan uca dijital çözümler.",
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
      p1d: "Hedefler, kullanıcılar, kısıtlar—paydaşları hizalar ve başarı ölçütlerini birlikte tanımlarız.",
      p2t: "Tasarım",
      p2d: "Tel kafesden üst düzey arayüze—deneyim kaçınılmaz hissedilene kadar iteratif geri bildirim.",
      p3t: "Geliştirme",
      p3d: "Temiz kod, staging önizlemeleri ve QA—içeride demo edebileceğiniz kilometre taşlarıyla teslim.",
      p4t: "Yayın",
      p4d: "Performans kontrolleri, analitik, devretme dokümanları—ve sonrası için isteğe bağlı bakım.",
      testEyebrow: "Müşteriler",
      testTitle: "İş ortakları ne diyor",
      t1q: "“Ern Web Studio pazarlama sitemizi takvimi önden yayına aldı—her hafta iletişim çok netti.”",
      t1n: "Sarah Chen",
      t1r: "Pazarlama VP · Atlas Banking",
      t2q: "“Marka kılavuzumuzu günlük operasyonu yönetebileceğimiz bir vitrine çevirdiler.”",
      t2n: "James Miller",
      t2r: "Kurucu · North Supply Co.",
      t3q: "“Hasta portalımız sonunda güven veriyor—erişilebilirlik ve performans şartsızdı; teslim ettiler.”",
      t3n: "Dr. Elena Ruiz",
      t3r: "Klinik Direktörü · Vita Health",
      contactTitle: "Projenize Başlayın",
      contactLede: "Kapsam, zaman çizelgesi ve bütçeyi yazın—iki iş günü içinde dönüş yapıyoruz.",
      labelName: "Ad Soyad",
      labelEmail: "E-posta",
      labelMessage: "Proje detayları",
      phName: "Adınız",
      phEmail: "siz@sirket.com",
      phMessage: "Hedefleri ve zaman çizelgesini kısaca anlatın",
      contactSubmit: "Gönder",
      contactSuccess: "Mesaj gönderildi!",
      contactCaptchaNote: "Spam koruması aktiftir.",
      contactMessageHelp: "750 karaktere kadar yazabilirsiniz. Net ve anlaşılır olmasına dikkat edin.",
      formErrorName: "Lütfen adınızı girin.",
      formErrorEmail: "Lütfen geçerli bir e-posta adresi girin.",
      formErrorMessage: "Lütfen proje mesajınızı ekleyin.",
      formErrorMessageLong: "Mesaj çok uzun. Lütfen 750 karakterin altında tutun.",
      formErrorMessageUnsafe: "Mesajınız güvenli olmayan içerik içeriyor. Lütfen kod benzeri parçaları kaldırın.",
      formErrorSpam: "Gönderiminiz otomatik görünüyor. Lütfen kısa bir süre sonra tekrar deneyin.",
      formErrorCaptcha: "Lütfen spam korumasını doğrulayın.",
      formErrorGeneric: "Lütfen vurgulanan alanları kontrol edip tekrar deneyin.",
      formErrorSubmit: "Mesaj şu anda gönderilemedi. Lütfen tekrar deneyin.",
      imageFallback: "Görsel şu anda kullanılamıyor.",
      sectionUnavailable: "Bu bölüm geçici olarak kullanılamıyor.",
      navTargetMissing: "İstenen bölüm bulunamadı.",
      footerCopy: "© 2026 Ern Web Studio. Tüm hakları saklıdır.",
      footerTagline: "Anlamlı dijital deneyimler.",
      footerContactTitle: "İletişime Geçin",
      footerLegalTitle: "Yasal",
      footerPrivacy: "Gizlilik Politikası",
      footerTerms: "Kullanım Koşulları",
      legalPrivacyTitle: "Gizlilik Politikası",
      legalPrivacyControllerTitle: "Veri Sorumlusu / Data Controller",
      legalPrivacyControllerBody:
        "Ern Web Studio veri sorumlusu olarak taleplerinizi ernwebstudio@gmail.com adresi üzerinden yönetir.",
      legalPrivacyDataTitle: "Hangi Verileri Topluyoruz? / What Data Do We Collect?",
      legalPrivacyDataBody:
        "İletişim formu üzerinden yalnızca sizin sağladığınız ad-soyad, e-posta adresi ve mesaj içeriği verilerini toplarız.",
      legalPrivacyUsageTitle: "Veriler Nasıl Kullanılıyor? / How Is Data Used?",
      legalPrivacyUsageBody:
        "Veriler yalnızca talebinize dönüş yapmak, iletişim sürecini yönetmek ve hizmet kalitesini sürdürmek için kullanılır; üçüncü taraflara satılmaz.",
      legalPrivacyCookiesTitle: "Çerezler / Cookies",
      legalPrivacyCookiesBody:
        "Sitede oturum ve tercih çerezleri kullanılabilir (tema ve dil tercihi gibi). Takip veya reklam çerezi kullanılmaz.",
      legalPrivacyRightsTitle: "Kullanıcı Hakları / User Rights",
      legalPrivacyRightsBody:
        "KVKK Madde 11 kapsamında verilerinize erişim, düzeltme, silme ve işlemeye itiraz etme haklarına sahipsiniz.",
      legalPrivacyContactTitle: "İletişim / Contact",
      legalTermsTitle: "Kullanım Koşulları",
      legalTermsAcceptanceTitle: "Kabul / Acceptance",
      legalTermsAcceptanceBody: "Bu web sitesini kullanarak bu kullanım koşullarını kabul etmiş sayılırsınız.",
      legalTermsScopeTitle: "Hizmet Kapsamı / Scope of Service",
      legalTermsScopeBody: "Site bilgilendirme amaçlıdır; belirli sonuçlara dair garanti vermez.",
      legalTermsIpTitle: "Fikri Mülkiyet / Intellectual Property",
      legalTermsIpBody:
        "Aksi belirtilmedikçe sitedeki tüm içerikler ve marka öğeleri Ern Web Studio’ya aittir.",
      legalTermsDisclaimerTitle: "Sorumluluk Reddi / Disclaimer",
      legalTermsDisclaimerBody:
        "Site mevcut haliyle sunulur; kesinti, hata veya üçüncü taraf erişim sorunlarından sorumluluk kabul edilmez.",
      legalTermsLawTitle: "Uygulanacak Hukuk / Governing Law",
      legalTermsLawBody: "Türkiye Cumhuriyeti hukuku uygulanır.",
      legalTermsContactTitle: "İletişim / Contact",
      legalLastUpdatedTitle: "Güncelleme Tarihi / Last Updated",
      legalLastUpdatedBody: "01 May 2026",
      themeToggle: "Renk temasını değiştir",
      sliderPrev: "Önceki referans",
      sliderNext: "Sonraki referans",
      menuTitle: "Menü",
      menuClose: "Menüyü kapat"
    }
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
    "hero.badge": "heroBadge",
    "hero.feature1.title": "heroFeature1Title",
    "hero.feature1.sub": "heroFeature1Sub",
    "hero.feature2.title": "heroFeature2Title",
    "hero.feature2.sub": "heroFeature2Sub",
    "hero.feature3.title": "heroFeature3Title",
    "hero.feature3.sub": "heroFeature3Sub",
    "hero.stat1": "heroStat1",
    "hero.stat2": "heroStat2",
    "hero.stat3": "heroStat3",
    "hero.trust1": "heroTrust1",
    "hero.trust2": "heroTrust2",
    "hero.trust3": "heroTrust3",
    "hero.trust4": "heroTrust4",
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
    "services.seo.title": "svcSeoTitle",
    "services.seo.desc": "svcSeoDesc",
    "services.marketing.title": "svcMarketingTitle",
    "services.marketing.desc": "svcMarketingDesc",
    "services.graphic.title": "svcGraphicTitle",
    "services.graphic.desc": "svcGraphicDesc",
    "services.social.title": "svcSocialTitle",
    "services.social.desc": "svcSocialDesc",
    "services.mobile.title": "svcMobileTitle",
    "services.mobile.desc": "svcMobileDesc",
    "services.ecommerce.title": "svcEcommerce2Title",
    "services.ecommerce.desc": "svcEcommerce2Desc",
    "services.feature.eyebrow": "servicesFeatureEyebrow",
    "services.feature.title": "servicesFeatureTitle",
    "services.feature.desc": "servicesFeatureDesc",
    "services.feature.cta": "servicesFeatureCta",
    "whyus.eyebrow": "whyUsEyebrow",
    "whyus.title": "whyUsTitle",
    "whyus.lede": "whyUsLede",
    "whyus.item1.title": "whyUsItem1Title",
    "whyus.item1.desc": "whyUsItem1Desc",
    "whyus.item2.title": "whyUsItem2Title",
    "whyus.item2.desc": "whyUsItem2Desc",
    "whyus.item3.title": "whyUsItem3Title",
    "whyus.item3.desc": "whyUsItem3Desc",
    "whyus.item4.title": "whyUsItem4Title",
    "whyus.item4.desc": "whyUsItem4Desc",
    "whyus.item5.title": "whyUsItem5Title",
    "whyus.item5.desc": "whyUsItem5Desc",
    "whyus.item6.title": "whyUsItem6Title",
    "whyus.item6.desc": "whyUsItem6Desc",
    "stats.services": "statsServices",
    "stats.projects": "statsProjects",
    "stats.satisfaction": "statsSatisfaction",
    "stats.response": "statsResponse",
    "visual.caption": "visualCaption",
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
    "contact.messageHelp": "contactMessageHelp",
    "contact.submit": "contactSubmit",
    "contact.captchaNote": "contactCaptchaNote",
    "error.form.name": "formErrorName",
    "error.form.email": "formErrorEmail",
    "error.form.message": "formErrorMessage",
    "error.form.messageLong": "formErrorMessageLong",
    "error.form.messageUnsafe": "formErrorMessageUnsafe",
    "error.form.spam": "formErrorSpam",
    "error.form.captcha": "formErrorCaptcha",
    "error.form.generic": "formErrorGeneric",
    "error.form.submit": "formErrorSubmit",
    "error.image.fallback": "imageFallback",
    "error.section.unavailable": "sectionUnavailable",
    "error.nav.targetMissing": "navTargetMissing",
    "footer.copy": "footerCopy",
    "footer.tagline": "footerTagline",
    "footer.contactTitle": "footerContactTitle",
    "footer.legalTitle": "footerLegalTitle",
    "footer.privacy": "footerPrivacy",
    "footer.terms": "footerTerms",
    "legal.privacy.title": "legalPrivacyTitle",
    "legal.privacy.controllerTitle": "legalPrivacyControllerTitle",
    "legal.privacy.controllerBody": "legalPrivacyControllerBody",
    "legal.privacy.dataTitle": "legalPrivacyDataTitle",
    "legal.privacy.dataBody": "legalPrivacyDataBody",
    "legal.privacy.usageTitle": "legalPrivacyUsageTitle",
    "legal.privacy.usageBody": "legalPrivacyUsageBody",
    "legal.privacy.cookiesTitle": "legalPrivacyCookiesTitle",
    "legal.privacy.cookiesBody": "legalPrivacyCookiesBody",
    "legal.privacy.rightsTitle": "legalPrivacyRightsTitle",
    "legal.privacy.rightsBody": "legalPrivacyRightsBody",
    "legal.privacy.contactTitle": "legalPrivacyContactTitle",
    "legal.terms.title": "legalTermsTitle",
    "legal.terms.acceptanceTitle": "legalTermsAcceptanceTitle",
    "legal.terms.acceptanceBody": "legalTermsAcceptanceBody",
    "legal.terms.scopeTitle": "legalTermsScopeTitle",
    "legal.terms.scopeBody": "legalTermsScopeBody",
    "legal.terms.ipTitle": "legalTermsIpTitle",
    "legal.terms.ipBody": "legalTermsIpBody",
    "legal.terms.disclaimerTitle": "legalTermsDisclaimerTitle",
    "legal.terms.disclaimerBody": "legalTermsDisclaimerBody",
    "legal.terms.lawTitle": "legalTermsLawTitle",
    "legal.terms.lawBody": "legalTermsLawBody",
    "legal.terms.contactTitle": "legalTermsContactTitle",
    "legal.lastUpdatedTitle": "legalLastUpdatedTitle",
    "legal.lastUpdatedBody": "legalLastUpdatedBody",
    "theme.toggle": "themeToggle",
    "menu.title": "menuTitle"
  };

  function getString(lang, keyId) {
    var pack = translations[lang];
    if (!pack || !Object.prototype.hasOwnProperty.call(pack, keyId)) return null;
    return pack[keyId];
  }

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function debounce(fn, wait) {
    var timer;
    return function () {
      if (timer) clearTimeout(timer);
      timer = window.setTimeout(fn, wait);
    };
  }

  function getStoredTheme() {
    try {
      var v = localStorage.getItem(STORAGE_THEME);
      if (v === "dark" || v === "light") return v;
    } catch (e) {}
    return "light";
  }

  function setTheme(mode) {
    docEl.setAttribute("data-theme", mode);
    try {
      localStorage.setItem(STORAGE_THEME, mode);
    } catch (e) {}
  }

  function toggleTheme() {
    var next = docEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    setTheme(next);
  }

  function getLang() {
    var fromDoc = docEl.getAttribute("lang");
    if (fromDoc === "tr" || fromDoc === "en") return fromDoc;
    try {
      var fromStorage = localStorage.getItem(STORAGE_LANG);
      if (fromStorage === "tr" || fromStorage === "en") return fromStorage;
    } catch (e) {}
    return "en";
  }

  function syncLangButtons(activeLang) {
    langButtons.forEach(function (btn) {
      var match = btn.getAttribute("data-lang") === activeLang;
      btn.classList.toggle("is-active", match);
      btn.setAttribute("aria-pressed", match ? "true" : "false");
    });
  }

  function applyTranslations(lang) {
    var writes = [];
    var i18nNodes = document.querySelectorAll("[data-i18n]");
    var placeholderNodes = document.querySelectorAll("[data-i18n-placeholder]");
    var title = getString(lang, "metaTitle");
    var description = getString(lang, "metaDescription");
    if (title !== null) writes.push(function () { document.title = title; });
    if (description !== null && metaDesc) writes.push(function () { metaDesc.setAttribute("content", description); });

    i18nNodes.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (!key) return;

      var testimonialMatch = /^testimonial(\d)\.(quote|name|role)$/.exec(key);
      if (testimonialMatch) {
        var tmap = KEY_MAP["testimonial" + testimonialMatch[1]];
        var tid = tmap && tmap[testimonialMatch[2]];
        var tval = tid ? getString(lang, tid) : null;
        if (tval !== null) writes.push(function () { el.textContent = tval; });
        return;
      }

      var keyId = KEY_MAP[key];
      if (typeof keyId !== "string") return;
      var value = getString(lang, keyId);
      if (value !== null) writes.push(function () { el.textContent = value; });
    });

    placeholderNodes.forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      var keyId = KEY_MAP[key];
      if (typeof keyId !== "string") return;
      var value = getString(lang, keyId);
      if (value !== null) writes.push(function () { el.setAttribute("placeholder", value); });
    });

    var themeLabel = getString(lang, "themeToggle");
    if (themeLabel !== null) {
      themeToggles.forEach(function (btn) {
        writes.push(function () { btn.setAttribute("aria-label", themeLabel); });
      });
    }

    var prevLabel = getString(lang, "sliderPrev");
    var nextLabel = getString(lang, "sliderNext");
    var closeLabel = getString(lang, "menuClose");
    if (sliderPrev && prevLabel !== null) writes.push(function () { sliderPrev.setAttribute("aria-label", prevLabel); });
    if (sliderNext && nextLabel !== null) writes.push(function () { sliderNext.setAttribute("aria-label", nextLabel); });
    if (menuCloseBtn && closeLabel !== null) writes.push(function () { menuCloseBtn.setAttribute("aria-label", closeLabel); });

    window.requestAnimationFrame(function () {
      for (var i = 0; i < writes.length; i++) writes[i]();
    });
  }

  function setLang(lang) {
    if (lang !== "en" && lang !== "tr") return;
    docEl.setAttribute("lang", lang);
    try {
      localStorage.setItem(STORAGE_LANG, lang);
    } catch (e) {}
    syncLangButtons(lang);
    applyTranslations(lang);
  }

  function initTheme() {
    setTheme(getStoredTheme());
    themeToggles.forEach(function (btn) {
      btn.addEventListener("click", toggleTheme);
    });
  }

  function initLangSwitch() {
    var lang = getLang();
    syncLangButtons(lang);
    applyTranslations(lang);
    langButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-lang");
        if (target === "en" || target === "tr") setLang(target);
      });
    });
  }

  function initNav() {
    if (!nav) return;
    function onScroll() {
      nav.setAttribute("data-scrolled", window.scrollY > 12 ? "true" : "false");
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    var sectionMap = navLinks
      .map(function (link) {
        var id = (link.getAttribute("href") || "").slice(1);
        var section = id ? document.getElementById(id) : null;
        return section ? { link: link, section: section } : null;
      })
      .filter(Boolean);

    if (!sectionMap.length || typeof IntersectionObserver !== "function") return;

    var activeId = "";
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) activeId = entry.target.id;
        });
        navLinks.forEach(function (link) {
          var isActive = link.getAttribute("href") === "#" + activeId;
          link.classList.toggle("is-active", isActive);
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    sectionMap.forEach(function (item) { observer.observe(item.section); });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function (e) {
        var targetId = (link.getAttribute("href") || "").slice(1);
        if (!targetId) return;
        if (!document.getElementById(targetId)) {
          e.preventDefault();
          notify(getString(getLang(), "navTargetMissing") || "Requested section could not be found.");
        }
      });
    });
  }

  function initMobileMenu() {
    if (!menuToggle || !nav) return;

    function setOpen(open) {
      nav.classList.toggle("nav--mobile-open", open);
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
      body.classList.toggle("nav-menu-open", open);
      body.style.overflow = open ? "hidden" : "";
    }

    menuToggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("nav--mobile-open"));
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 768px)").matches) setOpen(false);
      });
    });

    window.addEventListener("resize", debounce(function () {
      if (window.matchMedia("(min-width: 769px)").matches) setOpen(false);
    }, 50), { passive: true });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("nav--mobile-open")) setOpen(false);
    });

    setOpen(false);
  }

  function initQuoteSlider() {
    if (!sliderRoot || !sliderViewport || !sliderTrack || !sliderPrev || !sliderNext || !sliderDotsWrap) return;

    var slides = sliderTrack.querySelectorAll(".quote-slider__slide");
    var count = slides.length;
    if (!count) return;

    var index = 0;
    var dots = [];
    var timer = null;
    var startX = 0;

    function slideWidth() {
      return sliderViewport.getBoundingClientRect().width;
    }

    function go(i) {
      index = (i + count) % count;
      sliderTrack.style.transform = "translateX(" + (-index * slideWidth()) + "px)";
      dots.forEach(function (dot, j) {
        var active = j === index;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-pressed", active ? "true" : "false");
      });
    }

    for (var i = 0; i < count; i++) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "quote-slider__dot";
      dot.setAttribute("role", "button");
      dot.setAttribute("aria-label", "Go to testimonial " + (i + 1));
      dot.setAttribute("aria-pressed", "false");
      (function (dotIndex) {
        dot.addEventListener("click", function () {
          go(dotIndex);
          restartTimer();
        });
      })(i);
      sliderDotsWrap.appendChild(dot);
      dots.push(dot);
    }

    function stopTimer() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function restartTimer() {
      stopTimer();
      if (prefersReducedMotion() || document.hidden) return;
      timer = window.setInterval(function () { go(index + 1); }, 7000);
    }

    sliderPrev.addEventListener("click", function () {
      go(index - 1);
      restartTimer();
    });
    sliderNext.addEventListener("click", function () {
      go(index + 1);
      restartTimer();
    });

    sliderViewport.addEventListener("touchstart", function (e) {
      startX = e.changedTouches[0].clientX;
    }, { passive: true });

    sliderViewport.addEventListener("touchend", function (e) {
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) < 40) return;
      if (dx < 0) go(index + 1);
      else go(index - 1);
      restartTimer();
    }, { passive: true });

    window.addEventListener("resize", debounce(function () { go(index); }, 50), { passive: true });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stopTimer();
      else restartTimer();
    });

    go(0);
    restartTimer();
  }

  function initContactForm() {
    if (!contactForm) return;
    var labels = contactForm.querySelectorAll(".contact__label");
    var nameInput = contactForm.querySelector('input[name="name"]');
    var emailInput = contactForm.querySelector('input[name="email"]');
    var messageInput = contactForm.querySelector('textarea[name="message"]');
    var messageCounter = contactForm.querySelector("[data-message-counter]");
    var honeypotInput = contactForm.querySelector('input[name="website"]');
    var captchaBox = contactForm.querySelector(".g-recaptcha");
    var formStartTs = Date.now();

    function setError(input, hasError) {
      if (!input) return;
      var label = input.closest(".contact__label");
      if (!label) return;
      label.classList.toggle("is-error", hasError);
      input.setAttribute("aria-invalid", hasError ? "true" : "false");
    }

    function sanitize(input) {
      if (!input) return "";
      var max = parseInt(input.getAttribute("maxlength") || "0", 10);
      var value = (input.value || "").trim();
      if (max > 0) value = value.slice(0, max);
      input.value = value;
      return value;
    }

    function normalizeMessage(value) {
      return (value || "")
        .replace(/\r\n?/g, "\n")
        .replace(/[\u200B-\u200D\uFEFF]/g, "")
        .replace(/[^\S\n]{2,}/g, " ")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
    }

    function updateMessageCounter() {
      if (!messageInput || !messageCounter) return;
      var len = (messageInput.value || "").length;
      messageCounter.textContent = len + " / " + MESSAGE_LIMIT;
      messageCounter.classList.toggle("is-warn", len >= Math.floor(MESSAGE_LIMIT * 0.85) && len < MESSAGE_LIMIT);
      messageCounter.classList.toggle("is-danger", len >= Math.floor(MESSAGE_LIMIT * 0.95));
    }

    if (messageInput) {
      messageInput.setAttribute("maxlength", String(MESSAGE_LIMIT));
      messageInput.addEventListener("input", function () {
        if ((messageInput.value || "").length > MESSAGE_LIMIT) {
          messageInput.value = messageInput.value.slice(0, MESSAGE_LIMIT);
        }
        updateMessageCounter();
      });
      updateMessageCounter();
    }

    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      labels.forEach(function (label) { label.classList.remove("is-error"); });

      var nameValue = sanitize(nameInput);
      var emailValue = sanitize(emailInput);
      var messageValue = normalizeMessage(sanitize(messageInput));
      if (messageInput) messageInput.value = messageValue;
      updateMessageCounter();

      var hasError = false;
      var firstError = null;
      if (!nameValue) {
        setError(nameInput, true);
        hasError = true;
        if (!firstError) firstError = getString(getLang(), "formErrorName");
      }
      if (!emailValue || !EMAIL_RE.test(emailValue)) {
        setError(emailInput, true);
        hasError = true;
        if (!firstError) firstError = getString(getLang(), "formErrorEmail");
      }
      if (!messageValue) {
        setError(messageInput, true);
        hasError = true;
        if (!firstError) firstError = getString(getLang(), "formErrorMessage");
      }
      if (messageValue.length > MESSAGE_LIMIT) {
        setError(messageInput, true);
        hasError = true;
        if (!firstError) firstError = getString(getLang(), "formErrorMessageLong");
      }
      if (SUSPICIOUS_RE.test(messageValue)) {
        setError(messageInput, true);
        hasError = true;
        if (!firstError) firstError = getString(getLang(), "formErrorMessageUnsafe");
      }
      if ((Date.now() - formStartTs) < 1600 || (honeypotInput && (honeypotInput.value || "").trim() !== "")) {
        hasError = true;
        if (!firstError) firstError = getString(getLang(), "formErrorSpam");
      }
      if (captchaBox && window.grecaptcha && typeof window.grecaptcha.getResponse === "function") {
        if (!window.grecaptcha.getResponse()) {
          hasError = true;
          if (!firstError) firstError = getString(getLang(), "formErrorCaptcha");
        }
      }

      if (contactStatus) {
        contactStatus.hidden = false;
        contactStatus.classList.toggle("is-error", hasError);
        if (!hasError) {
          var text = getString(getLang(), "contactSuccess") || "Message sent!";
          contactStatus.textContent = text;
        } else {
          contactStatus.textContent = firstError || getString(getLang(), "formErrorGeneric") || "Please review the highlighted fields and try again.";
        }
      }

      if (!hasError) contactForm.reset();
      if (!hasError && captchaBox && window.grecaptcha && typeof window.grecaptcha.reset === "function") {
        window.grecaptcha.reset();
      }
      if (!hasError) formStartTs = Date.now();
      updateMessageCounter();
    });
  }

  function initImageResilience() {
    var images = document.querySelectorAll("img");
    images.forEach(function (img) {
      if (!img.getAttribute("decoding")) img.setAttribute("decoding", "async");
      if (!img.getAttribute("loading")) img.setAttribute("loading", "lazy");
      function onFail() {
        if (img.dataset.fallbackApplied === "true") return;
        img.dataset.fallbackApplied = "true";
        var holder = document.createElement("div");
        holder.className = "image-fallback";
        holder.textContent = getString(getLang(), "imageFallback") || "Visual unavailable right now.";
        img.style.display = "none";
        if (img.parentNode) img.parentNode.appendChild(holder);
      }
      if (!img.complete) {
        img.addEventListener("error", onFail, { once: true });
      } else if (img.naturalWidth === 0) {
        onFail();
      }
    });
  }

  function initSectionSafety() {
    [
      ".services__grid",
      ".portfolio__grid",
      ".value-prop__grid",
      ".stats-bar__grid"
    ].forEach(function (selector) {
      var block = document.querySelector(selector);
      if (!block || block.children.length > 0) return;
      var fallback = document.createElement("div");
      fallback.className = "ui-fallback-card";
      fallback.textContent = getString(getLang(), "sectionUnavailable") || "This section is temporarily unavailable.";
      block.appendChild(fallback);
    });
  }

  function notify(message) {
    if (!siteStatus || !message) return;
    siteStatus.hidden = false;
    siteStatus.textContent = message;
    window.clearTimeout(notify._timer);
    notify._timer = window.setTimeout(function () {
      siteStatus.hidden = true;
      siteStatus.textContent = "";
    }, 2800);
  }

  function initReveal() {
    if (prefersReducedMotion()) {
      document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    var nodes = document.querySelectorAll(
      ".hero .hero__grid > *, .stats-bar__item, .section .section__header, .services__grid > *, .services__feature-row, .value-prop__item, .visual-break__inner, .portfolio__card, .process__step, .quote-slider, .contact__card"
    );
    nodes.forEach(function (el, i) {
      el.classList.add("reveal");
      el.style.transitionDelay = Math.min(i * 35, 380) + "ms";
    });

    if (typeof IntersectionObserver !== "function") {
      nodes.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });

    nodes.forEach(function (el) { io.observe(el); });
  }

  function boot() {
    initTheme();
    initLangSwitch();
    initNav();
    initMobileMenu();
    initReveal();
    initQuoteSlider();
    initContactForm();
    initImageResilience();
    initSectionSafety();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
