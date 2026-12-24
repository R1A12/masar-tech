
// MASAR TECH — Front-end interactions, bilingual content and price calculator.

const CONFIG = {
  whatsappNumber: "201042288761",
  socialUrl: "https://instagram.com/"
};

const translations = {
  ar: {
    calculatorTitle: "احسب تكلفة مشروعك",
    calculatorSubtitle: "اختار الباقة والشغل الإضافي لمعرفة السعر التقديري",
    extraWorkLabel: "الشغل الإضافي (اختياري)",
    noExtra: "بدون شغل إضافي",
    simpleExtra: "تعديلات بسيطة - 150 جنيه / ساعة",
    designExtra: "تصميم وتطوير صفحات - 200 جنيه / ساعة",
    programmingExtra: "برمجة وظائف أو أنظمة - 250 جنيه / ساعة",
    hoursLabel: "عدد ساعات الشغل الإضافي",
    basePriceLabel: "سعر الباقة",
    extraPriceLabel: "سعر الشغل الإضافي",
    totalPriceLabel: "الإجمالي التقديري",
    calculatorNote: "السعر تقديري، ويتم تأكيده بعد مراجعة تفاصيل المشروع. الشغل الإضافي يُحسب فقط إذا كان خارج نطاق الباقة."
  },

  en: {
    calculatorTitle: "Calculate your project cost",
    calculatorSubtitle: "Choose a package and optional extra work",
    extraWorkLabel: "Additional work (optional)",
    noExtra: "No additional work",
    simpleExtra: "Simple edits - EGP 150 / hour",
    designExtra: "Page design and development - EGP 200 / hour",
    programmingExtra: "Programming features or systems - EGP 250 / hour",
    hoursLabel: "Additional work hours",
    basePriceLabel: "Package price",
    extraPriceLabel: "Additional work price",
    totalPriceLabel: "Estimated total",
    calculatorNote: "This is an estimate. The final price will be confirmed after reviewing the project details. Additional work is charged only when it is outside the package scope."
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

  // Translate the existing website content.
  if (typeof window.websiteTranslations !== "undefined") {
    // Reserved for optional website translation data.
  }

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;

    if (translations[lang][key] !== undefined) {
      el.textContent = translations[lang][key];
    }
  });

  // Translate calculator-specific elements.
  document.querySelectorAll("[data-calculator-i18n]").forEach(el => {
    const key = el.dataset.calculatorI18n;

    if (translations[lang][key] !== undefined) {
      el.textContent = translations[lang][key];
    }
  });

  updateCalculator();
}

languageSwitch.addEventListener("click", () => {
  setLanguage(currentLanguage === "ar" ? "en" : "ar");
});

// Mobile navigation.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Reveal animations.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => {
  revealObserver.observe(el);
});

// Header and scroll progress.
const header = document.querySelector(".site-header");
const backTop = document.getElementById("backTop");
const progress = document.getElementById("scrollProgress");

function onScroll() {
  const scrollable =
    document.documentElement.scrollHeight - window.innerHeight;

  header.classList.toggle("scrolled", window.scrollY > 30);
  backTop.classList.toggle("visible", window.scrollY > 500);

  progress.style.width = `${
    scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0
  }%`;
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

backTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.getElementById("year").textContent =
  new Date().getFullYear();

// ================================
// PRICE CALCULATOR
// ================================

const planSelect = document.getElementById("planSelect");
const extraWorkSelect = document.getElementById("extraWork");
const extraHoursInput = document.getElementById("extraHours");

const basePriceElement = document.getElementById("basePrice");
const extraPriceElement = document.getElementById("extraPrice");
const totalPriceElement = document.getElementById("totalPrice");

const planPrices = {
  starter: 1500,
  growth: 3000,
  custom: 6000
};

function formatPrice(value) {
  const formatted = new Intl.NumberFormat(
    currentLanguage === "ar" ? "ar-EG" : "en-US"
  ).format(value);

  return currentLanguage === "ar"
    ? `${formatted} جنيه`
    : `EGP ${formatted}`;
}

function getPriceDetails() {
  const selectedPlan = planSelect.value;

  const basePrice = planPrices[selectedPlan] || 0;

  const hourlyRate = Number(extraWorkSelect.value) || 0;

  let hours = Number(extraHoursInput.value);

  if (!Number.isFinite(hours) || hours < 1) {
    hours = 1;
  }

  hours = Math.min(Math.floor(hours), 500);

  const extraPrice = hourlyRate > 0
    ? hourlyRate * hours
    : 0;

  const totalPrice = basePrice + extraPrice;

  return {
    selectedPlan,
    basePrice,
    hourlyRate,
    hours,
    extraPrice,
    totalPrice
  };
}

function updateCalculator() {
  if (!planSelect || !extraWorkSelect || !extraHoursInput) {
    return;
  }

  const hourlyRate = Number(extraWorkSelect.value) || 0;

  extraHoursInput.disabled = hourlyRate === 0;

  if (hourlyRate === 0) {
    extraHoursInput.value = 1;
  }

  let hours = Number(extraHoursInput.value);

  if (!Number.isFinite(hours) || hours < 1) {
    hours = 1;
  }

  if (hours > 500) {
    hours = 500;
  }

  extraHoursInput.value = hours;

  const prices = getPriceDetails();

  basePriceElement.textContent = formatPrice(prices.basePrice);
  extraPriceElement.textContent = formatPrice(prices.extraPrice);
  totalPriceElement.textContent = formatPrice(prices.totalPrice);
}

planSelect.addEventListener("change", updateCalculator);
extraWorkSelect.addEventListener("change", updateCalculator);
extraHoursInput.addEventListener("input", updateCalculator);

// Preselect plans from the pricing cards.
document.querySelectorAll(".plan-button").forEach(button => {
  button.addEventListener("click", () => {
    const selectedPlan = button.dataset.plan;

    if (planPrices[selectedPlan] !== undefined) {
      planSelect.value = selectedPlan;
      updateCalculator();
    }
  });
});

// ================================
// CONTACT LINKS
// ================================

const whatsappLink = document.getElementById("whatsappLink");
const socialLink = document.getElementById("socialLink");

whatsappLink.href = `https://wa.me/${CONFIG.whatsappNumber}`;
socialLink.href = CONFIG.socialUrl;

// ================================
// ORDER FORM + WHATSAPP
// ================================

document.getElementById("orderForm").addEventListener("submit", event => {
  event.preventDefault();

  const formElement = event.currentTarget;
  const form = new FormData(formElement);

  const name = String(form.get("name") || "").trim();
  const phone = String(form.get("phone") || "").trim();
  const details = String(form.get("details") || "").trim();

  const service = formElement.querySelector('[name="service"]');
  const plan = formElement.querySelector('[name="plan"]');

  const serviceText =
    service.options[service.selectedIndex].text;

  const planText = plan.value
    ? plan.options[plan.selectedIndex].text
    : (currentLanguage === "ar" ? "لم يحدد" : "Not selected");

  const prices = getPriceDetails();

  const extraWorkText =
    extraWorkSelect.options[extraWorkSelect.selectedIndex].text;

  const feedback = document.getElementById("formFeedback");

  if (!CONFIG.whatsappNumber) {
    feedback.textContent = currentLanguage === "ar"
      ? "يرجى إضافة رقم واتساب الصحيح في ملف script.js."
      : "Please add your WhatsApp number in script.js.";

    return;
  }

  let message;

  if (currentLanguage === "ar") {
    message =
`طلب جديد من موقع MASAR TECH

الاسم: ${name}
رقم الهاتف: ${phone}
الخدمة: ${serviceText}

الباقة: ${planText}
سعر الباقة: ${prices.basePrice} جنيه

الشغل الإضافي: ${prices.hourlyRate > 0 ? extraWorkText : "بدون شغل إضافي"}
عدد الساعات: ${prices.hourlyRate > 0 ? prices.hours : 0}
سعر الساعة: ${prices.hourlyRate} جنيه
تكلفة الشغل الإضافي: ${prices.extraPrice} جنيه

الإجمالي التقديري: ${prices.totalPrice} جنيه

تفاصيل المشروع:
${details || "لا توجد تفاصيل إضافية"}

ملاحظة: السعر تقديري ويخضع للمراجعة حسب تفاصيل المشروع ونطاق العمل.`;
  } else {
    message =
`New request from MASAR TECH

Name: ${name}
Phone: ${phone}
Service: ${serviceText}

Package: ${planText}
Package price: EGP ${prices.basePrice}

Additional work: ${prices.hourlyRate > 0 ? extraWorkText : "No additional work"}
Hours: ${prices.hourlyRate > 0 ? prices.hours : 0}
Hourly rate: EGP ${prices.hourlyRate}
Additional work cost: EGP ${prices.extraPrice}

Estimated total: EGP ${prices.totalPrice}

Project details:
${details || "No additional details"}

Note: This is an estimate and may change after reviewing the project scope.`;
  }

  feedback.textContent = currentLanguage === "ar"
    ? "جاري فتح واتساب..."
    : "Opening WhatsApp...";

  const url =
    `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank", "noopener,noreferrer");
});

// Initial setup.
updateCalculator();
