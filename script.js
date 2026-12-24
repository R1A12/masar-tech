// MASAR TECH — front-end interactions and bilingual content.
const CONFIG = {
  // Add the business WhatsApp number with country code, digits only. Example: 201012345678
  whatsappNumber: "01042288761",
  // Replace with your real social profile URL.
  socialUrl: "https://instagram.com/"
};

const translations = {
  ar: {
    navHome:"الرئيسية",navAbout:"من نحن",navFeatures:"المميزات",navPricing:"الأسعار",navOrder:"اطلب الآن",navContact:"تواصل معنا",navCta:"ابدأ مشروعك",
    heroEyebrow:"نحوّل أفكارك إلى واقع رقمي",heroTitle:'حلول رقمية<br><span class="gradient-text">تصنع الفرق.</span>',heroDescription:"نساعدك على بناء حضور رقمي قوي من خلال تصميم وتطوير تجارب ويب عصرية، سريعة، ومصممة لتناسب أهدافك.",heroPrimary:"ابدأ مشروعك",heroSecondary:"اكتشف خدماتنا",heroTrust:"فكرتك تستحق حضورًا يليق بها",dashLabel:"مساحة أفكارك الرقمية",dashStat1:"فكرة واضحة",dashStat2:"تنفيذ متقن",dashStat3:"نتيجة ملموسة",chipOne:"تصميم عصري",chipTwo:"تجربة سلسة",scroll:"اكتشف المزيد",
    aboutKicker:"من نحن",aboutTitle:'نؤمن أن كل فكرة<br>تستحق <span class="gradient-text">فرصة للتميز.</span>',aboutText:"MASAR TECH مساحة للحلول الرقمية، نركز فيها على تحويل احتياجاتك إلى منتجات وتجارب رقمية واضحة وعملية. نهتم بالتفاصيل من أول تصور الفكرة وحتى إطلاق المشروع.",aboutPoint1:"تفكير إبداعي",aboutPoint2:"تنفيذ باهتمام",aboutPoint3:"تواصل واضح",statProjects:"كل مشروع يبدأ بفكرة",statFocus:"تركيز على التفاصيل",statVision:"رؤية مستمرة للتطوير",
    featuresKicker:"لماذا تختارنا؟",featuresTitle:'كل التفاصيل تصنع<br><span class="gradient-text">تجربة أفضل.</span>',featuresIntro:"نمزج بين الشكل الأنيق والأداء العملي لنقدم تجربة رقمية متكاملة.",feature1Title:"تصميم مميز",feature1Text:"واجهات حديثة تعكس هوية مشروعك وتترك انطباعًا قويًا.",feature2Title:"متوافق مع كل الأجهزة",feature2Text:"تجربة مرنة على الهاتف والتابلت والكمبيوتر بمختلف المقاسات.",feature3Title:"أداء سريع",feature3Text:"اهتمام بسرعة التصفح وتنظيم المحتوى وسهولة الاستخدام.",feature4Title:"اهتمام بالتفاصيل",feature4Text:"من الألوان والخطوط إلى التفاعلات الصغيرة، كل شيء له هدف.",feature5Title:"تواصل مستمر",feature5Text:"خطوات واضحة ومتابعة لتكون على اطلاع بتقدم مشروعك.",feature6Title:"قابلية للتطوير",feature6Text:"نبني أساسًا يمكن تطويره وإضافة مميزات جديدة إليه مستقبلًا.",
    controlKicker:"تحكم كامل في موقعك",controlTitle:'موقعك تحت سيطرتك<br><span class="gradient-text">من لوحة تحكم خاصة.</span>',controlIntro:"مش مجرد موقع إلكتروني؛ تقدر تدير محتواه وتتابع شغلك بنفسك بسهولة.",control1Title:"إضافة المنتجات",control1Text:"أضف منتجات جديدة لمتجرك وقت ما تحتاج.",control2Title:"حذف وتعديل المنتجات",control2Text:"حدّث بيانات المنتجات واحذف اللي مش محتاجه.",control3Title:"تعديل الأسعار والتفاصيل",control3Text:"غيّر الأسعار والوصف والصور بسهولة.",control4Title:"التحكم في الأقسام والتصنيفات",control4Text:"نظّم المنتجات داخل أقسام وتصنيفات واضحة.",control5Title:"متابعة وإدارة الطلبات",control5Text:"تابع الطلبات الواردة ونظّم إدارتها من مكان واحد.",control6Title:"تحديث محتوى الموقع",control6Text:"حدّث محتوى موقعك في أي وقت من لوحة التحكم.",whyKicker:"ليه تختار موقع إلكتروني لمشروعك؟",whyTitle:'خلّي مشروعك<br><span class="gradient-text">يوصل لعملاء أكتر.</span>',whyText:"وجودك على الإنترنت بيساعد العملاء يعرفوا مشروعك ويشوفوا منتجاتك وخدماتك في أي وقت.",why1:"سهولة وصول العملاء لمنتجاتك",why2:"عرض الصور والأسعار والتفاصيل",why3:"تصميم يناسب هوية مشروعك",why4:"وجود إلكتروني يميزك عن المنافسين.",planStarter:"الباقة الأساسية",planGrowth:"الباقة المتوسطة",planCustom:"الباقة الاحترافية",starterPrice:"تواصل معنا",growthPrice:"تواصل معنا",customPrice:"2000 جنيه",starterPages:"موقع من صفحتين",growthPages:"موقع من 3 صفحات",customPages:"موقع من 4 صفحات",starterDesc:"مناسبة لبداية مشروعك على الإنترنت.",starter1:"تصميم أنيق واحترافي",starter2:"متوافق مع الموبايل",starter3:"عرض خدماتك ومعلومات مشروعك",growthDesc:"اختيار مناسب لعرض مشروعك بصورة أكثر تفصيلًا.",growth1:"تصميم احترافي ومميز",growth2:"متوافق مع جميع الشاشات",growth3:"إضافة وعرض المنتجات",growth4:"تنظيم المحتوى والأقسام",customDesc:"موقع متكامل بهوية تناسب مشروعك.",custom1:"تصميم ويب سايت متكامل",custom2:"تصميم خاص بهوية مشروعك",custom3:"إضافة المنتجات",custom4:"صفحات متعددة ومنظمة",pricingKicker:"خطط الأسعار",pricingTitle:'اختار نقطة البداية<br><span class="gradient-text">المناسبة لمشروعك.</span>',pricingIntro:"باقات استرشادية قابلة للتعديل حسب تفاصيل ومتطلبات كل مشروع.",planStarter:"الباقة الأساسية",planGrowth:"الباقة المتوسطة",planCustom:"الباقة الاحترافية",currency:"EGP",starterPrice:"تواصل معنا",growthPrice:"تواصل معنا",starterPages:"موقع من صفحتين",growthPages:"موقع من 3 صفحات",customPages:"موقع من 4 صفحات",starterDesc:"مناسبة لبداية مشروعك على الإنترنت.",starter1:"تصميم أنيق واحترافي",starter2:"متوافق مع الموبايل",starter3:"عرض خدماتك ومعلومات مشروعك",growthDesc:"اختيار مناسب لعرض مشروعك بصورة أكثر تفصيلًا.",growth1:"تصميم احترافي ومميز",growth2:"متوافق مع جميع الشاشات",growth3:"إضافة وعرض المنتجات",growth4:"تنظيم المحتوى والأقسام",customPrice:"2000 جنيه",customDesc:"موقع متكامل بهوية تناسب مشروعك.",custom1:"تصميم ويب سايت متكامل",custom2:"تصميم خاص بهوية مشروعك",custom3:"إضافة المنتجات",custom4:"صفحات متعددة ومنظمة",choosePlan:"اطلب الباقة",popular:"الأكثر طلبًا",pricingNote:"الأسعار النهائية والمدة يتم تحديدهما بعد مراجعة تفاصيل المشروع والاتفاق على نطاق العمل.",
    orderKicker:"ابدأ من هنا",orderTitle:'عندك فكرة؟<br><span class="gradient-text">خلينا ننفذها.</span>',orderIntro:"املأ البيانات الأساسية، وسيتم تجهيز رسالة بطلبك لتراجعها وترسلها عبر واتساب.",orderAside:"كل مشروع له احتياجاته؛ شاركنا التفاصيل لنقترح عليك نقطة بداية مناسبة.",formName:"الاسم",formPhone:"رقم الهاتف",formService:"الخدمة المطلوبة",selectService:"اختر الخدمة",serviceWebsite:"تصميم وتطوير موقع",serviceLanding:"صفحة هبوط",serviceUI:"تصميم واجهات UI/UX",serviceOther:"خدمة أخرى",formPlan:"الباقة",planNotSure:"لم أحدد بعد",formDetails:"تفاصيل المشروع",namePlaceholder:"الاسم بالكامل",phonePlaceholder:"01xxxxxxxxx",detailsPlaceholder:"احكيلنا باختصار عن فكرتك...",sendOrder:"إرسال الطلب عبر واتساب",formHint:"سيتم فتح واتساب برسالة جاهزة بعد الضغط على الإرسال.",
    contactKicker:"تواصل معنا",contactTitle:'خلينا نبدأ<br><span class="gradient-text">حاجة مختلفة.</span>',contactText:"عندك استفسار أو فكرة مشروع؟ تواصل معنا وابدأ أول خطوة.",whatsappLabel:"واتساب",whatsappValue:"راسلنا مباشرة",emailLabel:"البريد الإلكتروني",socialLabel:"السوشيال ميديا",socialValue:"تابع جديدنا",footerText:"نحو حضور رقمي أقوى.",rights:"جميع الحقوق محفوظة."
  },
  en: {
    navHome:"Home",navAbout:"About",navFeatures:"Features",navPricing:"Pricing",navOrder:"Order",navContact:"Contact",navCta:"Start a project",
    heroEyebrow:"Turning your ideas into digital reality",heroTitle:'Digital solutions<br><span class="gradient-text">that make a difference.</span>',heroDescription:"We help you build a strong digital presence through modern, fast, and goal-oriented web experiences.",heroPrimary:"Start your project",heroSecondary:"Explore our services",heroTrust:"Your idea deserves a presence that stands out",dashLabel:"Your digital ideas space",dashStat1:"Clear vision",dashStat2:"Quality execution",dashStat3:"Real outcomes",chipOne:"Modern design",chipTwo:"Smooth experience",scroll:"Discover more",
    aboutKicker:"About us",aboutTitle:'We believe every idea<br>deserves a <span class="gradient-text">chance to shine.</span>',aboutText:"MASAR TECH is a digital solutions studio focused on turning your needs into clear, practical digital products and experiences. We care about every detail, from the first concept to launch.",aboutPoint1:"Creative thinking",aboutPoint2:"Careful execution",aboutPoint3:"Clear communication",statProjects:"Every project starts with an idea",statFocus:"Attention to detail",statVision:"Always improving",
    featuresKicker:"Why choose us?",featuresTitle:'Every detail creates a<br><span class="gradient-text">better experience.</span>',featuresIntro:"We combine elegant design with practical performance to deliver a complete digital experience.",feature1Title:"Distinctive design",feature1Text:"Modern interfaces that reflect your brand and leave a strong impression.",feature2Title:"Responsive on every device",feature2Text:"A flexible experience across phones, tablets, and desktop screens.",feature3Title:"Fast performance",feature3Text:"We focus on browsing speed, organized content, and usability.",feature4Title:"Attention to detail",feature4Text:"From colors and typography to subtle interactions, everything has a purpose.",feature5Title:"Ongoing communication",feature5Text:"Clear steps and updates keep you informed throughout the project.",feature6Title:"Built to grow",feature6Text:"A solid foundation that can evolve with new features in the future.",
    controlKicker:"Full website control",controlTitle:'Your website, under your control<br><span class="gradient-text">with a private dashboard.</span>',controlIntro:"More than a website: manage its content and follow your work with ease.",control1Title:"Add products",control1Text:"Add new products to your store whenever you need.",control2Title:"Edit and remove products",control2Text:"Update product information or remove items.",control3Title:"Edit prices and details",control3Text:"Easily change prices, descriptions, and images.",control4Title:"Manage categories",control4Text:"Organize products into clear sections and categories.",control5Title:"Manage orders",control5Text:"Follow incoming orders and manage them in one place.",control6Title:"Update website content",control6Text:"Update your website content whenever you want.",whyKicker:"Why does your project need a website?",whyTitle:'Help your business<br><span class="gradient-text">reach more customers.</span>',whyText:"An online presence helps customers discover your business, products, and services at any time.",why1:"Make it easy for customers to find your products",why2:"Showcase photos, prices, and details",why3:"A design that fits your brand identity",why4:"An online presence that sets you apart.",planStarter:"Basic package",planGrowth:"Standard package",planCustom:"Professional package",starterPrice:"Contact us",growthPrice:"Contact us",customPrice:"EGP 2,000",starterPages:"2-page website",growthPages:"3-page website",customPages:"4-page website",starterDesc:"A practical start for your business online.",starter1:"Elegant, professional design",starter2:"Mobile-friendly layout",starter3:"Showcase your services and business",growthDesc:"A suitable choice for presenting your business in more detail.",growth1:"Distinctive professional design",growth2:"Responsive on all screens",growth3:"Add and display products",growth4:"Organized content and sections",customDesc:"A complete website with a design that fits your brand.",custom1:"Complete website design",custom2:"Custom brand-focused design",custom3:"Add products",custom4:"Multiple organized pages",pricingKicker:"Pricing plans",pricingTitle:'Choose the starting point<br><span class="gradient-text">that fits your project.</span>',pricingIntro:"Indicative packages that can be adjusted to each project's scope and needs.",planStarter:"Basic package",planGrowth:"Standard package",planCustom:"Professional package",currency:"EGP",starterPrice:"Contact us",growthPrice:"Contact us",starterPages:"2-page website",growthPages:"3-page website",customPages:"4-page website",starterDesc:"A practical start for your business online.",starter1:"Elegant, professional design",starter2:"Mobile-friendly layout",starter3:"Showcase your services and business",growthDesc:"A suitable choice for presenting your business in more detail.",growth1:"Distinctive professional design",growth2:"Responsive on all screens",growth3:"Add and display products",growth4:"Organized content and sections",customPrice:"EGP 2,000",customDesc:"A complete website with a design that fits your brand.",custom1:"Complete website design",custom2:"Custom brand-focused design",custom3:"Add products",custom4:"Multiple organized pages",choosePlan:"Choose plan",popular:"MOST POPULAR",pricingNote:"Final pricing and timeline are set after reviewing the project details and agreeing on the scope.",
    orderKicker:"Get started",orderTitle:'Have an idea?<br><span class="gradient-text">Let’s build it.</span>',orderIntro:"Fill in the basic details. We’ll prepare a message for you to review and send through WhatsApp.",orderAside:"Every project is different. Share the details and we’ll help you find the right starting point.",formName:"Name",formPhone:"Phone number",formService:"Required service",selectService:"Choose a service",serviceWebsite:"Website design & development",serviceLanding:"Landing page",serviceUI:"UI/UX design",serviceOther:"Other service",formPlan:"Package",planNotSure:"Not decided yet",formDetails:"Project details",namePlaceholder:"Full name",phonePlaceholder:"+20 1xxxxxxxxx",detailsPlaceholder:"Tell us briefly about your idea...",sendOrder:"Send request via WhatsApp",formHint:"WhatsApp will open with a prepared message after you submit.",
    contactKicker:"Contact us",contactTitle:'Let’s start<br><span class="gradient-text">something different.</span>',contactText:"Have a question or a project idea? Get in touch and take the first step.",whatsappLabel:"WhatsApp",whatsappValue:"Message us directly",emailLabel:"Email",socialLabel:"Social media",socialValue:"Follow our updates",footerText:"Building a stronger digital presence.",rights:"All rights reserved."
  }
};

let currentLanguage = "ar";
const body = document.body;
const languageSwitch = document.getElementById("languageSwitch");

function setLanguage(lang) {
  currentLanguage = lang;
  const isArabic = lang === "ar";
  body.lang = lang;
  body.dir = isArabic ? "rtl" : "ltr";
  document.documentElement.lang = lang;
  document.documentElement.dir = body.dir;
  languageSwitch.textContent = isArabic ? "EN" : "عربي";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    const key = el.dataset.i18nHtml;
    if (translations[lang][key]) el.innerHTML = translations[lang][key];
  });
  document.querySelectorAll("[data-placeholder]").forEach(el => {
    const key = el.dataset.placeholder;
    if (translations[lang][key]) el.placeholder = translations[lang][key];
  });
  document.querySelectorAll("option[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });
}
languageSwitch.addEventListener("click", () => setLanguage(currentLanguage === "ar" ? "en" : "ar"));

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

const header = document.querySelector(".site-header");
const backTop = document.getElementById("backTop");
const progress = document.getElementById("scrollProgress");
function onScroll() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  header.classList.toggle("scrolled", window.scrollY > 30);
  backTop.classList.toggle("visible", window.scrollY > 500);
  progress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
document.getElementById("year").textContent = new Date().getFullYear();

// Plan buttons preselect the corresponding package in the order form.
document.querySelectorAll(".plan-button").forEach(button => {
  button.addEventListener("click", () => {
    const planSelect = document.querySelector('select[name="plan"]');
    const map = { starter: "Starter", growth: "Growth", custom: "Custom" };
    planSelect.value = map[button.dataset.plan] || "";
  });
});

const whatsappLink = document.getElementById("whatsappLink");
const socialLink = document.getElementById("socialLink");
whatsappLink.href = `https://wa.me/${CONFIG.whatsappNumber}`;
socialLink.href = CONFIG.socialUrl;

document.getElementById("orderForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = String(form.get("name") || "").trim();
  const phone = String(form.get("phone") || "").trim();
  const service = event.currentTarget.querySelector('[name="service"]');
  const plan = event.currentTarget.querySelector('[name="plan"]');
  const serviceText = service.options[service.selectedIndex].text;
  const planText = plan.value ? plan.options[plan.selectedIndex].text : (currentLanguage === "ar" ? "لم يحدد" : "Not specified");
  const details = String(form.get("details") || "").trim();
  const message = currentLanguage === "ar"
    ? `طلب جديد من موقع MASAR TECH\nالاسم: ${name}\nرقم الهاتف: ${phone}\nالخدمة: ${serviceText}\nالباقة: ${planText}\nتفاصيل المشروع: ${details || "لا توجد تفاصيل إضافية"}`
    : `New request from MASAR TECH website\nName: ${name}\nPhone: ${phone}\nService: ${serviceText}\nPackage: ${planText}\nProject details: ${details || "No additional details"}`;

  const feedback = document.getElementById("formFeedback");
  if (!CONFIG.whatsappNumber || CONFIG.whatsappNumber === "201000000000") {
    feedback.textContent = currentLanguage === "ar"
      ? "قبل استقبال الطلبات، عدّل رقم واتساب في ملف script.js إلى رقمك الحقيقي."
      : "Before receiving requests, update the WhatsApp number in script.js to your real business number.";
    return;
  }
  feedback.textContent = currentLanguage === "ar" ? "جاري فتح واتساب..." : "Opening WhatsApp...";
  const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

setLanguage("ar");
