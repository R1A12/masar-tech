(() => {
  "use strict";
  const URL = "https://zwifvvclyglaafxbnhhh.supabase.co";
  const KEY = "sb_publishable_8FoMLvCAFFzqAktaWMUDqQ_ohVgN_PU";
  if (!window.supabase?.createClient) return;
  const client = window.supabase.createClient(URL, KEY);
  const $ = id => document.getElementById(id);
  const menu = $("masarUserMenu"), login = $("masarLoginLink");
  const trigger = $("masarUserTrigger"), dropdown = $("masarUserDropdown");
  const notice = $("masarLoginNotice");
  const overlay = $("masarProfileOverlay");
  const text = sessionStorage.getItem("masarLoginNotice");
  if (text && notice) {
    notice.textContent = text; notice.hidden = false;
    sessionStorage.removeItem("masarLoginNotice");
    setTimeout(() => { notice.hidden = true; }, 3500);
  }
  async function refreshVerification(user) {
    const badge = $("masarVerifiedBadge");
    const admin = $("masarVerificationAdmin");
    if (admin) { const username = String(user?.user_metadata?.username || "").replace(/^@/, "").trim().toLowerCase(); admin.hidden = !(user && (user.id === "63672571-3cdd-4221-8c2b-5912f152db57" || username === "masartech")); }
    if (badge && window.masarJustVerifiedUserId === user?.id) {
      badge.hidden = false;
      return;
    }
    if (!user) { if (badge) badge.hidden = true; return; }
    const { data, error } = await client.from("verified_accounts").select("user_id").eq("user_id", user.id).maybeSingle();
    if (!error && badge) badge.hidden = !data;
  }
  function render(user) {
    if (!user) {
      if (menu) { menu.hidden = true; menu.style.setProperty("display", "none", "important"); }
      if (login) { login.hidden = false; login.textContent = "تسجيل الدخول"; login.href = "auth.html"; }
      window.masarCurrentUser = null;
      return;
    }
    const m = user.user_metadata || {};
    window.masarCurrentUser = user;
    if (menu) menu.hidden = true;
    if (login) { login.hidden = false; login.textContent = "حسابي"; login.href = "#masarProfile"; }
    $("masarNavName").textContent = "حسابي";
    $("masarMenuName").textContent = m.display_name || m.full_name || "عضو MASAR TECH";
    $("masarMenuEmail").textContent = user.email || "";
    const avatar = $("masarNavAvatar");
    if (m.avatar_url) avatar.innerHTML = '<img alt="" src="' + m.avatar_url + '">';
    else avatar.textContent = "MT";
    $("masarModalName").textContent = m.display_name || m.full_name || "عضو MASAR TECH";
    $("masarModalUsername").textContent = m.username ? "@" + m.username : "";
    $("masarModalBio").textContent = m.description || "لم يضف المستخدم وصفًا شخصيًا بعد.";
    $("masarModalEmail").textContent = user.email || "—";
    $("masarModalUserValue").textContent = m.username ? "@" + m.username : "غير محدد";
    $("masarModalJoined").textContent = user.created_at ? new Date(user.created_at).toLocaleDateString("ar-EG") : "—";
    const cover = document.querySelector(".masar-profile-cover");
    if (cover) {
      cover.style.backgroundImage = m.banner_url ? 'linear-gradient(#07132155,#07132155),url("' + m.banner_url + '")' : "";
      cover.style.backgroundSize = "cover";
      cover.style.backgroundPosition = "center";
    }
    refreshVerification(user);
    const photo = $("masarModalAvatar");
    if (m.avatar_url) photo.innerHTML = '<img alt="" src="' + m.avatar_url + '">';
    else photo.textContent = "MT";
  }
  client.auth.getSession().then(({data}) => render(data.session?.user || null));
  client.auth.onAuthStateChange((_event, session) => render(session?.user || null));
  const openProfile = () => {
    if (!window.masarCurrentUser || !overlay) return;
    overlay.hidden = false;
    document.body.classList.add("masar-modal-open");
  };
  login?.addEventListener("click", event => {
    if (!window.masarCurrentUser) return;
    event.preventDefault();
    openProfile();
  });
  trigger?.addEventListener("click", openProfile);
    const verificationOverlay = $("masarVerificationOverlay");
  $("masarOpenVerificationCenter")?.addEventListener("click", () => {
    if (window.masarCurrentUser) verificationOverlay.hidden = false;
  });
  const closeVerificationCenter = () => { verificationOverlay.hidden = true; };
  $("masarVerificationClose")?.addEventListener("click", closeVerificationCenter);
  verificationOverlay?.addEventListener("click", e => { if (e.target === verificationOverlay) closeVerificationCenter(); });
  $("masarVerifyButton")?.addEventListener("click", async () => {
    const clean = $("masarVerificationUsername").value.trim().replace(/^@/, "");
    const message = $("masarVerifyMessage"), button = $("masarVerifyButton");
    if (!clean) { message.textContent = "اكتب اسم المستخدم الأول."; message.hidden = false; $("masarVerificationUsername").focus(); return; }
    button.disabled = true; message.textContent = "جاري توثيق الحساب..."; message.hidden = false;
    try {
      const { data, error } = await client.rpc("verify_masar_user", { p_username: clean });
      if (error) throw error;
      if (!data?.success) throw new Error("لم يتم توثيق الحساب.");
      message.textContent = "تم توثيق @" + clean + " بنجاح ✓";
      if (data.user_id === window.masarCurrentUser?.id) {
        window.masarJustVerifiedUserId = data.user_id;
        const badge = $("masarVerifiedBadge"); if (badge) badge.hidden = false;
      }
    } catch (error) { message.textContent = error.message || "تعذر توثيق الحساب."; }
    finally { button.disabled = false; }
  });
  $("masarUnverifyButton")?.addEventListener("click", async () => {
    const clean = $("masarVerificationUsername").value.trim().replace(/^@/, "");
    const message = $("masarVerifyMessage"), button = $("masarUnverifyButton");
    if (!clean) { message.textContent = "اكتب اسم المستخدم الأول."; message.hidden = false; $("masarVerificationUsername").focus(); return; }
    button.disabled = true; message.textContent = "جاري إزالة التوثيق..."; message.hidden = false;
    try {
      const { data, error } = await client.rpc("remove_masar_verification", { p_username: clean });
      if (error) throw error;
      if (!data?.success) throw new Error(data?.message || "تعذر إزالة التوثيق.");
      message.textContent = "تمت إزالة توثيق @" + clean + " بنجاح.";
      if (data.user_id === window.masarCurrentUser?.id) {
        window.masarJustVerifiedUserId = null;
        const badge = $("masarVerifiedBadge"); if (badge) badge.hidden = true;
      }
    } catch (error) { message.textContent = error.message || "تعذر إزالة التوثيق."; }
    finally { button.disabled = false; }
  });
    const closeProfile = () => { overlay.hidden = true; document.body.classList.remove("masar-modal-open"); };
  $("masarProfileClose")?.addEventListener("click", closeProfile);
  overlay?.addEventListener("click", e => { if (e.target === overlay) closeProfile(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && verificationOverlay && !verificationOverlay.hidden) closeVerificationCenter(); else if (e.key === "Escape" && overlay && !overlay.hidden) closeProfile(); });
  document.addEventListener("click", e => {
    if (menu && !menu.contains(e.target) && dropdown) dropdown.hidden = true;
  });
  $("masarModalSignOut")?.addEventListener("click", async () => {
    const {error} = await client.auth.signOut();
    if (!error) location.reload();
  });
})();