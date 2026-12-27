(() => {
"use strict";
const client=window.supabase.createClient("https://zwifvvclyglaafxbnhhh.supabase.co","sb_publishable_8FoMLvCAFFzqAktaWMUDqQ_ohVgN_PU");
const $=id=>document.getElementById(id);
(async()=>{
const {data,error}=await client.auth.getUser();
if(error||!data.user){location.replace("auth.html");return;}
const u=data.user,m=u.user_metadata||{};
$("profileName").textContent=m.display_name||m.full_name||"عضو MASAR TECH";
$("profileUsername").textContent=m.username?"@"+m.username:"";
$("profileBio").textContent=m.description||"لم يضف المستخدم وصفًا شخصيًا بعد.";
$("profileEmail").textContent=u.email||"—";
$("profileUserValue").textContent=m.username?"@"+m.username:"لم يتم تحديده";
$("profileJoined").textContent=u.created_at?new Date(u.created_at).toLocaleDateString("ar-EG"):"—";
if(m.avatar_url)$("profileAvatar").innerHTML='<img alt="الصورة الشخصية" src="'+m.avatar_url+'">';
})();
$("profileSignOut").addEventListener("click",async e=>{e.preventDefault();await client.auth.signOut();location.replace("index.html");});
})();