// script.js — Dental Clinic Multilingual & Animated

// 1. الترجمات لجميع اللغات
const translations = {
  en: {
    doc_title: "Dental Clinic London — Expert Care for Brighter Smiles",
    nav_home: "Home", nav_about: "About", nav_procedures: "Procedures", nav_reviews: "Reviews", nav_contact: "Contact",
    btn_get_appointment: "Get Appointment",
    hero_eyebrow: "Your Oral Health Matters to Us",
    hero_title_em: "Brighter Smile", hero_title_rest: "from London's Best Dentists",
    hero_sub: "Award-winning care delivered with compassion. From routine check-ups to full smile makeovers — we've got you covered.",
    hero_btn_book: "Book Free Consultation", hero_btn_call: "Call Us Now",
    book_card_title: "Book a Free Consultation", form_fname: "First Name", form_lname: "Last Name",
    form_phone: "Phone Number", form_email: "Email Address", form_message: "Message", form_optional: "(optional)",
    form_submit_btn: "Book Now", form_success: "✓ Request Sent!",
    about_badge_text: "Years of<br>Expert Care", about_tag: "About Us", about_title: "Committed to Dental Excellence",
    about_p1: "We believe a healthy smile transforms lives. Our award-winning dentists blend cutting-edge technology with a gentle, patient-first approach — so every visit feels comfortable and every result exceeds expectations.",
    about_p2: "From preventive care and cosmetic procedures to full-mouth rehabilitation, we build personalised treatment plans tailored to your unique goals.",
    feat_1: "Advanced digital X-rays", feat_2: "Pain-free anaesthesia", feat_3: "Same-day emergency care",
    feat_4: "Flexible payment plans", feat_5: "CQC registered clinic", feat_6: "5-star patient reviews",
    about_cta: "Book an Appointment",
    cta_band_title: "Call Us Today for a Free Consultation",
    cta_band_sub: "Our friendly team is ready to help you take the first step toward a healthier, more confident smile.",
    stat_1: "Years of Trusted<br>Dental Care", stat_2: "Patient Satisfaction<br>Rating", stat_3: "Happy Patients<br>Treated",
    services_tag: "Our Services", services_title: "Our Procedures",
    services_sub: "A comprehensive range of treatments to keep your smile healthy, beautiful, and full of confidence.",
    proc_1_title: "Dental Implants", proc_1_desc: "Permanent, natural-looking replacements for missing teeth that restore full function and confidence.",
    proc_2_title: "Teeth Whitening", proc_2_desc: "Professional-grade whitening that brightens your smile up to 8 shades in a single comfortable session.",
    proc_3_title: "Invisalign Braces", proc_3_desc: "Discreet, removable aligners that straighten teeth without the hassle of traditional metal braces.",
    proc_4_title: "Porcelain Veneers", proc_4_desc: "Ultra-thin ceramic shells bonded to teeth to perfect their shape, colour, and alignment instantly.",
    proc_5_title: "Root Canal Therapy", proc_5_desc: "Gentle treatment to save infected teeth and relieve pain — often completed in a single visit.",
    proc_6_title: "Emergency Dental Care", proc_6_desc: "Same-day appointments for urgent issues — because dental pain should never have to wait.",
    reviews_tag: "Testimonials", reviews_title: "Happy Patient Stories",
    reviews_sub: "Don't just take our word for it — hear from patients whose smiles we've transformed.",
    rev_1_role: "Dental Implants Patient",
    rev_1_text: `"I was terrified of the procedure, but the team made me feel completely at ease. The result is incredible — my smile looks totally natural and I can eat anything again. Best decision I ever made. I can't recommend this clinic enough."`,
    rev_2_role: "Teeth Whitening Patient",
    rev_2_text: `"Came in for whitening and left with a smile I'm genuinely proud of. The staff were warm, professional, and made the whole experience enjoyable. I've already booked my next appointment!"`,
    rev_3_role: "Invisalign Patient",
    rev_3_text: `"After years of hiding my smile, Invisalign changed everything. Clear advice, zero pressure, brilliant results. My confidence is completely transformed — I wish I'd done it sooner."`,
    reviews_read_more: "Read more reviews on",
    find_us_tag: "Find Us", find_us_title: "Get a Dazzling Smile at the Best Price",
    find_us_sub: "Conveniently located in Camberwell, London. Free parking available. Fully wheelchair accessible.",
    footer_about: "London's trusted dental clinic delivering exceptional care for over 18 years. Your smile is our mission.",
    footer_col1_title: "Quick Links", footer_col2_title: "Services", footer_col3_title: "Contact",
    footer_book: "Book Appointment", footer_address: "117 Crown Street, Camberwell, London, UK",
    footer_hours: "Mon–Fri: 09:00–19:00<br>Sat–Sun: 10:00–14:00", footer_rights: "All rights reserved.", footer_designed: "Designed with care for your smile."
  },
  ar: {
    doc_title: "عيادة طب الأسنان — رعاية متميزة لابتسامة أكثر إشراقاً",
    nav_home: "الرئيسية", nav_about: "من نحن", nav_procedures: "خدماتنا", nav_reviews: "التقييمات", nav_contact: "اتصل بنا",
    btn_get_appointment: "احجز موعداً",
    hero_eyebrow: "صحة فمك تهمنا دائماً",
    hero_title_em: "ابتسامة أكثر إشراقاً", hero_title_rest: "من أفضل أطباء الأسنان",
    hero_sub: "رعاية حائزة على جوائز تقدم بكل حب. من الفحوصات الروتينية إلى التجميل الكامل للابتسامة — نحن هنا لمساعدتك.",
    hero_btn_book: "احجز استشارة مجانية", hero_btn_call: "اتصل بنا الآن",
    book_card_title: "احجز استشارة مجانية", form_fname: "الاسم الأول", form_lname: "الاسم الأخير",
    form_phone: "رقم الهاتف", form_email: "البريد الإلكتروني", form_message: "الرسالة", form_optional: "(اختياري)",
    form_submit_btn: "احجز الآن", form_success: "✓ تم إرسال الطلب!",
    about_badge_text: "عاماً من<br>الرعاية المتميزة", about_tag: "من نحن", about_title: "ملتزمون بتميز طب الأسنان",
    about_p1: "نحن نؤمن بأن الابتسامة الصحية تغير الحياة. يجمع أطباؤنا بين التقنيات المتطورة والأسلوب اللطيف المرتكز على راحة المريض — لتشعر بالراحة في كل زيارة.",
    about_p2: "من الرعاية الوقائية والإجراءات التجميلية إلى إعادة تأهيل الفم بالكامل، نضع خطط علاج مخصصة تناسب أهدافك الفريدة.",
    feat_1: "الأشعة الرقمية المتقدمة", feat_2: "تخدير بدون ألم تماماً", feat_3: "رعاية طارئة في نفس اليوم",
    feat_4: "خطط دفع مرنة وميسرة", feat_5: "عيادة مسجلة ومعتمدة رسمياً", feat_6: "تقييم 5 نجوم من المرضى",
    about_cta: "احجز موعداً الآن",
    cta_band_title: "اتصل بنا اليوم للحصول على استشارة مجانية",
    cta_band_sub: "فريقنا الودود مستعد لمساعدتك في اتخاذ الخطوة الأولى نحو ابتسامة صحية وأكثر ثقة.",
    stat_1: "عاماً من الرعاية<br>الطبية الموثوقة", stat_2: "معدل رضا<br>المرضى العالي", stat_3: "مريض سعيد<br>تم علاجه",
    services_tag: "خدماتنا", services_title: "إجراءاتنا الطبية",
    services_sub: "مجموعة شاملة من العلاجات للحفاظ على أسنانك صحية، جميلة، ومليئة بالثقة.",
    proc_1_title: "زراعة الأسنان", proc_1_desc: "بدائل دائمة وذات مظهر طبيعي للأسنان المفقودة تستعيد الوظيفة الكاملة والثقة.",
    proc_2_title: "تبييض الأسنان", proc_2_desc: "تبييض احترافي يفتّح ابتسامتك حتى 8 درجات في جلسة واحدة مريحة وسريعة.",
    proc_3_title: "تقويم إنفزلاين الشفاف", proc_3_desc: "قوالب شفافة ومتحركة تقوّم الأسنان بدون إزعاج التقويم المعدني التقليدي.",
    proc_4_title: "قشور البورسلين (الفينير)", proc_4_desc: "عدسات سيراميك رقيقة جداً تلتصق بالأسنان لتحسين شكلها ولونها على الفور.",
    proc_5_title: "علاج عصب الأسنان", proc_5_desc: "علاج لطيف لإنقاذ الأسنان المصابة وتخفيف الألم — غالباً في زيارة واحدة.",
    proc_6_title: "رعاية الأسنان الطارئة", proc_6_desc: "مواعيد في نفس اليوم للحالات العاجلة — لأن آلام الأسنان لا يجب أن تنتظر.",
    reviews_tag: "آراء المرضى", reviews_title: "قصص نجاح مرضانا",
    reviews_sub: "لا تكتفِ بسماع كلمتنا — استمع إلى المرضى الذين غيرنا ابتساماتهم بالكامل.",
    rev_1_role: "مريض زراعة أسنان",
    rev_1_text: `"كنت خائفاً جداً من الإجراء، لكن الفريق جعلني أشعر بالراحة التامة. النتيجة مذهلة — تبدو أسناني طبيعية تماماً ويمكنني تناول أي طعام مجدداً. أفضل قرار اتخذته."`,
    rev_2_role: "مريضة تبييض أسنان",
    rev_2_text: `"جئت من أجل التبييض وخرجت بابتسامة فخورة بها حقاً. كان طاقم العمل ودوداً ومحترفاً للغاية، مما جعل التجربة رائعة بالكامل!"`,
    rev_3_role: "مريض تقويم إنفزلاين",
    rev_3_text: `"بعد سنوات من إخفاء ابتسامتي، غير إنفزلاين كل شيء. نصائح واضحة، بدون ضغوط، ونتائج باهرة. لقد تغيرت ثقتي بنفسي تماماً."`,
    reviews_read_more: "اقرأ المزيد من التقييمات على",
    find_us_tag: "موقعنا", find_us_title: "احصل على ابتسامة ساحرة بأفضل الأسعار",
    find_us_sub: "بموقع مميز في كامبرويل، لندن. تتوفر مواقف مجانية للسيارات. مجهز بالكامل لاستقبال الكراسي المتحركة.",
    footer_about: "عيادة لندن الموثوقة لطب الأسنان، نقدم رعاية استثنائية لأكثر من 18 عاماً. ابتسامتك هي مهمتنا السامية.",
    footer_col1_title: "روابط سريعة", footer_col2_title: "الخدمات", footer_col3_title: "الاتصال",
    footer_book: "احجز موعداً", footer_address: "117 شارع كراون، كامبرويل، لندن، المملكة المتحدة",
    footer_hours: "الإثنين–الجمعة: 09:00–19:00<br>السبت–الأحد: 10:00–14:00", footer_rights: "جميع الحقوق محفوظة.", footer_designed: "صُمم بكل حب واهتمام لابتسامتك."
  },
  fr: {
    doc_title: "Clinique Dentaire — Des Soins d'Experts pour un Sourire Éclatant",
    nav_home: "Accueil", nav_about: "À Propos", nav_procedures: "Procédures", nav_reviews: "Avis", nav_contact: "Contact",
    btn_get_appointment: "Prendre RDV",
    hero_eyebrow: "Votre Santé Bucco-Dentaire Compte Pour Nous",
    hero_title_em: "Un Sourire Plus Éclatant", hero_title_rest: "par les Meilleurs Dentistes",
    hero_sub: "Des soins primés dispensés avec compassion. Des examens de routine aux relookings complets du sourire, nous vous accompagnons.",
    hero_btn_book: "Consultation Gratuite", hero_btn_call: "Appelez-Nous",
    book_card_title: "Consultation Gratuite", form_fname: "Prénom", form_lname: "Nom",
    form_phone: "Numéro de Téléphone", form_email: "Adresse E-mail", form_message: "Message", form_optional: "(optionnel)",
    form_submit_btn: "Réserver", form_success: "✓ Demande Envoyée!",
    about_badge_text: "Ans de<br>Soins Experts", about_tag: "À Propos", about_title: "Engagés Vers L'Excellence Dentaire",
    about_p1: "Nous croyons qu'un sourire sain transforme des vies. Nos dentistes primés allient technologie de pointe et approche douce centrée sur le patient.",
    about_p2: "Des soins préventifs aux procédures esthétiques et à la réhabilitation complète, nous créons des plans de traitement personnalisés.",
    feat_1: "Radiographies numériques avancées", feat_2: "Anesthésie sans douleur", feat_3: "Soins d'urgence le jour même",
    feat_4: "Plans de paiement flexibles", feat_5: "Clinique officiellement enregistrée", feat_6: "Avis patients 5 étoiles",
    about_cta: "Prendre un Rendez-vous",
    cta_band_title: "Appelez-nous Dès Aujourd'hui pour une Consultation",
    cta_band_sub: "Notre équipe chaleureuse est prête à vous aider à faire le premier pas vers un sourire éclatant de confiance.",
    stat_1: "Ans de Soins<br>Dentaires de Confiance", stat_2: "Taux de Satisfaction<br>des Patients", stat_3: "Patients Heureux<br>Traités",
    services_tag: "Nos Services", services_title: "Nos Procédures",
    services_sub: "Une gamme complète de traitements pour garder votre sourire sain, beau et plein de confiance.",
    proc_1_title: "Implants Dentaires", proc_1_desc: "Remplacements permanents et naturels pour les dents manquantes qui restaurent la fonction complète.",
    proc_2_title: "Blanchiment Dentaire", proc_2_desc: "Blanchiment professionnel qui éclaircit votre sourire jusqu'à 8 teintes en une seule séance confortable.",
    proc_3_title: "Aligneurs Invisalign", proc_3_desc: "Aligneurs transparents et amovibles qui redressent les dents sans les tracas des bagues métalliques.",
    proc_4_title: "Facettes en Porcelaine", proc_4_desc: "Coques en céramique ultra-fines collées aux dents pour parfaire instantanément leur forme et couleur.",
    proc_5_title: "Traitement de Canal", proc_5_desc: "Traitement doux pour sauver les dents infectées et soulager la douleur — souvent en une seule visite.",
    proc_6_title: "Soins Dentaires d'Urgence", proc_6_desc: "Rendez-vous le jour même pour les problèmes urgents — car la douleur n'attend pas.",
    reviews_tag: "Témoignages", reviews_title: "Histoires de Nos Patients",
    reviews_sub: "Ne nous croyez pas sur parole — écoutez les patients dont nous avons transformé le sourire.",
    rev_1_role: "Patient Implants Dentaires",
    rev_1_text: `"J'avais terrifié par la procédure, mais l'équipe m'a mis à l'aise. Le résultat est incroyable — mon sourire a l'air totalement naturel."`,
    rev_2_role: "Patiente Blanchiment Dentaire",
    rev_2_text: `"Je suis venue pour un blanchiment et je suis repartie avec un sourire dont je suis fière. Le personnel était chaleureux et professionnel."`,
    rev_3_role: "Patient Invisalign",
    rev_3_text: `"Après des années à cacher mon sourire, Invisalign a tout changé. Des conseils clairs, aucune pression, des résultats brillants."`,
    reviews_read_more: "Lire plus d'avis sur",
    find_us_tag: "Nous Trouver", find_us_title: "Un Sourire Éclatant au Meilleur Prix",
    find_us_sub: "Idéalement situé à Camberwell, Londres. Parking gratuit disponible. Accessible aux fauteuils roulants.",
    footer_about: "Clinique dentaire de confiance à Londres offrant des soins exceptionnels depuis plus de 18 ans.",
    footer_col1_title: "Liens Rapides", footer_col2_title: "Services", footer_col3_title: "Contact",
    footer_book: "Prendre Rendez-vous", footer_address: "117 Crown Street, Camberwell, London, UK",
    footer_hours: "Lun–Ven: 09:00–19:00<br>Sam–Dim: 10:00–14:00", footer_rights: "Tous droits réservés.", footer_designed: "Conçu avec soin pour votre sourire."
  }
};

document.addEventListener('DOMContentLoaded', () => {

  /* ---- نظام تغيير وقراءة اللغات -------------------- */
  const langBtn = document.getElementById('langBtn');
  const langDropdown = document.getElementById('langDropdown');
  const currentLangSpan = document.getElementById('currentLang');

  // تبديل ظهور قائمة اللغات
  langBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const expanded = langBtn.getAttribute('aria-expanded') === 'true';
    langBtn.setAttribute('aria-expanded', !expanded);
    langDropdown.classList.toggle('show');
  });

  document.addEventListener('click', () => {
    langDropdown?.classList.remove('show');
    langBtn?.setAttribute('aria-expanded', 'false');
  });

  // تغيير اللغة وتطبيق الاتجاه
  function setLanguage(lang) {
    localStorage.setItem('preferredLang', lang);
    currentLangSpan.textContent = lang.toUpperCase();
    
    if (lang === 'ar') {
      document.documentElement.dir = 'rtl';
      document.documentElement.lang = 'ar';
      document.body.style.fontFamily = "'Cairo', sans-serif";
    } else {
      document.documentElement.dir = 'ltr';
      document.documentElement.lang = lang;
      document.body.style.fontFamily = "'DM Sans', sans-serif";
    }

    // استبدال النصوص المترجمة
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang][key]) {
        el.innerHTML = translations[lang][key];
      }
    });

    // تحديث النماذج الإدخالية (Placeholders) بناءً على اللغة
    const msgArea = document.getElementById('message');
    if (msgArea) {
      msgArea.placeholder = lang === 'ar' ? 'أخبرنا عن مخاوفك أو مشاكل أسنانك...' : (lang === 'fr' ? 'Parlez-nous de vos préoccupations dentaires...' : 'Tell us about your dental concerns…');
    }
  }

  // التقاط حدث الضغط على لغة معينة
  langDropdown?.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedLang = btn.getAttribute('data-lang');
      setLanguage(selectedLang);
    });
  });

  // تفعيل اللغة المخزنة أو الافتراضية
  const defaultLang = localStorage.getItem('preferredLang') || 'en';
  setLanguage(defaultLang);


  /* ---- Sticky header shadow -------------------- */
  const header = document.querySelector('.header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Mobile nav drawer ----------------------- */
  const hamburger  = document.getElementById('hamburger');
  const mobileNav  = document.getElementById('mobileNav');
  const mobileClose = document.getElementById('mobileClose');

  function openNav()  {
    mobileNav.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeNav() {
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger?.addEventListener('click', openNav);
  mobileClose?.addEventListener('click', closeNav);
  mobileNav?.addEventListener('click', e => {
    if (e.target === mobileNav) closeNav();
  });
  mobileNav?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeNav));

  /* ---- Smooth-scroll offset for sticky header -- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = header.offsetHeight + 12;
      window.scrollTo({ top: target.getBoundingClientRect().top + scrollY - offset, behavior: 'smooth' });
    });
  });

  /* ---- Scroll-reveal (IntersectionObserver المُكثف للأقسام) ---- */
  const revealObserver = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) { 
        e.target.classList.add('revealed'); 
        revealObserver.unobserve(e.target); 
      }
    }),
    { threshold: 0.05, rootMargin: "0px 0px -50px 0px" }
  );
  document.querySelectorAll('.data-reveal, .procedure-card, .review-card').forEach(el => revealObserver.observe(el));

  /* ---- Count-up animation for stats ----------- */
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

  const countObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el    = entry.target;
      const end   = parseFloat(el.dataset.count);
      const isFloat = String(end).includes('.');
      const valEl = el.querySelector('.count-val');
      if (!valEl) return;

      const duration = 1800; // أبطأ قليلاً لتصبح الحركة أكثر جمالاً
      const startTime = performance.now();
      const tick = now => {
        const pct = Math.min((now - startTime) / duration, 1);
        const cur = easeOut(pct) * end;
        valEl.textContent = isFloat ? cur.toFixed(1) : Math.floor(cur);
        if (pct < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      countObserver.unobserve(el);
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('.stat .num[data-count]').forEach(el => countObserver.observe(el));

  /* ---- Booking form feedback ------------------- */
  const bookingForm = document.getElementById('bookingForm');
  bookingForm?.addEventListener('submit', e => {
    e.preventDefault();
    const currentLang = localStorage.getItem('preferredLang') || 'en';
    const btn = bookingForm.querySelector('button[type="submit"]');
    const original = btn.textContent;
    
    btn.textContent = translations[currentLang]['form_success'];
    btn.style.background = '#0f6e56';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
      btn.disabled = false;
      bookingForm.reset();
    }, 3000);
  });

});