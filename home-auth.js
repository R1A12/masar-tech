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
  const closeProfile = () => { overlay.hidden = true; document.body.classList.remove("masar-modal-open"); };
  $("masarProfileClose")?.addEventListener("click", closeProfile);
  overlay?.addEventListener("click", e => { if (e.target === overlay) closeProfile(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && overlay && !overlay.hidden) closeProfile(); });
  document.addEventListener("click", e => {
    if (menu && !menu.contains(e.target) && dropdown) dropdown.hidden = true;
  });
  $("masarModalSignOut")?.addEventListener("click", async () => {
    const {error} = await client.auth.signOut();
    if (!error) location.reload();
  });
})();