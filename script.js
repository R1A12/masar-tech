
// ============================================
// MASAR TECH — Website Interactions
// Arabic / English + Price Calculator + WhatsApp
// ============================================

"use strict";

// ============================================
// CONFIGURATION
// ============================================

const CONFIG = {
    whatsappNumber: "201042288761",
    socialUrl: "https://instagram.com/"
};

// ============================================
// TRANSLATIONS
// ============================================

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
        calculatorNote:
            "السعر تقديري، ويتم تأكيده بعد مراجعة تفاصيل المشروع. الشغل الإضافي يُحسب فقط إذا كان خارج نطاق الباقة.",
        openingWhatsApp: "جاري فتح واتساب...",
        missingWhatsApp: "رقم واتساب غير مضبوط في ملف script.js.",
        invalidForm: "من فضلك املأ البيانات المطلوبة بشكل صحيح.",
        selectPlan: "لم يتم تحديد باقة",
        noDetails: "لا توجد تفاصيل إضافية",
        noExtraWork: "بدون شغل إضافي",
        estimatedPrice: "السعر تقديري ويخضع للمراجعة حسب تفاصيل المشروع ونطاق العمل."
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
        calculatorNote:
            "This is an estimate. The final price will be confirmed after reviewing the project details. Additional work is charged only when it is outside the package scope.",
        openingWhatsApp: "Opening WhatsApp...",
        missingWhatsApp: "WhatsApp number is missing in script.js.",
        invalidForm: "Please complete the required fields correctly.",
        selectPlan: "No package selected",
        noDetails: "No additional details",
        noExtraWork: "No additional work",
        estimatedPrice: "This is an estimate and may change after reviewing the project scope."
    }
};

let currentLanguage = "ar";

// ============================================
// DOM HELPERS
// ============================================

const $ = (selector, parent = document) =>
    parent.querySelector(selector);

const $$ = (selector, parent = document) =>
    Array.from(parent.querySelectorAll(selector));

const body = document.body;

function getText(key) {
    return translations[currentLanguage]?.[key] ?? key;
}

function formatPrice(value) {
    const number = Number(value) || 0;

    const formatted = new Intl.NumberFormat(
        currentLanguage === "ar" ? "ar-EG" : "en-US"
    ).format(number);

    return currentLanguage === "ar"
        ? `${formatted} جنيه`
        : `EGP ${formatted}`;
}

// ============================================
// LANGUAGE SWITCH
// ============================================

const languageSwitch = $("#languageSwitch");

/*
    For normal website elements, you can add:
    data-ar="النص العربي"
    data-en="English text"

    Example:
    <h1 data-ar="أهلاً بك" data-en="Welcome">أهلاً بك</h1>

    Existing data-i18n elements can also use a translation
    dictionary exposed as window.websiteTranslations.
*/

function translateWebsite(lang) {
    const externalTranslations = window.websiteTranslations;

    // Translate elements with direct Arabic / English values.
    $$("[data-ar], [data-en]").forEach(element => {
        const value = element.dataset[lang];

        if (value !== undefined) {
            element.textContent = value;
        }
    });

    // Support the original website translation dictionary,
    // if it exists in the page.
    if (
        externalTranslations &&
        typeof externalTranslations === "object"
    ) {
        const dictionary = externalTranslations[lang];

        if (dictionary && typeof dictionary === "object") {
            $$("[data-i18n]").forEach(element => {
                const key = element.dataset.i18n;

                if (dictionary[key] !== undefined) {
                    element.textContent = dictionary[key];
                }
            });

            $$("[data-i18n-html]").forEach(element => {
                const key = element.dataset.i18nHtml;

                if (dictionary[key] !== undefined) {
                    element.innerHTML = dictionary[key];
                }
            });

            $$("[data-placeholder]").forEach(element => {
                const key = element.dataset.placeholder;

                if (dictionary[key] !== undefined) {
                    element.placeholder = dictionary[key];
                }
            });

            $$("option[data-i18n]").forEach(element => {
                const key = element.dataset.i18n;

                if (dictionary[key] !== undefined) {
                    element.textContent = dictionary[key];
                }
            });
        }
    }
}

function setLanguage(lang) {
    if (!translations[lang]) return;

    currentLanguage = lang;

    const isArabic = lang === "ar";
    const direction = isArabic ? "rtl" : "ltr";

    body.lang = lang;
    body.dir = direction;

    document.documentElement.lang = lang;
    document.documentElement.dir = direction;

    if (languageSwitch) {
        languageSwitch.textContent = isArabic ? "EN" : "عربي";
        languageSwitch.setAttribute(
            "aria-label",
            isArabic ? "Switch to English" : "التبديل إلى العربية"
        );
    }

    translateWebsite(lang);

    // Calculator translations.
    $$("[data-calculator-i18n]").forEach(element => {
        const key = element.dataset.calculatorI18n;
        const value = translations[lang][key];

        if (value !== undefined) {
            element.textContent = value;
        }
    });

    // Update calculator labels and values.
    updateCalculator();

    // Update form feedback direction.
    const feedback = $("#formFeedback");

    if (feedback) {
        feedback.dir = direction;
    }
}

if (languageSwitch) {
    languageSwitch.addEventListener("click", () => {
        setLanguage(currentLanguage === "ar" ? "en" : "ar");
    });
}

// ============================================
// MOBILE NAVIGATION
// ============================================

const menuToggle = $("#menuToggle");
const navLinks = $("#navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );
    });

    $$("a", navLinks).forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );
        });
    });

    document.addEventListener("click", event => {
        const clickedInsideMenu =
            navLinks.contains(event.target) ||
            menuToggle.contains(event.target);

        if (!clickedInsideMenu) {
            navLinks.classList.remove("open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );
        }
    });
}

// ============================================
// REVEAL ANIMATIONS
// ============================================

const revealElements = $$(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach(element => {
        element.classList.add("is-visible");
    });
}

// ============================================
// HEADER + SCROLL PROGRESS + BACK TO TOP
// ============================================

const header = $(".site-header");
const backTop = $("#backTop");
const progress = $("#scrollProgress");

function onScroll() {
    const scrollable =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const scrollPosition = window.scrollY;

    if (header) {
        header.classList.toggle(
            "scrolled",
            scrollPosition > 30
        );
    }

    if (backTop) {
        backTop.classList.toggle(
            "visible",
            scrollPosition > 500
        );
    }

    if (progress) {
        const percentage = scrollable > 0
            ? (scrollPosition / scrollable) * 100
            : 0;

        progress.style.width = `${percentage}%`;
    }
}

window.addEventListener("scroll", onScroll, {
    passive: true
});

onScroll();

if (backTop) {
    backTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// ============================================
// FOOTER YEAR
// ============================================

const yearElement = $("#year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// ============================================
// PRICE CALCULATOR
// ============================================

const planSelect = $("#planSelect");
const extraWorkSelect = $("#extraWork");
const extraHoursInput = $("#extraHours");

const basePriceElement = $("#basePrice");
const extraPriceElement = $("#extraPrice");
const totalPriceElement = $("#totalPrice");

const planPrices = {
    starter: 1500,
    growth: 3000,
    custom: 6000
};

const MAX_EXTRA_HOURS = 500;

function getPriceDetails() {
    const selectedPlan = planSelect?.value || "";

    const basePrice =
        planPrices[selectedPlan] || 0;

    const hourlyRate =
        Number(extraWorkSelect?.value) || 0;

    let hours = Number(extraHoursInput?.value);

    if (!Number.isFinite(hours) || hours < 1) {
        hours = 1;
    }

    hours = Math.min(
        Math.floor(hours),
        MAX_EXTRA_HOURS
    );

    // Extra work is calculated only when selected.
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
    if (
        !planSelect ||
        !extraWorkSelect ||
        !extraHoursInput
    ) {
        return;
    }

    const hourlyRate =
        Number(extraWorkSelect.value) || 0;

    // Disable hours input when no extra work is selected.
    extraHoursInput.disabled = hourlyRate === 0;

    let hours = Number(extraHoursInput.value);

    if (!Number.isFinite(hours) || hours < 1) {
        hours = 1;
    }

    hours = Math.min(
        Math.floor(hours),
        MAX_EXTRA_HOURS
    );

    extraHoursInput.value = hours;

    const prices = getPriceDetails();

    if (basePriceElement) {
        basePriceElement.textContent =
            formatPrice(prices.basePrice);
    }

    if (extraPriceElement) {
        extraPriceElement.textContent =
            formatPrice(prices.extraPrice);
    }

    if (totalPriceElement) {
        totalPriceElement.textContent =
            formatPrice(prices.totalPrice);
    }
}

// Calculator events.
if (planSelect) {
    planSelect.addEventListener("change", updateCalculator);
}

if (extraWorkSelect) {
    extraWorkSelect.addEventListener("change", updateCalculator);
}

if (extraHoursInput) {
    extraHoursInput.addEventListener("input", updateCalculator);
    extraHoursInput.addEventListener("change", updateCalculator);
}

// ============================================
// PACKAGE BUTTONS
// ============================================

$$(".plan-button").forEach(button => {
    button.addEventListener("click", () => {
        const selectedPlan = button.dataset.plan;

        if (
            planSelect &&
            Object.prototype.hasOwnProperty.call(
                planPrices,
                selectedPlan
            )
        ) {
            planSelect.value = selectedPlan;
            updateCalculator();

            // Move to calculator / order section if available.
            const calculator =
                $("#order") ||
                $("#calculator");

            if (calculator) {
                calculator.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        }
    });
});

// ============================================
// CONTACT LINKS
// ============================================

const whatsappLink = $("#whatsappLink");
const socialLink = $("#socialLink");

if (whatsappLink && CONFIG.whatsappNumber) {
    whatsappLink.href =
        `https://wa.me/${CONFIG.whatsappNumber}`;

    whatsappLink.target = "_blank";
    whatsappLink.rel = "noopener noreferrer";
}

if (socialLink && CONFIG.socialUrl) {
    socialLink.href = CONFIG.socialUrl;
    socialLink.target = "_blank";
    socialLink.rel = "noopener noreferrer";
}

// ============================================
// ORDER FORM + WHATSAPP
// ============================================

const orderForm = $("#orderForm");
const formFeedback = $("#formFeedback");

function getSelectedOptionText(selectElement, fallback) {
    if (
        !selectElement ||
        selectElement.selectedIndex < 0
    ) {
        return fallback;
    }

    return selectElement.options[
        selectElement.selectedIndex
    ]?.text || fallback;
}

function setFeedback(message, isError = false) {
    if (!formFeedback) return;

    formFeedback.textContent = message;

    formFeedback.classList.toggle("error", isError);
    formFeedback.classList.toggle("success", !isError);
}

if (orderForm) {
    orderForm.addEventListener("submit", event => {
        event.preventDefault();

        if (!orderForm.reportValidity()) {
            return;
        }

        if (!CONFIG.whatsappNumber) {
            setFeedback(getText("missingWhatsApp"), true);
            return;
        }

        const form = new FormData(orderForm);

        const name = String(
            form.get("name") || ""
        ).trim();

        const phone = String(
            form.get("phone") || ""
        ).trim();

        const details = String(
            form.get("details") || ""
        ).trim();

        const serviceSelect =
            $('[name="service"]', orderForm);

        const formPlanSelect =
            $('[name="plan"]', orderForm);

        const serviceText = getSelectedOptionText(
            serviceSelect,
            currentLanguage === "ar"
                ? "لم يتم تحديد الخدمة"
                : "Service not selected"
        );

        const formPlanText = getSelectedOptionText(
            formPlanSelect,
            getText("selectPlan")
        );

        const prices = getPriceDetails();

        const extraWorkText = prices.hourlyRate > 0
            ? getSelectedOptionText(
                extraWorkSelect,
                getText("noExtraWork")
            )
            : getText("noExtraWork");

        let message = "";

        if (currentLanguage === "ar") {
            message =
`طلب جديد من موقع MASAR TECH

الاسم: ${name}
رقم الهاتف: ${phone}
الخدمة: ${serviceText}

الباقة في نموذج الطلب: ${formPlanText}
الباقة في الحاسبة: ${prices.selectedPlan || "لم يتم تحديد باقة"}
سعر الباقة: ${prices.basePrice} جنيه

الشغل الإضافي: ${extraWorkText}
عدد الساعات: ${prices.hourlyRate > 0 ? prices.hours : 0}
سعر الساعة: ${prices.hourlyRate} جنيه
تكلفة الشغل الإضافي: ${prices.extraPrice} جنيه

الإجمالي التقديري: ${prices.totalPrice} جنيه

تفاصيل المشروع:
${details || getText("noDetails")}

ملاحظة:
${getText("estimatedPrice")}`;
        } else {
            message =
`New request from MASAR TECH

Name: ${name}
Phone: ${phone}
Service: ${serviceText}

Package in order form: ${formPlanText}
Package in calculator: ${prices.selectedPlan || "Not selected"}
Package price: EGP ${prices.basePrice}

Additional work: ${extraWorkText}
Hours: ${prices.hourlyRate > 0 ? prices.hours : 0}
Hourly rate: EGP ${prices.hourlyRate}
Additional work cost: EGP ${prices.extraPrice}

Estimated total: EGP ${prices.totalPrice}

Project details:
${details || getText("noDetails")}

Note:
${getText("estimatedPrice")}`;
        }

        setFeedback(getText("openingWhatsApp"));

        const whatsappURL =
            `https://wa.me/${CONFIG.whatsappNumber}` +
            `?text=${encodeURIComponent(message)}`;

        const newWindow = window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
        );

        // If the browser blocks the new tab, provide a direct link.
        if (!newWindow) {
            setFeedback(
                currentLanguage === "ar"
                    ? "المتصفح منع فتح واتساب. اضغط على رابط واتساب الموجود في الموقع."
                    : "Your browser blocked WhatsApp. Use the WhatsApp contact link.",
                true
            );
        }
    });
}

// ============================================
// INITIAL SETUP
// ============================================

updateCalculator();
onScroll();
