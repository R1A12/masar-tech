(() => {
  if (window.__MASAR_AUTH_INITIALIZED__) return;
  window.__MASAR_AUTH_INITIALIZED__ = true;

"use strict";

// Public browser key only. Never place a Supabase secret/service_role key here.
const SUPABASE_URL = "https://zwifvvclyglaafxbnhhh.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_8FoMLvCAFFzqAktaWMUDqQ_ohVgN_PU";
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

const $ = id => document.getElementById(id);
let mode = "login";
let pendingEmail = "";

function message(text, error = false) {
  $("authMessage").textContent = text;
  $("authMessage").classList.toggle("error", error);
}

function setMode(next) {
  mode = next;
  $("loginTab").classList.toggle("active", mode === "login");
  $("signupTab").classList.toggle("active", mode === "signup");
  $("nameWrap").hidden = mode !== "signup";
  $("authTitle").textContent = mode === "signup" ? "إنشاء حساب جديد" : "دخول إلى حسابك";
  $("authSubtitle").textContent = mode === "signup"
    ? "اكتب اسمك وبريدك الإلكتروني عشان نبعثلك كود تأكيد."
    : "اكتب بريدك الإلكتروني وهنبعتلك كود تحقق.";

  // Switching tabs always returns to the email form, so the user can change mode/email.
  $("emailForm").hidden = false;
  $("otpForm").hidden = false;
  $("emailForm").style.display = "grid";
  $("otpForm").style.display = "grid";
  $("otp").value = "";
  $("sendCode").textContent = mode === "signup" ? "إنشاء الحساب وإرسال الكود" : "إرسال كود التحقق";
  message("");
}

function showAccount(user) {
  $("authFormView").hidden = true;
  $("accountView").hidden = false;
  $("accountEmail").textContent = user.email || "";
}

async function sendOtp() {
  const email = $("email").value.trim();
  const fullName = $("fullName").value.trim();

  if (!email) return message("اكتب البريد الإلكتروني الأول.", true);
  if (mode === "signup" && !fullName) return message("اكتب اسمك بالكامل.", true);

  pendingEmail = email;
  $("sendCode").disabled = true;
  message("جاري إرسال كود التحقق...");

  try {
    const options = { shouldCreateUser: mode === "signup" };
    if (mode === "signup") options.data = { full_name: fullName };

    const { error } = await supabase.auth.signInWithOtp({ email, options });
    if (error) {
      message(error.message, true);
      return;
    }

    $("emailForm").hidden = false;
    $("otpForm").hidden = false;
    $("emailForm").style.display = "grid";
    $("otpForm").style.display = "grid";
    $("otp").focus();
    message("تم إرسال طلب الكود إلى " + email + ". افحص صندوق الوارد والرسائل غير المرغوب فيها، ثم اكتب الكود هنا.");
  } catch (error) {
    message("حصل خطأ أثناء الاتصال: " + (error?.message || "حاول مرة أخرى."), true);
  } finally {
    $("sendCode").disabled = false;
  }
}

$("loginTab").addEventListener("click", () => setMode("login"));
$("signupTab").addEventListener("click", () => setMode("signup"));

$("emailForm").addEventListener("submit", async event => {
  event.preventDefault();
  await sendOtp();
});

$("otpForm").addEventListener("submit", async event => {
  event.preventDefault();
  const token = $("otp").value.trim();
  if (!/^[0-9]{6}$/.test(token)) return message("اكتب كود التحقق المكوّن من 6 أرقام.", true);

  message("بنتأكد من الكود...");
  try {
    const { data, error } = await supabase.auth.verifyOtp({
      email: pendingEmail,
      token,
      type: "email"
    });
    if (error) return message(error.message, true);
    if (data.user) showAccount(data.user);
  } catch (error) {
    message("حصل خطأ أثناء التحقق: " + (error?.message || "حاول مرة أخرى."), true);
  }
});

$("resendCode").addEventListener("click", sendOtp);

$("signOut").addEventListener("click", async () => {
  const { error } = await supabase.auth.signOut();
  if (error) return message(error.message, true);
  $("accountView").hidden = true;
  $("authFormView").hidden = false;
  $("otpForm").style.display = "grid";
  $("emailForm").style.display = "grid";
  $("otp").value = "";
  setMode("login");
  message("تم تسجيل الخروج.");
});

supabase.auth.getSession().then(({ data }) => {
  if (data.session?.user) showAccount(data.session.user);
}).catch(error => message("تعذر تحميل الحساب: " + (error?.message || ""), true));

supabase.auth.onAuthStateChange((_event, session) => {
  if (session?.user) showAccount(session.user);
});

setMode("login");

})();
