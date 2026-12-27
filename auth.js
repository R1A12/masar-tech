(() => {
  if (window.__MASAR_AUTH_INITIALIZED__) return;
  window.__MASAR_AUTH_INITIALIZED__ = true;
  "use strict";

  const SUPABASE_URL = "https://zwifvvclyglaafxbnhhh.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_8FoMLvCAFFzqAktaWMUDqQ_ohVgN_PU";
  const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
  const $ = id => document.getElementById(id);
  let mode = "login";
  let currentUser = null;
  let selectedAvatar = null;
  let selectedCover = null;
  let profileEditing = false;
  const BUCKET = "avatars";

  function message(id, text, error = false) {
    $(id).textContent = text;
    $(id).classList.toggle("error", error);
  }
  function show(view) {
    ["authFormView","profileView","accountView"].forEach(id => $(id).hidden = id !== view);
  }
  function setMode(next) {
    mode = next;
    $("loginTab").classList.toggle("active", mode === "login");
    $("signupTab").classList.toggle("active", mode === "signup");
    $("nameWrap").hidden = mode !== "signup";
    $("confirmWrap").hidden = mode !== "signup";
    $("authTitle").textContent = mode === "signup" ? "إنشاء حساب جديد" : "تسجيل الدخول";
    $("authSubtitle").textContent = mode === "signup" ? "أنشئ حسابك في MASAR TECH بالبريد وكلمة المرور." : "سجّل دخولك لحسابك في MASAR TECH.";
    $("authSubmit").textContent = mode === "signup" ? "إنشاء الحساب" : "تسجيل الدخول";
    $("password").autocomplete = mode === "signup" ? "new-password" : "current-password";
    message("authMessage", "");
  }
  function profileFrom(user) {
    return user?.user_metadata || {};
  }
  function needsProfile(user) {
    const m = profileFrom(user);
    return !m.profile_completed;
  }
  function fillProfile(user) {
    const m = profileFrom(user);
    $("username").value = m.username || "";
    $("displayName").value = m.display_name || m.full_name || "";
    $("description").value = m.description || "";
    selectedAvatar = null;
    selectedCover = null;
    $("coverFile").value = "";
    $("coverPreview").style.backgroundImage = m.banner_url ? 'url("' + m.banner_url + '")' : "";
    $("coverPreview").innerHTML = m.banner_url ? "" : "<span>معاينة البانر</span>";
    $("avatarFile").value = "";
    $("avatarPreview").innerHTML = m.avatar_url ? '<img alt="الصورة الشخصية">' : "<span>+</span>";
    if (m.avatar_url) $("avatarPreview").querySelector("img").src = m.avatar_url;
    message("profileMessage", "");
  }
  function showAccount(user) {
    currentUser = user;
    const m = profileFrom(user);
    $("accountName").textContent = m.display_name || m.full_name || "عضو MASAR TECH";
    $("accountUsername").textContent = m.username ? "@" + m.username : "";
    $("accountEmail").textContent = user.email || "";
    $("accountDescription").textContent = m.description || "";
    $("accountAvatar").innerHTML = m.avatar_url ? '<img alt="الصورة الشخصية">' : "<span>MT</span>";
    if (m.avatar_url) $("accountAvatar").querySelector("img").src = m.avatar_url;
    show("accountView");
  }
  async function routeUser(user) {
    if (!user) { show("authFormView"); return; }
    currentUser = user;
    if (new URLSearchParams(location.search).get("edit") === "1" || needsProfile(user)) {
      profileEditing = false;
      fillProfile(user);
      show("profileView");
    } else {
      showAccount(user);
    }
  }

  $("loginTab").addEventListener("click", () => setMode("login"));
  $("signupTab").addEventListener("click", () => setMode("signup"));

  $("authForm").addEventListener("submit", async event => {
    event.preventDefault();
    const email = $("email").value.trim();
    const password = $("password").value;
    const name = $("fullName").value.trim();
    const button = $("authSubmit");
    if (password.length < 8) return message("authMessage", "كلمة المرور لازم تكون 8 أحرف على الأقل.", true);
    if (mode === "signup" && !name) return message("authMessage", "اكتب اسمك بالكامل.", true);
    if (mode === "signup" && password !== $("confirmPassword").value) return message("authMessage", "كلمتا المرور مش متطابقتين.", true);
    button.disabled = true;
    message("authMessage", mode === "signup" ? "جاري إنشاء الحساب..." : "جاري تسجيل الدخول...");
    try {
      let result;
      if (mode === "signup") {
        result = await supabase.auth.signUp({ email, password, options: { data: { full_name: name, display_name: name } } });
      } else {
        result = await supabase.auth.signInWithPassword({ email, password });
      }
      if (result.error) return message("authMessage", result.error.message, true);
      if (mode === "signup" && !result.data.session) {
        return message("authMessage", "الحساب اتعمل، لكن Supabase لسه بيطلب تأكيد البريد. عطّل Confirm email من إعدادات Supabase عشان الدخول يبقى مباشر.", true);
      }
      if (result.data.user) await routeUser(result.data.user);
    } catch (error) {
      message("authMessage", error?.message || "حصل خطأ. حاول تاني.", true);
    } finally {
      button.disabled = false;
    }
  });

  $("googleSignIn").addEventListener("click", async () => {
    const button = $("googleSignIn");
    button.disabled = true;
    message("authMessage", "جاري تحويلك إلى Google...");
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: window.location.origin + window.location.pathname }
      });
      if (error) message("authMessage", error.message, true);
    } catch (error) {
      message("authMessage", error?.message || "تعذر بدء تسجيل Google.", true);
    } finally {
      button.disabled = false;
    }
  });

  $("avatarFile").addEventListener("change", event => {
    const file = event.target.files?.[0];
    if (!file) { selectedAvatar = null; return; }
    if (!["image/png","image/jpeg","image/webp"].includes(file.type)) {
      event.target.value = "";
      return message("profileMessage", "اختار صورة PNG أو JPG أو WEBP.", true);
    }
    if (file.size > 2 * 1024 * 1024) {
      event.target.value = "";
      return message("profileMessage", "حجم الصورة لازم يكون أقل من 2MB.", true);
    }
    selectedAvatar = file;
    const reader = new FileReader();
    reader.onload = () => $("avatarPreview").innerHTML = '<img alt="معاينة الصورة الشخصية" src="' + reader.result + '">';
    reader.readAsDataURL(file);
    message("profileMessage", "");
  });

  $("coverFile").addEventListener("change", event => {
    const file = event.target.files?.[0];
    if (!file) { selectedCover = null; return; }
    if (!["image/png","image/jpeg","image/webp"].includes(file.type)) { event.target.value = ""; return message("profileMessage", "اختار صورة PNG أو JPG أو WEBP.", true); }
    if (file.size > 2 * 1024 * 1024) { event.target.value = ""; return message("profileMessage", "حجم البانر لازم يكون أقل من 2MB.", true); }
    selectedCover = file;
    const reader = new FileReader();
    reader.onload = () => { $("coverPreview").style.backgroundImage = 'url("' + reader.result + '")'; $("coverPreview").innerHTML = ""; };
    reader.readAsDataURL(file);
    message("profileMessage", "");
  });
  async function uploadProfileImage(file, prefix) {
    const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
    if (sessionError) throw sessionError;
    const sessionUser = sessionData.session?.user;
    if (!sessionUser) throw new Error("جلسة تسجيل الدخول غير موجودة. سجّل خروج وادخل تاني.");
    if (sessionUser.id !== currentUser?.id) throw new Error("بيانات الحساب الحالية مش مطابقة لجلسة الدخول. حدّث الصفحة وسجّل دخولك تاني.");

    const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
    const path = sessionUser.id + "/" + prefix + "-" + Date.now() + "." + ext;
    const { data, error } = await supabase.storage.from(BUCKET).upload(path, file, {
      upsert: false,
      contentType: file.type,
      cacheControl: "3600"
    });
    if (error) {
      const details = [error.message, error.statusCode ? "HTTP " + error.statusCode : "", error.error ? String(error.error) : ""].filter(Boolean).join(" — ");
      throw new Error("فشل رفع " + (prefix === "avatar" ? "الصورة الشخصية" : "البانر") + ": " + details);
    }
    const { data: publicData } = supabase.storage.from(BUCKET).getPublicUrl(data.path);
    return publicData.publicUrl;
  }

  async function saveProfile(skip = false) {
    if (!currentUser) return;
    const button = $("saveProfile");
    if (!skip) {
      const username = $("username").value.trim();
      if (username && !/^[A-Za-z0-9_]{3,24}$/.test(username)) {
        return message("profileMessage", "اسم المستخدم من 3 إلى 24 حرف، إنجليزي أو أرقام أو _ فقط.", true);
      }
      if (!selectedAvatar && !selectedCover && !username && !$("displayName").value.trim() && !$("description").value.trim()) {
        return message("profileMessage", "اختار صورة أو اكتب بيانات الملف الشخصي الأول.", true);
      }
    }
    button.disabled = true;
    message("profileMessage", "جاري حفظ بياناتك...");
    try {
      const old = profileFrom(currentUser);
      let avatarUrl = old.avatar_url || "";
      let bannerUrl = old.banner_url || "";

      if (!skip && selectedAvatar) {
        message("profileMessage", "جاري رفع الصورة الشخصية...");
        avatarUrl = await uploadProfileImage(selectedAvatar, "avatar");
      }
      if (!skip && selectedCover) {
        message("profileMessage", "جاري رفع البانر...");
        bannerUrl = await uploadProfileImage(selectedCover, "banner");
      }

      const updates = skip ? { profile_completed: true } : {
        full_name: old.full_name || $("displayName").value.trim(),
        display_name: $("displayName").value.trim() || old.full_name || "",
        username: $("username").value.trim(),
        description: $("description").value.trim(),
        avatar_url: avatarUrl,
        banner_url: bannerUrl,
        profile_completed: true
      };

      message("profileMessage", "جاري حفظ بيانات الملف الشخصي...");
      const { data, error } = await supabase.auth.updateUser({ data: { ...old, ...updates } });
      if (error) throw new Error("تم رفع الصور أو جزء منها، لكن فشل حفظ بيانات الحساب: " + error.message);
      currentUser = data.user;
      selectedAvatar = null;
      selectedCover = null;
      if (skip) {
        sessionStorage.setItem("masarLoginNotice", "تم تسجيل الدخول بنجاح");
        window.location.replace("index.html?welcome=1");
        return;
      }
      showAccount(currentUser);
    } catch (error) {
      console.error("MASAR profile save error:", error);
      message("profileMessage", error?.message || "تعذر حفظ الملف الشخصي.", true);
    } finally {
      button.disabled = false;
    }
  }
  $("profileForm").addEventListener("submit", event => { event.preventDefault(); saveProfile(false); });
  $("skipProfile").addEventListener("click", () => saveProfile(true));
  $("editProfile").addEventListener("click", () => {
    profileEditing = true;
    fillProfile(currentUser);
    show("profileView");
  });
  $("signOut").addEventListener("click", async () => {
    const { error } = await supabase.auth.signOut();
    if (error) return message("authMessage", error.message, true);
    currentUser = null;
    $("authForm").reset();
    setMode("login");
    show("authFormView");
  });

  supabase.auth.getSession().then(({ data, error }) => {
    if (error) message("authMessage", error.message, true);
    routeUser(data.session?.user || null);
  });
  supabase.auth.onAuthStateChange((_event, session) => {
    if (session?.user) routeUser(session.user);
  });
  setMode("login");
})();