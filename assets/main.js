(function(){
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const stored = localStorage.getItem('cx1-theme');

  if (stored) root.setAttribute('data-theme', stored);

  function syncIcon(){
    const isLight = root.getAttribute('data-theme') === 'light';
    if (toggle) toggle.innerHTML = isLight
      ? '<i class="fa-solid fa-moon"></i>'
      : '<i class="fa-solid fa-sun"></i>';
  }
  syncIcon();

  if (toggle){
    toggle.addEventListener('click', () => {
      const isLight = root.getAttribute('data-theme') === 'light';
      const next = isLight ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      localStorage.setItem('cx1-theme', next);
      syncIcon();
    });
  }
})();



/* ============ Logo mark (inline, reused everywhere) ============ */
function cx1LogoSVG(size){
  return `<svg viewBox="0 0 100 100" fill="none" width="${size}" height="${size}">
    <path d="M28 4H96V72L72 96H4V28L28 4Z" fill="#5FE86B"/>
    <path d="M38 38H82L64 20H38V38Z" fill="#060706"/>
    <path d="M38 38V56L64 80H82V62H50L38 50V38Z" fill="#060706"/>
  </svg>`;
}
document.querySelectorAll('[data-logo]').forEach(el => {
  el.insertAdjacentHTML('afterbegin', cx1LogoSVG(el.dataset.logo));
});

/* ============ Mobile nav toggle ============ */
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
if (menuToggle && mainNav){
  menuToggle.addEventListener('click', () => {
    mainNav.classList.toggle('open');
    menuToggle.innerHTML = mainNav.classList.contains('open')
      ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
  });
}

/* ============ Shared data ============ */
const CX1_SERVICES = [
  ["تطوير مواقع مخصصة", "واجهات SaaS وأنظمة إدارة وبوابات عملاء وتطبيقات ويب مخصصة مبنية حول سير عملك بالضبط.", "custom-web-development", "fa-solid fa-code"],
  ["مواقع الشركات", "مواقع شركات متميزة مصممة لبناء الثقة وتحويل الزوار إلى فرص عمل حقيقية.", "corporate-websites", "fa-solid fa-building"],
  ["صفحات الهبوط", "صفحات هبوط عالية التحويل للحملات وإطلاق المنتجات وتوليد العملاء المحتملين — تُبنى وتُنشر بسرعة.", "landing-pages", "fa-solid fa-bolt"],
  ["تطوير المتاجر الإلكترونية", "متاجر إلكترونية مخصصة مع أنظمة دفع ومخزون وتجربة شراء مصممة لتحويل الزوار إلى مشترين.", "ecommerce-development", "fa-solid fa-cart-shopping"],
  ["تطوير مواقع ووردبريس", "قوالب وإضافات ومواقع ووردبريس مخصصة — سريعة وآمنة وسهلة الإدارة لفريقك.", "wordpress-development", "fa-brands fa-wordpress"],
  ["تطوير متاجر ووكومرس", "متاجر ووكومرس مخصصة مبنية للأداء، مع دفع وشحن ومخزون مضبوط حسب كتالوجك.", "woocommerce", "fa-solid fa-store"],
  ["تطوير تطبيقات الجوال", "تطبيقات iOS وأندرويد أصلية ومتعددة المنصات — Flutter أو React Native أو أصلية بالكامل.", "mobile-app-development", "fa-solid fa-mobile-screen-button"],
  ["أنظمة ERP وCRM", "أنظمة تخطيط موارد وإدارة علاقات عملاء متكاملة للمطاعم والتجزئة والتصنيع — مصدر واحد موثوق للبيانات.", "erp-crm-solutions", "fa-solid fa-diagram-project"],
  ["تحسين محركات البحث", "تحسين تقني ومحتوى واستراتيجية تراكمية تبني نموًا مستدامًا في الزيارات العضوية.", "seo", "fa-solid fa-magnifying-glass-chart"],
  ["التسويق الرقمي والسوشيال ميديا", "استراتيجية محتوى وإدارة سوشيال ميديا وحملات متعددة القنوات تبني جمهورًا حقيقيًا.", "digital-marketing", "fa-solid fa-bullhorn"],
  ["إعلانات جوجل", "حملات بحث وعرض وتسوق تُدار من أجل عائد استثمار قابل للقياس، لا مجرد حجم زيارات.", "google-ads", "fa-brands fa-google"],
  ["إعلانات ميتا", "حملات إعلانية على فيسبوك وإنستغرام مبنية لتحقيق تحويلات مباشرة وبناء الوعي بالعلامة التجارية.", "meta-ads", "fa-brands fa-meta"],
  ["صيانة المواقع الإلكترونية", "تحسين أداء وإصلاح أخطاء وتحديثات ومراقبة ونسخ احتياطي — ليبقى موقعك سريعًا وموثوقًا.", "website-maintenance", "fa-solid fa-screwdriver-wrench"],
  ["أمن المواقع الإلكترونية", "شهادات SSL وجدران حماية وحماية من البرمجيات الخبيثة وتدقيق أمني وخطط تعافٍ.", "website-security", "fa-solid fa-shield-halved"],
  ["الاستضافة والنطاقات", "استضافة سحابية مُدارة وتسجيل نطاقات وDNS وSSL — نتولى كل ذلك دون أن تفكر في البنية التحتية.", "hosting-domains", "fa-solid fa-server"],
  ["الدعم الفني", "دعم فني سريع الاستجابة لموقعك أو تطبيقك أو أنظمة أعمالك — فريق حقيقي، لا قائمة تذاكر.", "technical-support", "fa-solid fa-headset"],
  ["الاستشارات التقنية والتحول الرقمي", "تدقيق تقني وخرائط طريق للتحول الرقمي وتخطيط لأتمتة عمليات الأعمال.", "it-consulting", "fa-solid fa-lightbulb"],
];

function renderServicesGrid(elId, opts={}){
  const el = document.getElementById(elId);
  if(!el) return;
  const list = opts.limit ? CX1_SERVICES.slice(0, opts.limit) : CX1_SERVICES;
  el.innerHTML = list.map(([title, desc, slug, icon], i) => {
    const num = String(i + 1).padStart(2, '0');
    return `
      <a href="/ar/services/${slug}" class="card">
        <div class="card-top">
          <span class="card-tag mono">CX-${num}</span>
          <span class="icon-box"><i class="${icon}"></i></span>
        </div>
        <h3>${title}</h3>
        <p>${desc}</p>
        <div class="card-arrow">
          <span>${opts.linkLabel || 'استكشف الخدمة'}</span>
          <i class="fa-solid fa-arrow-left"></i>
        </div>
      </a>`;
  }).join('');
}

/* ============ FAQ accordion ============ */
document.querySelectorAll('.faq-item').forEach(item => {
  const q = item.querySelector('.faq-q');
  if(!q) return;
  q.addEventListener('click', () => {
    const wasOpen = item.classList.contains('open');
    item.closest('.faq-list').querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if(!wasOpen) item.classList.add('open');
  });
});

/* ============ Portfolio / generic category filter ============ */
document.querySelectorAll('.filter-tabs').forEach(tabs => {
  const targetSel = tabs.dataset.target;
  const items = document.querySelectorAll(targetSel);
  tabs.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.dataset.filter;
      items.forEach(item => {
        item.style.display = (cat === 'all' || item.dataset.category === cat) ? '' : 'none';
      });
    });
  });
});

/* ============ Tech marquee: duplicate content for seamless loop ============ */
document.querySelectorAll('.tech-track').forEach(track => {
  track.innerHTML += track.innerHTML;
});
