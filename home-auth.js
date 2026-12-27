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
  const text = sessionStorage.getItem("masarLoginNotice");
  if (text && notice) {
    notice.textContent = text; notice.hidden = false;
    sessionStorage.removeItem("masarLoginNotice");
    setTimeout(() => { notice.hidden = true; }, 3500);
  }
  function render(user) {
    if (!user) { if (menu) menu.hidden = true; if (login) login.hidden = false; return; }
    const m = user.user_metadata || {};
    if (menu) menu.hidden = false;
    if (login) login.hidden = true;
    $("masarNavName").textContent = m.display_name || m.full_name || "حسابي";
    $("masarMenuName").textContent = m.display_name || m.full_name || "عضو MASAR TECH";
    $("masarMenuEmail").textContent = user.email || "";
    const avatar = $("masarNavAvatar");
    if (m.avatar_url) avatar.innerHTML = '<img alt="" src="' + m.avatar_url + '">';
    else avatar.textContent = "MT";
  }
  client.auth.getSession().then(({data}) => render(data.session?.user || null));
  client.auth.onAuthStateChange((_event, session) => render(session?.user || null));
  trigger?.addEventListener("click", () => { dropdown.hidden = !dropdown.hidden; });
  document.addEventListener("click", e => {
    if (menu && !menu.contains(e.target) && dropdown) dropdown.hidden = true;
  });
  $("masarHomeSignOut")?.addEventListener("click", async () => {
    const {error} = await client.auth.signOut();
    if (!error) location.reload();
  });
})();