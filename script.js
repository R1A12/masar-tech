
// ============================================
// MASAR TECH — Website Interactions
// Arabic / English + Price Calculator + WhatsApp
// + Portfolio Image Viewer
// ============================================

"use strict";

// ============================================
// CONFIGURATION
// ============================================

const CONFIG = {
    whatsappNumber: "201207049602",
    socialUrl: "https://www.instagram.com/masartechh/"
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
        calculatorNote: "السعر تقديري، ويتم تأكيده بعد مراجعة تفاصيل المشروع. الشغل الإضافي يُحسب فقط إذا كان خارج نطاق الباقة.",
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
        calculatorNote: "This is an estimate. The final price will be confirmed after reviewing the project details. Additional work is charged only when it is outside the package scope.",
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

function translateWebsite(lang) {
    const externalTranslations = window.websiteTranslations;

    $$("[data-ar], [data-en]").forEach(element => {
        const value = element.dataset[lang];

        if (value !== undefined) {
            element.textContent = value;
        }
    });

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

    $$("[data-calculator-i18n]").forEach(element => {
        const key = element.dataset.calculatorI18n;
        const value = translations[lang][key];

        if (value !== undefined) {
            element.textContent = value;
        }
    });

    updateCalculator();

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
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    document.addEventListener("click", event => {
        const clickedInsideMenu =
            navLinks.contains(event.target) ||
            menuToggle.contains(event.target);

        if (!clickedInsideMenu) {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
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
        header.classList.toggle("scrolled", scrollPosition > 30);
    }

    if (backTop) {
        backTop.classList.toggle("visible", scrollPosition > 500);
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

    const basePrice = planPrices[selectedPlan] || 0;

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
        basePriceElement.textContent = formatPrice(prices.basePrice);
    }

    if (extraPriceElement) {
        extraPriceElement.textContent = formatPrice(prices.extraPrice);
    }

    if (totalPriceElement) {
        totalPriceElement.textContent = formatPrice(prices.totalPrice);
    }
}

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
            Object.prototype.hasOwnProperty.call(planPrices, selectedPlan)
        ) {
            planSelect.value = selectedPlan;
            updateCalculator();

            const calculator = $("#order") || $("#calculator");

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
    whatsappLink.href = `https://wa.me/${CONFIG.whatsappNumber}`;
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
    if (!selectElement || selectElement.selectedIndex < 0) {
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

        if (!orderForm.reportValidity()) return;

        if (!CONFIG.whatsappNumber) {
            setFeedback(getText("missingWhatsApp"), true);
            return;
        }

        const form = new FormData(orderForm);

        const name = String(form.get("name") || "").trim();
        const phone = String(form.get("phone") || "").trim();
        const details = String(form.get("details") || "").trim();

        const serviceSelect = $('[name="service"]', orderForm);
        const formPlanSelect = $('[name="plan"]', orderForm);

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
            ? getSelectedOptionText(extraWorkSelect, getText("noExtraWork"))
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
// PORTFOLIO IMAGE VIEWER
// ============================================

function createImageViewer() {
    // Avoid creating the viewer more than once.
    if ($("#imageViewer")) return;

    const viewer = document.createElement("div");

    viewer.id = "imageViewer";
    viewer.className = "image-viewer";

    viewer.innerHTML = `
        <button class="viewer-close" type="button"
            aria-label="Close image viewer">&times;</button>

        <div class="viewer-toolbar">
            <button type="button" data-viewer-action="zoom-in"
                aria-label="Zoom in">+</button>

            <button type="button" data-viewer-action="zoom-out"
                aria-label="Zoom out">−</button>

            <button type="button" data-viewer-action="reset">
                <span class="viewer-reset-ar">إعادة الحجم</span>
                <span class="viewer-reset-en">Reset</span>
            </button>
        </div>

        <div class="viewer-stage">
            <img class="viewer-image" src="" alt="Portfolio preview">
        </div>

        <div class="viewer-help">
            استخدم عجلة الماوس للتكبير والتصغير واسحب الصورة لتحريكها
        </div>
    `;

    document.body.appendChild(viewer);

    const style = document.createElement("style");

    style.id = "imageViewerStyles";

    style.textContent = `
        .image-viewer {
            position: fixed;
            inset: 0;
            z-index: 99999;
            display: none;
            align-items: center;
            justify-content: center;
            flex-direction: column;
            gap: 15px;
            padding: 65px 20px 25px;
            background: rgba(3, 8, 17, .96);
            backdrop-filter: blur(14px);
        }

        .image-viewer.active {
            display: flex;
        }

        .viewer-close {
            position: absolute;
            top: 18px;
            right: 22px;
            width: 43px;
            height: 43px;
            border: 1px solid rgba(255,255,255,.2);
            border-radius: 12px;
            background: #14243a;
            color: white;
            font-size: 29px;
            cursor: pointer;
            z-index: 3;
        }

        .viewer-toolbar {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            position: relative;
            z-index: 3;
        }

        .viewer-toolbar button {
            min-width: 43px;
            min-height: 40px;
            padding: 7px 13px;
            border: 1px solid rgba(111,157,231,.35);
            border-radius: 9px;
            background: #14243a;
            color: #eaf4ff;
            font-size: 18px;
            font-weight: 700;
            cursor: pointer;
        }

        .viewer-toolbar button:hover,
        .viewer-close:hover {
            background: #24518a;
        }

        .viewer-toolbar button:last-child {
            font-size: 12px;
        }

        .viewer-stage {
            width: 100%;
            height: 100%;
            min-height: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            cursor: grab;
            touch-action: none;
        }

        .viewer-stage.dragging {
            cursor: grabbing;
        }

        .viewer-image {
            display: block;
            max-width: 95%;
            max-height: 100%;
            width: auto;
            height: auto;
            object-fit: contain;
            border-radius: 8px;
            user-select: none;
            -webkit-user-drag: none;
            transform-origin: center center;
            will-change: transform;
            pointer-events: none;
        }

        .viewer-help {
            color: #91a6c2;
            font-size: 11px;
            text-align: center;
            direction: rtl;
        }

        .viewer-reset-en {
            display: none;
        }

        body[dir="ltr"] .viewer-reset-ar {
            display: none;
        }

        body[dir="ltr"] .viewer-reset-en {
            display: inline;
        }

        body.viewer-open {
            overflow: hidden;
        }

        @media(max-width:600px) {
            .image-viewer {
                padding: 70px 10px 20px;
            }

            .viewer-image {
                max-width: 100%;
                max-height: 100%;
            }

            .viewer-toolbar {
                gap: 7px;
            }

            .viewer-toolbar button {
                min-width: 39px;
                min-height: 38px;
                padding: 6px 10px;
            }

            .viewer-help {
                font-size: 9px;
            }
        }
    `;

    document.head.appendChild(style);
}

function initializeImageViewer() {
    createImageViewer();

    const viewer = $("#imageViewer");
    const stage = $(".viewer-stage", viewer);
    const image = $(".viewer-image", viewer);
    const closeButton = $(".viewer-close", viewer);

    if (!viewer || !stage || !image || !closeButton) return;

    let scale = 1;
    let positionX = 0;
    let positionY = 0;

    let dragging = false;
    let pointerX = 0;
    let pointerY = 0;

    const MIN_SCALE = 1;
    const MAX_SCALE = 5;
    const ZOOM_STEP = 0.25;

    function updateTransform() {
        image.style.transform =
            `translate(${positionX}px, ${positionY}px) scale(${scale})`;
    }

    function resetZoom() {
        scale = 1;
        positionX = 0;
        positionY = 0;
        updateTransform();
    }

    function changeZoom(amount) {
        const oldScale = scale;

        scale = Math.min(
            MAX_SCALE,
            Math.max(MIN_SCALE, scale + amount)
        );

        if (scale === MIN_SCALE) {
            positionX = 0;
            positionY = 0;
        } else if (scale !== oldScale) {
            const ratio = scale / oldScale;
            positionX *= ratio;
            positionY *= ratio;
        }

        updateTransform();
    }

    function openViewer(source, altText = "") {
        if (!source) return;

        image.src = source;
        image.alt = altText || "Portfolio preview";

        resetZoom();

        viewer.classList.add("active");
        body.classList.add("viewer-open");

        closeButton.focus();
    }

    function closeViewer() {
        viewer.classList.remove("active");
        body.classList.remove("viewer-open");

        image.removeAttribute("src");
        resetZoom();

        dragging = false;
        stage.classList.remove("dragging");
    }

    // Open only images inside the portfolio section.
    $$("#portfolio .portfolio-images img").forEach(portfolioImage => {
        portfolioImage.style.cursor = "zoom-in";

        portfolioImage.addEventListener("click", () => {
            openViewer(
                portfolioImage.currentSrc || portfolioImage.src,
                portfolioImage.alt
            );
        });
    });

    // Close button.
    closeButton.addEventListener("click", closeViewer);

    // Close when clicking the dark background.
    viewer.addEventListener("click", event => {
        if (event.target === viewer || event.target === stage) {
            if (scale === 1) {
                closeViewer();
            }
        }
    });

    // Toolbar controls.
    $$("[data-viewer-action]", viewer).forEach(button => {
        button.addEventListener("click", () => {
            const action = button.dataset.viewerAction;

            if (action === "zoom-in") {
                changeZoom(ZOOM_STEP);
            }

            if (action === "zoom-out") {
                changeZoom(-ZOOM_STEP);
            }

            if (action === "reset") {
                resetZoom();
            }
        });
    });

    // Mouse wheel zoom.
    stage.addEventListener("wheel", event => {
        event.preventDefault();

        changeZoom(
            event.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP
        );
    }, { passive: false });

    // Drag to move the zoomed image.
    stage.addEventListener("pointerdown", event => {
        if (scale <= 1) return;

        dragging = true;

        pointerX = event.clientX;
        pointerY = event.clientY;

        stage.classList.add("dragging");
        stage.setPointerCapture(event.pointerId);
    });

    stage.addEventListener("pointermove", event => {
        if (!dragging) return;

        const deltaX = event.clientX - pointerX;
        const deltaY = event.clientY - pointerY;

        positionX += deltaX;
        positionY += deltaY;

        pointerX = event.clientX;
        pointerY = event.clientY;

        updateTransform();
    });

    function stopDragging() {
        dragging = false;
        stage.classList.remove("dragging");
    }

    stage.addEventListener("pointerup", stopDragging);
    stage.addEventListener("pointercancel", stopDragging);

    // Keyboard controls.
    document.addEventListener("keydown", event => {
        if (!viewer.classList.contains("active")) return;

        if (event.key === "Escape") {
            closeViewer();
        }

        if (event.key === "+" || event.key === "=") {
            changeZoom(ZOOM_STEP);
        }

        if (event.key === "-") {
            changeZoom(-ZOOM_STEP);
        }

        if (event.key === "0") {
            resetZoom();
        }
    });
}

// ============================================
// INITIAL SETUP
// ============================================

updateCalculator();
onScroll();
initializeImageViewer();
