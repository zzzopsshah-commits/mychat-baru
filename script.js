(function(){document.querySelectorAll('[id="liveM"],[id="callScreen"]').forEach(t=>t.remove());const e=document.createElement("div");e.innerHTML=`<div class="modal" id="liveM"><div class="sheet liveSheet">
<div class="liveTabs"><span>Hot</span><span class="on">Recommend</span></div>
<div class="liveCountries"><span>🇲🇾 Malaysia</span><span>🇮🇩 Indonesia</span><span>🇵🇭 Philippines</span><span>🇮🇳 India</span></div>
<div class="liveBtnRow"><button class="cta" id="liveRandom">▶ Start</button><button class="cta" id="liveStart">🔴 Mula Live</button></div>
<div class="liveWho">Siapa tengah live</div>
<div id="liveList"></div>
<button class="ghost" data-close>Tutup</button></div></div>
<div id="callScreen">
<video id="callVideo" autoplay playsinline></video>
<div id="callName">🔴 Live</div><div id="callTop"></div><div id="callMsgs"></div>
<div class="livebar"><button id="callMic">🎤</button><button id="callCam">🎥</button>
<button id="callEnd">⏹ Stop</button><button id="callNext">⏭ Next</button><button id="callBlock">🚫</button><input id="callInput" placeholder="Send a message...">
<button id="callSend">➤</button></div></div>`;while(e.firstChild)document.body.appendChild(e.firstChild)})();const db=supabase.createClient("https://nbjjrytdljdisikbuvsp.supabase.co","sb_publishable_LHty9lf29ec5E1c0Cd4TqA_5IlrNQeZ");const YT_KEY="AIzaSyAPZ9fjV4TROL956XcsWVJEsDGWoPzyCYU";const $=e=>document.getElementById(e);const S={user:null,profiles:{},posts:[],likes:[],follows:[],msgs:[],hist:[],
view:{t:"home"},mode:"foryou",q:""};let tm;const el=(e,t,a)=>{const n=document.createElement(e);if(t)n.className=t;if(a!=null)n.textContent=a;return n};function say(e){const t=$("toast");t.textContent=e;t.classList.add("show");clearTimeout(tm);tm=setTimeout(()=>t.classList.remove("show"),2500)}const ago=e=>{const t=(Date.now()-new Date(e))/1e3;return t<60?"baru":t<3600?Math.floor(t/60)+"m":t<86400?
Math.floor(t/3600)+"j":Math.floor(t/86400)+"h"};const prof=e=>S.profiles[e]||{username:"pengguna",name:"",bio:"",avatar_url:""};const mine=()=>S.user?S.profiles[S.user.id]:null;const isFollowing=e=>S.user&&S.follows.some(t=>t.follower_id===S.user.id&&t.following_id===e);const openM=e=>$(e).classList.add("show");document.querySelectorAll("[data-close]").forEach(e=>e.onclick=()=>e.closest(".modal").
classList.remove("show"));const needLogin=()=>{say("Log masuk dahulu");openM("authM")};function go(e){S.hist.push(S.view);S.view=e;render()}function back(){S.view=S.hist.pop()||{t:"home"};render()}function extra(e){try{const t=JSON.parse(e.bio||"");return t&&typeof t==="object"?t:{bio:e.bio||""}}catch(t){return{bio:e.bio||""}}}function avatar(e,t){const a=document.createElement("img");a.className=
"av"+(t?" big":"");a.src=e.avatar_url||"https://api.dicebear.com/9.x/initials/svg?seed="+encodeURIComponent(e.username||"M");return a}document.querySelectorAll("#nav [data-t]").forEach(e=>e.onclick=()=>{const t=e.dataset.t;if(["profile","activity","chat","bilik"].includes(t)){if(!S.user)return needLogin();S.view=t==="profile"?{t:"profile",id:S.user.id}:{t}}else S.view={t};S.hist=[];render()});async function refreshUser(){
const{data:e}=await db.auth.getSession();S.user=e.session?e.session.user:null;$("me").textContent=S.user?"Log keluar":"Log masuk";await load();if(S.user&&!mine()){await db.from("profiles").insert({id:S.user.id,username:S.user.email.split("@")[0]+"_"+Math.random().toString(36).slice(2,6)});await load()}}async function auth(e){$("authErr").textContent="Tunggu…";const t=$("em").value.trim(),a=$("pw").
value;let n=e==="login"?await db.auth.signInWithPassword({email:t,password:a}):await db.auth.signUp({email:t,password:a});if(n.error)return $("authErr").textContent=lgMsg(n.error.message);if(!n.data.session){n=await db.auth.signInWithPassword({email:t,password:a});if(n.error)return $("authErr").textContent=lgMsg(n.error.message)}S.user=n.data.user;$("me").textContent="Log keluar";$("authM").classList.
remove("show");say("Berjaya log masuk");await load();if(!mine())refreshUser()}if($("login"))$("login").onclick=()=>auth("login");if($("signup"))$("signup").onclick=()=>auth("signup");function hentiBunyi(){try{if(laguAudio)laguAudio.pause()}catch(e){}try{radioAudio.pause();radioAudio.removeAttribute("src");radioAudio.load()}catch(e){}try{ytStop()}catch(e){}document.querySelectorAll("audio,video").forEach(
e=>{try{e.pause()}catch(t){}})}if($("me"))$("me").onclick=async()=>{hentiBunyi();if(!S.user)return openM("authM");try{await endCall()}catch(e){}await db.auth.signOut();S.user=null;$("me").textContent="Log masuk";S.hist=[];S.view={t:"home"};applyWall("");say("Telah log keluar");render()};function lgMsg(e){const t={"Invalid login credentials":"Emel atau kata laluan salah","Email not confirmed":"Sahk\
an emel anda dahulu, semak peti masuk","User already registered":"Emel ini sudah didaftar, cuba log masuk","Password should be at least 6 characters":"Kata laluan minimum 6 aksara"};return t[e]||e}(function(){const e=$("authM");if(!e)return;const t=document.querySelector("header .logo img");if(t&&$("lgLogo"))$("lgLogo").src=t.src;let a="login",n=false;const i=e.querySelector(".lgX");if(i)i.remove();
const s=c=>e.querySelectorAll(".lgView").forEach(d=>d.classList.toggle("on",d.id===c));const r=(c,d)=>{$("authErr").textContent=c||"";$("authErr").classList.toggle("ok",!!d)};function p(c){a=c;r("");$("login").style.display=c==="login"?"":"none";$("signup").style.display=c==="signup"?"":"none";$("lgForgot").style.display=c==="login"?"":"none";$("pw").autocomplete=c==="login"?"current-password":"ne\
w-password";$("lgSw").innerHTML=c==="login"?'Belum ada akaun? <a href="#" data-mode="signup">Daftar sekarang</a>':'Sudah ada akaun? <a href="#" data-mode="login">Log masuk</a>'}e.addEventListener("click",c=>{const d=c.target.closest("[data-lg]"),h=c.target.closest("[data-mode]");if(d){c.preventDefault();const m=d.dataset.lg;if(m==="welcome")s("lgWelcome");else{p(m);s("lgForm")}}if(h){c.preventDefault();
p(h.dataset.mode)}});e.addEventListener("keydown",c=>{if(c.key!=="Enter")return;if(c.target.closest("#lgForm")){c.preventDefault();$(a).click()}else if(c.target.closest("#lgReset")){c.preventDefault();$("lgSaveNew").click()}});$("lgEye").onclick=()=>{const c=$("pw"),d=c.type==="password";c.type=d?"text":"password";$("lgEye").textContent=d?"🙈":"👁️"};new MutationObserver(()=>{if(e.classList.
contains("show")){if(n)n=false;else{p("login");s("lgWelcome")}}else $("pw").value=""}).observe(e,{attributes:true,attributeFilter:["class"]});$("lgForgot").onclick=async c=>{c.preventDefault();const d=$("em").value.trim();if(!d)return r("Taip emel dulu, kemudian tekan Lupa kata laluan");r("Tunggu…",1);const{error:h}=await db.auth.resetPasswordForEmail(d,{redirectTo:location.href.split("#")[0]});
r(h?lgMsg(h.message):"Pautan set semula dihantar ke emel anda",!h)};$("lgGoogle").onclick=async()=>{const{error:c}=await db.auth.signInWithOAuth({provider:"google",options:{redirectTo:location.href.split("#")[0]}});if(c)r(lgMsg(c.message))};db.auth.onAuthStateChange(c=>{if(c==="PASSWORD_RECOVERY"){n=true;openM("authM");s("lgReset")}else if(c==="SIGNED_OUT")openM("authM")});$("lgSaveNew").onclick=async()=>{
const c=$("lgNewPw").value,d=$("lgResetErr");if(c.length<6)return d.textContent="Kata laluan minimum 6 aksara";d.textContent="Tunggu…";const{error:h}=await db.auth.updateUser({password:c});if(h)return d.textContent=lgMsg(h.message);$("lgNewPw").value="";d.textContent="";e.classList.remove("show");say("Kata laluan dikemas kini");refreshUser()};const g=/access_token|type=recovery|[?&]code=/.test(location.
hash+location.search);let v=false;try{v=Object.keys(localStorage).some(c=>/^sb-.*-auth-token$/.test(c))}catch(c){}if(!v&&!g)openM("authM");db.auth.getSession().then(({data:c})=>{if(!c.session&&!g&&!e.classList.contains("show"))openM("authM")});p("login")})();async function load(){const e=[db.from("profiles").select("*"),db.from("posts").select("*").order("created_at",{ascending:false}).limit(500),
db.from("likes").select("*"),db.from("follows").select("*")];if(S.user)e.push(db.from("messages").select("*").order("created_at",{ascending:true}).limit(1e3));const[t,a,n,i,s]=await Promise.all(e);if(a.error){$("main").replaceChildren(el("div","empty",a.error.message));return}S.profiles={};(t.data||[]).forEach(r=>S.profiles[r.id]=r);S.posts=a.data||[];S.likes=n.data||[];S.follows=i.data||[];S.msgs=
s&&s.data?s.data:[];if(S.user&&mine()){applyWall(mine().wallpaper_url||"");const r=extra(mine());if(r.location||r.dob||r.bio){mine().bio="{}";db.from("profiles").update({bio:"{}"}).eq("id",S.user.id).then(()=>{})}}render()}function live(){const e=document.activeElement;if(S.view.t!=="dm"&&e&&["TEXTAREA","INPUT"].includes(e.tagName)&&e.value)return;if(!["chat","dm"].includes(S.view.t)&&[...document.querySelectorAll("#main video.media")].some(v=>!v.paused))return;if(!["chat","dm"].includes(S.view.t)&&laguAudio&&!laguAudio.paused)return;load()}db.channel("live1").on("postgres_changes",{
event:"*",schema:"public",table:"posts"},live).on("postgres_changes",{event:"*",schema:"public",table:"likes"},live).on("postgres_changes",{event:"*",schema:"public",table:"follows"},live).on("postgres_changes",{event:"*",schema:"public",table:"profiles"},live).subscribe();setInterval(()=>{if(["chat","dm"].includes(S.view.t))live()},4e3);const B2C={};async function b2Call(e){const{data:t,error:a}=await db.
functions.invoke("b2-upload",{body:e});if(a)throw a;return t}async function b2Url(e){if(!e||!e.startsWith("b2:"))return e;const t=e.slice(3);if(!B2C[t])B2C[t]=(await b2Call({action:"get",key:t})).url;return B2C[t]}async function uploadBesar(e,t){const a=await b2Call({action:"multi-start",filename:t});const n=a.key,i=a.uploadId,s=10*1024*1024,r=[];const p=Math.ceil(e.size/s);for(let g=0;g<p;g++){say(
"Upload Backblaze… bahagian "+(g+1)+"/"+p);const v=await b2Call({action:"multi-part",key:n,uploadId:i,partNumber:g+1});const c=await fetch(v.url,{method:"PUT",body:e.slice(g*s,(g+1)*s)});if(!c.ok)throw new Error("Bahagian "+(g+1)+" tolak "+c.status);const d=c.headers.get("etag")||c.headers.get("ETag");if(!d)throw new Error("ETag tak nampak, CORS");r.push({partNumber:g+1,etag:d})}await b2Call({action:"\
multi-complete",key:n,uploadId:i,parts:r});return"b2:"+n}async function uploadFile(e){if(e.size>500*1024*1024){say("Fail lebih 500MB");return null}for(let t=1;t<=3;t++){try{say("Upload Backblaze… cuba "+t);const a=Date.now()+"_"+e.name.replace(/[^a-zA-Z0-9._-]/g,"_");if(e.size>20*1024*1024)return await uploadBesar(e,a);const{data:n,error:i}=await db.functions.invoke("b2-upload",{body:e,headers:{
"x-filename":a}});if(i){let s=i.message;try{const r=await i.context.json();if(r.error)s=r.error}catch(r){}throw new Error(s)}if(!n||!n.key)throw new Error(n&&n.error||"B2 tak bagi key");return"b2:"+n.key}catch(a){if(t<3)await new Promise(n=>setTimeout(n,1200));else window._b2err=a.message||"Failed to fetch"}}try{say("B2 gagal: "+window._b2err);await new Promise(i=>setTimeout(i,4e3));say("Cuba Supa\
base…");const t=(e.name.split(".").pop()||"bin").toLowerCase(),a=S.user.id+"/"+Date.now()+"."+t;const{error:n}=await db.storage.from("media").upload(a,e);if(n)throw n;return db.storage.from("media").getPublicUrl(a).data.publicUrl}catch(t){say("Upload gagal dua-dua: "+(t.message||t));return null}}const LAGU=[1,2,3,4,5,6,7,8,9,10].map(e=>({name:["Chill Vibes","Happy Day","Night Drive","Love Song",
"Party Beat","Sad Piano","Rock Energy","Morning","Dream","Dance"][e-1]+" - MyChat",url:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-"+e+".mp3"}));let laguAudio=null,laguBtn=null;let laguToken=0;function hentiLaguSaja(){laguToken++;try{if(laguAudio)laguAudio.pause()}catch(e){}if(laguBtn){delete laguBtn.dataset.laguLoading;laguBtn.textContent=laguBtn.textContent.replace("\u23f8\ufe0f","\u{1F3B5}").replace("\u23f8","\u{1F3B5}")}}function mainLagu(e,t){if(laguBtn===t&&laguAudio){if(!laguAudio.paused){laguAudio.pause();t.dataset.laguStop="1";t.textContent=t.textContent.replace("⏸️","🎵").replace("\u23f8","🎵")}else{delete t.dataset.laguStop;document.querySelectorAll("video.media").forEach(v=>v.pause());laguAudio.play().catch(()=>{t.textContent=t.textContent.replace("⏸️","🎵")});t.textContent=t.textContent.replace("🎵","⏸️")}return}if(laguBtn===t&&t.dataset.laguLoading){laguToken++;t.dataset.laguStop="1";delete t.dataset.laguLoading;return}if(laguAudio){laguAudio.pause();laguAudio.removeAttribute("src");laguAudio.load()}if(laguBtn)laguBtn.textContent=laguBtn.textContent.replace("⏸️","🎵").replace("\u23f8","🎵");delete t.dataset.laguStop;laguBtn=t;laguAudio=null;t.dataset.laguLoading="1";const my=++laguToken;b2Url(e).then(a=>{if(my!==laguToken||t.dataset.laguStop)return;delete t.dataset.laguLoading;laguAudio=new Audio(a);laguAudio.loop=true;laguBtn=t;document.querySelectorAll("video.media").forEach(v=>v.pause());laguAudio.play().catch(()=>{t.textContent=t.textContent.replace("⏸️","🎵")});t.textContent=t.textContent.replace("🎵","⏸️")}).catch(()=>{delete t.dataset.laguLoading;say("Lagu tak boleh main")})}let laguSentuh=false;document.addEventListener("pointerdown",()=>{laguSentuh=true;document.querySelectorAll("video.media").forEach(e=>{if(!e.paused)e.muted=false})},{once:true});const laguObs=new IntersectionObserver(
e=>{e.forEach(t=>{if(t.isIntersecting&&t.intersectionRatio>.6){if(S.user&&!$("authM").classList.contains("show")&&!t.target.dataset.laguStop&&!t.target.dataset.laguLoading&&(laguBtn!==t.target||!laguAudio||laguAudio.paused))mainLagu(t.target.dataset.laguUrl,t.target)}else if(laguBtn===t.target&&laguAudio&&!laguAudio.paused){laguAudio.pause();t.target.textContent=t.target.textContent.replace("⏸","🎵");void 0}})},{threshold:[0,.6,1]});function laguSentuhan(ev){const x=ev.target;if(!x.closest||x.closest(".laguBar,video,button,a,input,textarea,.modal"))return;laguSentuh=true;if(laguAudio&&!laguAudio.paused)return;if([...document.querySelectorAll("video.media")].some(v=>!v.paused))return;const b=[...document.querySelectorAll("#main .laguBar[data-lagu-url]")].find(n=>{const r=n.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight});if(b&&!b.dataset.laguStop&&!b.dataset.laguLoading)mainLagu(b.dataset.laguUrl,b)}document.addEventListener("touchend",laguSentuhan,true);document.addEventListener("click",laguSentuhan,true);function pilihLagu(e){const t=document.
getElementById("laguModal");if(t)t.remove();const a=el("div","laguModal");a.id="laguModal";const n=el("div","laguBox");n.append(el("h2","","🎵 Pilih Lagu"));const i=document.createElement("input");i.placeholder="Cari lagu…";i.className="laguCari";n.append(i);const s=el("div","laguList");n.append(s);function r(m){const u=el("div","laguRow"),o=el("button","laguPlay","▶"),f=el("div","laguName",
m.name),b=el("button","cta sm","Guna");if(m.img){const w=document.createElement("img");w.src=m.img;w.style.cssText="width:44px;height:44px;border-radius:10px;object-fit:cover";u.append(w)}o.onclick=()=>mainLagu(m.url,o);b.onclick=()=>{if(laguAudio)laguAudio.pause();e(m);a.remove()};u.append(o,f,b);s.append(u)}function p(m=""){s.replaceChildren();LAGU.filter(u=>u.name.toLowerCase().includes(m.toLowerCase())).
forEach(r)}let g=null;async function v(m){if(m.trim().length<2){p(m);return}s.replaceChildren(el("div","laguName","Mencari lagu…"));try{const u=await fetch("https://itunes.apple.com/search?term="+encodeURIComponent(m)+"&media=music&entity=song&limit=25");const o=await u.json();s.replaceChildren();const f=(o.results||[]).filter(b=>b.previewUrl);if(!f.length)return s.append(el("div","laguName","Ta\
k jumpa lagu tu"));f.forEach(b=>r({name:b.trackName+" - "+b.artistName,url:b.previewUrl,img:b.artworkUrl100}))}catch(u){s.replaceChildren(el("div","laguName","Search gagal, cuba lagi"))}}p();i.placeholder="Cari lagu sebenar… contoh Bruno Mars";i.oninput=()=>{clearTimeout(g);g=setTimeout(()=>v(i.value),600)};const c=document.createElement("input");c.type="file";c.accept="audio/*";c.style.display=
"none";const d=el("button","pick","⬆ Upload lagu sendiri MP3");d.onclick=()=>c.click();c.onchange=async()=>{if(!c.files[0])return;d.textContent="Upload lagu…";const m=await uploadFile(c.files[0]);if(m){e({name:c.files[0].name.replace(/\.[^.]+$/,""),url:m});a.remove()}else d.textContent="⬆ Upload lagu sendiri MP3"};const h=el("button","pick","Tutup");h.onclick=()=>{if(laguAudio)laguAudio.pause();
a.remove()};n.append(c,d,h);a.append(n);a.onclick=m=>{if(m.target===a)a.remove()};document.body.append(a)}const stLagu=document.createElement("style");stLagu.textContent=`.box .row{flex-wrap:nowrap;gap:6px}.box .row button{white-space:nowrap;padding:7px 9px;font-size:12px;flex:0 1 auto;min-width:0}.box .row .cta{margin-left:auto;padding:7px 14px}video.prev,video.media{pointer-events:auto!important\
}.laguModal{position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:9999;display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box}.laguBox{background:rgba(20,20,30,.95);backdrop-filter:blur(16px);color:#fff;width:100%;max-width:520px;height:min(92dvh,760px);overflow:hidden;border-radius:22px;padding:16px;box-sizing:border-box;display:flex;flex-direction:column;gap\
:10px}.laguCari{padding:12px;border-radius:14px;border:0;font-size:16px}.laguList{flex:1;overflow-y:auto;min-height:0}.laguRow{display:flex;align-items:center;gap:10px;padding:10px;background:rgba(255,255,255,.08);border-radius:16px;margin-bottom:8px}.laguName{flex:1;font-size:14px}.laguPlay{width:42px;height:42px;border-radius:50%;border:0;background:#fe2c55;color:#fff;font-size:16px}.laguBar{mar\
gin-top:8px;background:rgba(0,0,0,.35);color:#fff;border:0;border-radius:999px;padding:8px 12px;font-size:13px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.laguPilih{font-size:13px;color:#fff;background:rgba(254,44,85,.85);border-radius:999px;padding:8px 12px;margin-top:8px;display:block;text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}`;document.
head.append(stLagu);async function sendPost(e,t,a,n){let i="",s="";if(a){say("Upload…");i=await uploadFile(a);if(!i)return false;s=a.type.startsWith("video")?"video":"image"}let r=e.trim()||" ";if(n)r+="\n[[LAGU:"+encodeURIComponent(n.name)+"|"+encodeURIComponent(n.url)+"]]";const{error:p}=await db.from("posts").insert({user_id:S.user.id,content:r,parent_id:t||null,media_url:i,media_type:s});if(p){
say(p.message);return false}return true}async function toggleLike(e){if(!S.user)return needLogin();const t=S.likes.some(n=>n.post_id===e&&n.user_id===S.user.id);const a=t?await db.from("likes").delete().eq("post_id",e).eq("user_id",S.user.id):await db.from("likes").insert({post_id:e,user_id:S.user.id});a.error?say(a.error.message):load()}async function toggleFollow(e){if(!S.user)return needLogin();
const t=isFollowing(e)?await db.from("follows").delete().eq("follower_id",S.user.id).eq("following_id",e):await db.from("follows").insert({follower_id:S.user.id,following_id:e});t.error?say(t.error.message):load()}async function removePost(e){if(!confirm("Padam siaran ini?"))return;const{error:t}=await db.from("posts").delete().eq("id",e);if(t)return say(t.message);if(S.view.t==="thread"&&S.view.id===
e)back();else load();say("Dipadam")}const vidObs=new IntersectionObserver(e=>{e.forEach(t=>{const a=t.target;if(t.isIntersecting&&t.intersectionRatio>.6){if(+a.dataset.tahan>Date.now())return;if(S.user&&!$("authM").classList.contains("show")){document.querySelectorAll("video.media").forEach(n=>{if(n!==a)n.pause()});hentiLaguSaja();a.muted=!laguSentuh;a.play().catch(()=>{a.muted=true;a.play().catch(()=>{})})}}else a.pause()})},{threshold:[0,.6,1]});function videoSeterusnya(v){const a=[...document.querySelectorAll("#main video.media")],i=a.indexOf(v);if(i<0)return;const n=a[(i+1)%a.length];v.dataset.tahan=Date.now()+1500;if(n!==v)n.scrollIntoView({behavior:"smooth",block:"center"});n.currentTime=0;n.muted=v.muted;n.play().catch(()=>{n.muted=true;n.play().catch(()=>{})})}function balutVideo(e,t){
const a=el("div");a.style.cssText="position:relative;display:block";e.muted=true;e.addEventListener("click",()=>{laguSentuh=true;if(e.paused){hentiLaguSaja();e.muted=false;e.play().catch(()=>{})}else if(e.muted){hentiLaguSaja();e.muted=false}else e.pause()});a.append(e);if(t){e.loop=false;e.addEventListener("ended",()=>videoSeterusnya(e));setTimeout(()=>vidObs.observe(e),50)}return a}function composer(e,t,a,n){const i=el("div","box"),s=document.createElement("textarea");s.placeholder=
e;s.maxLength=500;let r=null,p=null;const g=el("div"),v=el("div","row"),c=el("span","","0/500"),d=el("button","cta",t?"Balas":"Siar");d.disabled=true;function h(u,o){const f=document.createElement("input");f.type="file";f.accept=o;f.style.display="none";const b=el("button","pick",u);b.onclick=()=>{if(!S.user)return needLogin();f.click()};f.onchange=()=>{if(!f.files[0])return;r=f.files[0];g.replaceChildren(
el("div","","✓ "+r.name.slice(0,28)));const w=document.createElement(r.type.startsWith("video")?"video":"img");w.className="prev";w.src=URL.createObjectURL(r);if(w.tagName==="VIDEO"){w.controls=true;w.playsInline=true;w.preload="metadata"}g.append(w.tagName==="VIDEO"?balutVideo(w):w);d.disabled=false};i.append(f);return b}s.oninput=()=>{c.textContent=s.value.length+"/500";d.disabled=!s.value.trim()&&
!r&&!p};d.onclick=async()=>{if(!S.user)return needLogin();d.disabled=true;d.textContent="Tunggu…";if(await(n||sendPost)(s.value,t,r,p)){s.value="";r=null;p=null;g.replaceChildren();c.textContent="0/500";if(a)a();if(!n)load()}d.textContent=n?"Hantar":t?"Balas":"Siar";d.disabled=false};const m=el("button","pick","🎵 Lagu");m.onclick=()=>{if(!S.user)return needLogin();pilihLagu(u=>{p=u;d.disabled=
false;let o=i.querySelector(".laguPilih");if(!o){o=el("div","laguPilih");i.append(o)}o.textContent="🎵 "+u.name+"  ✕";o.onclick=()=>{p=null;o.remove()}})};v.append(h("🖼 Gambar","image/*"),h("🎥 Video","video/*"),m,c,d);i.append(s,g,v);return i}function card(e,t){const a=el("div","post"+(t?" sub":"")),n=prof(e.user_id),i=el("div","who"),s=el("b","",n.name||n.username);s.onclick=u=>{u.stopPropagation();
go({t:"profile",id:e.user_id})};i.append(avatar(n),s,el("span","",""+n.username+" · "+ago(e.created_at)));a.append(i);let r=e.content,p=null;const g=r.match(/\[\[LAGU:([^|]+)\|([^\]]+)\]\]/);if(g){p={name:decodeURIComponent(g[1]),url:decodeURIComponent(g[2])};r=r.replace(g[0],"").trim()}if(r.trim())a.append(el("div","txt",r));if(e.media_url){const u=document.createElement(e.media_type==="video"?
"video":e.media_type==="audio"?"audio":"img");if(e.media_type==="audio"){u.controls=true;u.preload="metadata";u.style.width="100%"}if(e.media_type==="video"){u.controls=true;u.playsInline=true;u.preload="metadata"}u.className=e.media_type==="audio"?"suara":"media";b2Url(e.media_url).then(o=>{u.src=o;if(e.media_type==="video")u.load()}).catch(()=>{if(!e.media_url.startsWith("b2:"))u.src=e.media_url});
u.onclick=o=>o.stopPropagation();a.append(e.media_type==="video"?balutVideo(u,true):u)}if(p){const u=el("button","laguBar","🎵 "+p.name);u.dataset.laguUrl=p.url;u.onclick=o=>{o.stopPropagation();laguSentuh=true;mainLagu(p.url,u)};a.append(u);setTimeout(()=>laguObs.observe(u),50)}const v=el("div","acts"),c=S.likes.filter(u=>u.post_id===e.id).length,d=S.user&&S.likes.some(u=>u.post_id===e.id&&u.user_id===
S.user.id);const h=el("button",d?"on":"",(d?"♥ ":"♡ ")+c);h.onclick=u=>{u.stopPropagation();toggleLike(e.id)};v.append(h);if(!t)v.append(el("button","","💬 "+S.posts.filter(u=>u.parent_id===e.id).length));const m=el("button","","🔖 Simpan");m.onclick=u=>{u.stopPropagation();let o=[];try{o=JSON.parse(localStorage.getItem("mychat_saves")||"[]")}catch(f){}o=o.includes(e.id)?o.filter(f=>f!==e.
id):[e.id,...o];localStorage.setItem("mychat_saves",JSON.stringify(o));say(o.includes(e.id)?"Disimpan dalam profil":"Dibuang dari simpanan")};v.append(m);if(S.user&&S.user.id===e.user_id){const u=el("button","","Padam");u.onclick=o=>{o.stopPropagation();removePost(e.id)};v.append(u)}a.append(v);if(!t)a.onclick=()=>go({t:"thread",id:e.id});return a}function userRow(e){const t=el("div","user"),a=el(
"div","l"),n=el("div");n.append(el("b","",e.name||e.username),el("small","",""+e.username));a.append(avatar(e),n);a.onclick=()=>go({t:"profile",id:e.id});t.append(a);if(!S.user||S.user.id!==e.id){const i=isFollowing(e.id),s=el("button",i?"pill":"cta sm",i?"Mengikuti":"Ikut");s.onclick=()=>toggleFollow(e.id);t.append(s)}return t}const empty=e=>el("div","empty",e);function render(){if(S.view.t==="d\
m"&&window.kemasDm&&window.kemasDm(S.view.id))return;if(S.view.t!=="youtube")ytKeKecil();const e=$("main");e.replaceChildren();document.querySelectorAll("#nav [data-t]").forEach(a=>a.classList.toggle("on",a.dataset.t===S.view.t));const t=S.view;({home:()=>home(e),thread:()=>thread(e,t.id),search:()=>window.kedai(e),youtube:()=>ytDesk(e),activity:()=>activity(e),bilik:()=>window.bilik(e),chat:()=>chat(
e),dm:()=>window.papanDm(e,t.id),profile:()=>profile(e,t.id)}[t.t]||(()=>home(e)))()}function home(e){const t=el("div","tabs");[["foryou","Untuk Anda"],["following","Mengikuti"]].forEach(([i,s])=>{const r=el("button",S.mode===i?"on":"",s);r.onclick=()=>{S.mode=i;render()};t.append(r)});S.mode="foryou";const a=el("button","feedToggle","☰");a.onclick=()=>{S.feedShow=S.feedShow===false;render()};
e.append(a);if(S.feedShow===false)return;let n=S.posts.filter(i=>!i.parent_id);if(S.mode==="following"){if(!S.user)return e.append(empty("Log masuk dahulu"));n=n.filter(i=>i.user_id===S.user.id||isFollowing(i.user_id))}if(!n.length)return e.append(empty("Belum ada siaran"));n.forEach(i=>e.append(card(i,false)))}function thread(e,t){const a=el("button","back","← Kembali");a.onclick=back;e.append(
a);const n=S.posts.find(i=>i.id===t);if(!n)return e.append(empty("Siaran dipadam"));e.append(card(n,true),composer("Tulis balasan…",n.id));S.posts.filter(i=>i.parent_id===n.id).reverse().forEach(i=>e.append(card(i,false)))}function ytDesk(e){const t=el("div","ytDesk");const a=el("div","ytHead"),n=el("b","ytLogo","▶ YouTube"),i=document.createElement("input");i.placeholder="Cari";i.className="y\
tSearch";const s=el("button","ytGo","🔍");a.append(n,i,s);const r=el("div","ytChips");const p=el("div","ytPlay");p.id="ytPlayBox";const g=el("div","ytNow");g.id="ytNow";const v=el("div","ytBar");const c=el("button","ytChip","⏭ Seterusnya");c.onclick=()=>ytMain(ytIdx+1);const d=el("button","ytChip","⏹ Berhenti");d.onclick=ytStop;v.append(c,d);const h=el("div","ytGrid3");async function m(u){if(!u)
return;i.value=u;h.replaceChildren(el("div","empty","Mencari…"));try{const o=await fetch("https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=18&regionCode=MY&q="+encodeURIComponent(u)+"&key="+YT_KEY);const f=await o.json();h.replaceChildren();if(f.error)return h.append(el("div","empty",f.error.message));ytList=f.items||[];ytList.forEach((b,w)=>{const E=el("button","y\
tCard3"),M=document.createElement("img");M.src=b.snippet.thumbnails.medium.url;E.append(M,el("b","",b.snippet.title),el("small","",b.snippet.channelTitle));E.onclick=()=>ytMain(w);h.append(E)});if(ytList.length&&!ytPlayer){ytIdx=0;const b=ytList[0];g.replaceChildren(el("b","",b.snippet.title),el("small","",b.snippet.channelTitle));ytKeBesar(p)}if(!h.children.length)h.append(el("div","empty","Tiada\
 video jumpa"))}catch(o){h.replaceChildren(el("div","empty","YouTube gagal: "+o.message))}}["Semua","Muzik","Campuran","Permainan","Berita","Sukan","Filem","Lagu Melayu","Kartun"].forEach((u,o)=>{const f=el("button","ytChip"+(o?"":" on"),u);f.onclick=()=>{r.querySelectorAll(".ytChip").forEach(b=>b.classList.remove("on"));f.classList.add("on");m(u==="Semua"?"video popular malaysia":u)};r.append(f)});
s.onclick=()=>m(i.value.trim());i.onkeydown=u=>{if(u.key==="Enter")s.onclick()};t.append(a,r,p,g,v,h);e.append(t);ytKeBesar(p);if(!ytList.length)m("lagu melayu popular")}function search(e){const t=el("div","box"),a=document.createElement("input");a.placeholder="Cari nama pengguna";a.value=S.q;t.append(a);e.append(t);const n=el("div");e.append(n);const i=()=>{n.replaceChildren();const q=S.q.toLowerCase(),saya=S.user&&S.user.id;const cocok=p=>!q||p.username.toLowerCase().includes(q)||(p.name||"").toLowerCase().includes(q);
const butang=p=>{const c=el("button","cta sm","Chat");c.onclick=()=>go({t:"dm",id:p.id});return c};
const akhir=new Map;if(saya)S.msgs.forEach(m=>{const lain=m.sender_id===saya?m.receiver_id:m.sender_id;if(lain!==saya)akhir.set(lain,m)});
const chat=[...akhir].sort((x,y)=>new Date(y[1].created_at)-new Date(x[1].created_at)).map(([id,m])=>[S.profiles[id],m]).filter(([p])=>p&&cocok(p));
if(chat.length){n.append(el("h3","","💬 Chat saya"));chat.forEach(([p,m])=>{const row=userRow(p);row.querySelectorAll(":scope>button").forEach(x=>x.remove());const teks=String(m.content||"").replace(/\[\[(LAGU|WARNA):[^\]]+\]\]/g,"").trim()||{image:"📷 Gambar",video:"🎥 Video",audio:"🎤 Suara"}[m.media_type]||"Mesej";row.querySelector("small").textContent=(m.sender_id===saya?"Awak: ":"")+teks.slice(0,40)+" · "+ago(m.created_at);row.append(butang(p));n.append(row)})}
const lain=Object.values(S.profiles).filter(p=>cocok(p)&&p.id!==saya&&!akhir.has(p.id));
if(lain.length){n.append(el("h3","","👥 Orang lain"));lain.forEach(p=>{const row=userRow(p);if(saya)row.append(butang(p));n.append(row)})}
if(!chat.length&&!lain.length)n.append(empty("Tiada hasil"))};a.oninput=()=>{S.q=a.value;i()};a.value=S.q;window.segarCari=i;i()}function activity(e){const t=[],a=S.user.id;S.likes.forEach(n=>{const i=S.posts.find(s=>s.id===n.post_id);if(i&&i.user_id===a&&n.user_id!==a)t.push({at:n.created_at,
u:n.user_id,txt:"menyukai siaran anda",snip:i.content,go:{t:"thread",id:i.id}})});S.posts.forEach(n=>{const i=n.parent_id&&S.posts.find(s=>s.id===n.parent_id);if(i&&i.user_id===a&&n.user_id!==a)t.push({at:n.created_at,u:n.user_id,txt:"membalas siaran anda",snip:n.content,go:{t:"thread",id:i.id}})});S.follows.forEach(n=>{if(n.following_id===a)t.push({at:n.created_at,u:n.follower_id,txt:"mula mengik\
uti anda",go:{t:"profile",id:n.follower_id}})});t.sort((n,i)=>new Date(i.at)-new Date(n.at));if(!t.length)return e.append(empty("Belum ada aktiviti"));t.forEach(n=>{const i=el("div","act",""+prof(n.u).username+" "+n.txt+" · "+ago(n.at));if(n.snip)i.append(el("small","",n.snip.slice(0,100)));i.onclick=()=>go(n.go);e.append(i)})}function chat(e){e.append(el("div","box","Pilih orang untuk chat"));const t=Object.
values(S.profiles).filter(a=>a.id!==S.user.id);if(!t.length)return e.append(empty("Belum ada orang lain"));t.forEach(a=>{const n=userRow(a),i=[...S.msgs].reverse().find(r=>r.sender_id===a.id||r.receiver_id===a.id);if(i)n.querySelector("small").textContent=i.content.replace(/\[\[WARNA:[^\]]+\]\]/,"").slice(0,40);const s=el("button","cta sm","Chat");s.onclick=()=>go({t:"dm",id:a.id});n.append(s);e.append(
n)})}function dm(e,t){const a=prof(t),n=el("button","back","← "+a.username);n.onclick=back;e.append(n);const i=el("div","chatbox");S.msgs.filter(v=>v.sender_id===S.user.id&&v.receiver_id===t||v.sender_id===t&&v.receiver_id===S.user.id).forEach(v=>{const c=el("div","bub"+(v.sender_id===S.user.id?" me":""),v.content);c.append(el("small","",ago(v.created_at)));i.append(c)});e.append(i);const s=el(
"div","sendbar"),r=document.createElement("input");r.placeholder="Tulis mesej…";const p=el("button","cta","Hantar"),g=async()=>{const v=r.value.trim();if(!v)return;p.disabled=true;const{error:c}=await db.from("messages").insert({sender_id:S.user.id,receiver_id:t,content:v});p.disabled=false;if(c)return say(c.message);r.value="";load()};p.onclick=g;r.onkeydown=v=>{if(v.key==="Enter")g()};s.append(
r,p);e.append(s)}function profile(e,t){const a=S.profiles[t];if(!a)return e.append(empty("Profil tidak dijumpai"));const n=extra(a),i=el("div","prof");if(a.profile_wallpaper_url){i.style.backgroundSize="cover";i.style.backgroundPosition="center";b2Url(a.profile_wallpaper_url).then(o=>i.style.backgroundImage='linear-gradient(rgba(10,10,30,.35),rgba(10,10,30,.35)),url("'+o+'")').catch(()=>{})}const s=el(
"div","avWrap");s.append(avatar(a,true));i.append(s,el("div","online","● Online"),el("div","profName",a.name||a.username),el("div","profUser",""+a.username));const r=S.posts.filter(o=>o.user_id===t&&!o.parent_id);const p=el("div","btns");if(S.user&&S.user.id===t){const o=el("button","pill","✎ Ubah profil");o.onclick=()=>{$("eUser").value=a.username;$("eName").value=a.name||"";$("editErr").textContent=
"";openM("editM")};const b=el("button","pill","⇪ Kongsi profil");b.onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(location.href);say("Link profil disalin")};p.append(o,b)}else{const o=isFollowing(t),f=el("button",o?"pill":"cta sm",o?"Mengikuti":"Ikut");f.onclick=()=>toggleFollow(t);p.append(f);if(S.user){const b=el(
"button","pill","Chat");b.onclick=()=>go({t:"dm",id:t});p.append(b)}}i.append(p);const g=S.likes.filter(o=>r.some(f=>f.id===o.post_id)).length;const v=el("div","profStats");[[S.follows.filter(o=>o.follower_id===t).length,"Mengikuti"],[S.follows.filter(o=>o.following_id===t).length,"Pengikut"],[g,"Suka"]].forEach(([o,f])=>{const b=el("div");b.append(el("b","",String(o)),el("span","",f));v.append(b)});
i.append(v);e.append(i);let c=[];try{c=JSON.parse(localStorage.getItem("mychat_saves")||"[]")}catch(o){}const d={siaran:r,simpan:S.posts.filter(o=>c.includes(o.id)),like:S.posts.filter(o=>S.user&&S.likes.some(f=>f.post_id===o.id&&f.user_id===S.user.id)),private:[]};const h=el("div","profTabs"),m=el("div","profGrid");function u(o){h.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.
k===o));m.replaceChildren();const f=d[o];if(o==="private")return m.append(empty("🔒 Private kosong"));if(!f.length)return m.append(empty(o==="simpan"?"Belum ada simpanan. Tekan 🔖 Simpan dekat post.":o==="like"?"Belum ada Like":"Belum ada siaran"));f.forEach(b=>{const w=el("div","gi");w.onclick=()=>go({t:"thread",id:b.id});if(b.media_type==="audio")w.append(el("span","","🎤 Suara"));else if(b.
media_url){const E=document.createElement(b.media_type==="video"?"video":"img");E.muted=true;E.playsInline=true;b2Url(b.media_url).then(M=>E.src=M).catch(()=>{});w.append(E,el("span","",b.media_type==="video"?"▶":"🖼"))}else w.append(el("span","",(b.content||"").slice(0,40)));m.append(w)})}[["siaran","▦ Siaran"],["simpan","🔖 Simpan"],["like","♡ Like"],["private","🔒 Private"]].forEach(
([o,f])=>{const b=el("button","",f);b.dataset.k=o;b.onclick=()=>u(o);h.append(b)});e.append(h,m);u("siaran")}if($("saveProf"))$("saveProf").onclick=async()=>{const e=$("eUser").value.trim().toLowerCase();if(!/^[a-z0-9_.]{3,20}$/.test(e))return $("editErr").textContent="Nama pengguna: 3-20 huruf kecil, nombor, _ atau .";$("editErr").textContent="Menyimpan…";const t={id:S.user.id,username:e,name:$(
"eName").value.trim(),bio:"{}"};const a=$("eAvatar").files[0];if(a){try{const s=await createImageBitmap(a),r=document.createElement("canvas"),p=Math.min(400/s.width,400/s.height,1);r.width=s.width*p;r.height=s.height*p;r.getContext("2d").drawImage(s,0,0,r.width,r.height);t.avatar_url=r.toDataURL("image/jpeg",.8)}catch(s){return $("editErr").textContent="Gambar tak boleh baca"}}if(window.pickedPWall)
t.profile_wallpaper_url=window.pickedPWall;const n=$("eWall").files[0];if(n&&!window.pickedPWall){try{$("editErr").textContent="Menyimpan wallpaper profil…";const s=await createImageBitmap(n),r=document.createElement("canvas"),p=Math.min(900/s.width,900/s.height,1);r.width=s.width*p;r.height=s.height*p;r.getContext("2d").drawImage(s,0,0,r.width,r.height);t.profile_wallpaper_url=r.toDataURL("imag\
e/jpeg",.75)}catch(s){return $("editErr").textContent="Wallpaper profil gagal baca gambar"}}const{error:i}=await db.from("profiles").upsert(t,{onConflict:"id"});if(i)return $("editErr").textContent=i.code==="23505"?"Nama pengguna sudah digunakan":i.message;$("eAvatar").value="";$("eWall").value="";window.pickedPWall="";$("editM").classList.remove("show");say("Profil disimpan");load()};if($("plus"))
$("plus").onclick=()=>{if(!S.user)return needLogin();const e=$("postBox");e.replaceChildren(el("h2","","Siaran baharu"));const t=composer("Apa yang sedang berlaku?",null,()=>$("postM").classList.remove("show"));const a=el("button","ghost","Batal");a.onclick=()=>$("postM").classList.remove("show");e.append(t,a);openM("postM")};const WALLS=["https://images.unsplash.com/photo-1507525428034-b723cf961d\
3e?w=900&q=80","https://images.unsplash.com/photo-1519046904884-53103b34b206?w=900&q=80","https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=900&q=80","https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=900&q=80","https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900&q=80"];async function applyWall(e){if(e&&e.includes("1519681393784"))e="";
const t=await b2Url(e||"").catch(()=>"");document.body.style.backgroundImage=t?'linear-gradient(rgba(10,10,30,.35),rgba(10,10,30,.35)),url("'+t+'")':""}async function setWall(e){if(!S.user)return needLogin();applyWall(e);$("wallM").classList.remove("show");const{error:t}=await db.from("profiles").update({wallpaper_url:e||""}).eq("id",S.user.id);if(t)return say(t.message);if(mine())mine().wallpaper_url=
e||"";say("Wallpaper disimpan")}WALLS.push("https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=900&q=80","https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=900&q=80","https://images.unsplash.com/photo-1514565131-fce0801e5785?w=900&q=80","https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=900&q=80","https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=900\
&q=80","https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=900&q=80","https://images.unsplash.com/photo-1493514789931-586cb221d7a7?w=900&q=80","https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80","https://images.unsplash.com/photo-1538370965046-79c0d6907d47?w=900&q=80");WALLS.forEach(e=>{const t=document.createElement("img");t.src=e;t.onclick=()=>setWall(e);if($("w\
alls"))$("walls").append(t);const a=document.createElement("img");a.src=e;a.onclick=()=>{window.pickedPWall=e;if($("eWall"))$("eWall").value="";document.querySelectorAll("#pwalls img").forEach(n=>n.style.outline="");a.style.outline="3px solid #e021c8";$("editErr").textContent="Wallpaper profil dipilih. Tekan Simpan."};if($("pwalls"))$("pwalls").append(a)});if($("wallBtn"))$("wallBtn").onclick=()=>S.
user?openM("wallM"):needLogin();if($("wallUse"))$("wallUse").onclick=()=>{const e=$("wallLink").value.trim();if(e)setWall(e)};if($("wallReset"))$("wallReset").onclick=()=>setWall("");if($("wallFile"))$("wallFile").onchange=async()=>{const e=$("wallFile").files[0];if(!e||!S.user)return needLogin();say("Upload wallpaper…");const t=await uploadFile(e);if(t)setWall(t)};const RADIOS=[{name:"Sinar FM",
q:"sinar",logo:"https://i.ibb.co/PGJ5mbjc/Sinar-FM.png",url:"https://stream.rcs.revma.com/azatk0tbv4uvv"},{name:"Suria FM",q:"suria",logo:"https://i.ibb.co/vFDYQyD/Suria-FM.png",url:""},{name:"Era FM",q:"era",logo:"https://i.ibb.co/4Zjg6HVp/Era-FM.png",url:""},{name:"Hot FM",q:"hot",logo:"https://i.ibb.co/1YSgVKgQ/Hot-FM.png",url:""},{name:"Klasik Nasional",q:"klasik",logo:"https://i.ibb.co/7tkMbQ\
DX/Klasik-Nasional.png",url:""},{name:"Nasional FM",q:"nasional",logo:"https://i.ibb.co/HT22Mbdy/Nasional-FM-ganti-KLfm.png",url:"https://playerservices.streamtheworld.com/api/livestream-redirect/NASIONAL_FM.mp3"}];const radioAudio=new Audio;radioAudio.preload="none";async function radioUrl(e){if(e.url)return e.url;for(const t of["de1","de2","nl1","at1"]){try{const a=await fetch("https://"+t+".api\
.radio-browser.info/json/stations/search?name="+e.q+"&country=Malaysia&hidebroken=true&order=clickcount&reverse=true&limit=30");const n=(await a.json()).find(i=>i.name.toLowerCase().includes(e.q)&&(i.url_resolved||i.url));if(n)return e.url=n.url_resolved||n.url}catch(a){}}return""}RADIOS.forEach(e=>{const t=document.createElement("button");t.innerHTML='<img src="'+e.logo+'" alt="">'+e.name;t.onclick=
async()=>{document.querySelectorAll(".radios button").forEach(n=>n.classList.remove("on"));t.classList.add("on");$("radioNow").textContent="Cari siaran "+e.name+"…";const a=await radioUrl(e);if(!a)return $("radioNow").textContent=e.name+" tak jumpa siaran";radioAudio.src=a;try{await radioAudio.play();$("radioNow").textContent="▶ "+e.name}catch(n){$("radioNow").textContent=e.name+" tak boleh ma\
in"}};$("radios").append(t)});if($("radioBtn"))$("radioBtn").onclick=()=>openM("radioM");if($("radioStop"))$("radioStop").onclick=()=>{radioAudio.pause();radioAudio.removeAttribute("src");radioAudio.load();$("radioNow").textContent="Berhenti"};let anonId="awam-"+Math.random().toString(36).slice(2,10);const myId=()=>S.user?S.user.id:anonId;const myName=()=>S.user?prof(S.user.id).name||prof(S.user.id).
username:"Awam";let cPeer=null,cStream=null,cRoom="",cChan=null,cHost=false,myLive=null,curLive=null,cBusy=false,myPeerId="",cViewer="",cCall=null,sesi=0,wl=null;const blocked=new Set;const PEER_OPT={config:{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:global.stun.twilio.com:3478"},{urls:["turn:openrelay.metered.ca:80","turn:openrelay.metered.ca:443","turn:openrelay.metered.ca:443\
?transport=tcp"],username:"openrelayproject",credential:"openrelayproject"}]}};async function wakeOn(){try{if(!navigator.wakeLock||wl)return;wl=await navigator.wakeLock.request("screen");wl.addEventListener("release",()=>{wl=null})}catch(e){wl=null}}function wakeOff(){try{if(wl)wl.release()}catch(e){}wl=null}document.addEventListener("visibilitychange",()=>{const e=$("callScreen");if(document.visibilityState===
"visible"&&e&&e.classList.contains("show"))wakeOn()});
/* TAMAT BAHAGIAN 1 */

function openCall(e,t,a){const n=$("callVideo");$("callName").textContent=e;n.muted=a;n.playsInline=true;n.autoplay=true;if(n.srcObject!==t)n.srcObject=t;$("callScreen").classList.add("show");wakeOn();n.onloadedmetadata=()=>n.play().catch(()=>{});n.play().catch(()=>{if(!t)return;say("Tekan skrin untuk mula");$("callScreen").addEventListener("cl\
ick",()=>n.play().catch(()=>{}),{once:true})})}function addSmall(e,t){const a=el("div","callSmall"),n=document.createElement("video");n.autoplay=true;n.playsInline=true;n.muted=true;n.srcObject=e;a.append(n,el("span","",t));$("callTop").append(a);n.play().catch(()=>{})}function addMsg(e,t){const a=el("div","callMsg");a.textContent=e+": "+t;$("callMsgs").append(a);$("callMsgs").scrollTop=99999}async function loadLives(){
const{data:e,error:t}=await db.from("lives").select("*").eq("is_live",true).gt("created_at",new Date(Date.now()-9e4).toISOString()).order("created_at",{ascending:false});const a=$("liveList");a.replaceChildren();if(t){a.append(el("div","empty",t.message));return}let n=[...new Map((e||[]).map(i=>[i.user_id,i])).values()];if(window.liveCountry)n=n.filter(i=>{try{return(JSON.parse(prof(i.user_id).bio||
"{}").location||"").toLowerCase().includes(window.liveCountry)}catch(s){return false}});if(window.liveTab==="Recommend")n=[...n].sort(()=>Math.random()-.5);if(!n.length){a.append(el("div","empty",window.liveCountry?"Belum ada orang live dari negara ni":"Belum ada orang live"));return}n.forEach(i=>{const s=prof(i.user_id),r=el("button","liveBox");if(s.avatar_url)r.style.backgroundImage='linear-grad\
ient(rgba(0,0,0,.15),rgba(0,0,0,.55)),url("'+s.avatar_url+'")';r.append(el("span","liveFlag","🇲🇾"),el("span","liveTag","🔴 LIVE"),el("span","roomTag","👁 Video Room"),el("b","",s.name||s.username),el("small","",""+s.username));r.onclick=()=>joinLive(i);a.append(r)})}document.querySelectorAll(".liveCountries span").forEach(e=>{e.style.cursor="pointer";e.onclick=()=>{const t=e.textContent.
replace(/[^A-Za-z ]/g,"").trim().toLowerCase();window.liveCountry=window.liveCountry===t?"":t;document.querySelectorAll(".liveCountries span").forEach(a=>a.style.outline="");if(window.liveCountry)e.style.outline="2px solid #e021c8";loadLives()}});document.querySelectorAll(".liveTabs span").forEach(e=>{e.style.cursor="pointer";e.onclick=()=>{window.liveTab=e.textContent.trim();document.querySelectorAll(
".liveTabs span").forEach(t=>t.classList.toggle("on",t===e));loadLives()}});function lepasTetamu(){cBusy=false;cViewer="";const e=cCall;cCall=null;if(e){try{e.close()}catch(t){}}if(cHost&&cStream&&$("callScreen")&&$("callScreen").classList.contains("show")){$("callTop").replaceChildren();openCall("🔴 Live kau",cStream,true)}}function listenRoom(){if(cChan)db.removeChannel(cChan);const e=sesi;cChan=
db.channel("room-"+cRoom).on("broadcast",{event:"msg"},({payload:t})=>addMsg(t.name,t.text)).on("broadcast",{event:"busy"},async({payload:t})=>{if(e!==sesi||cHost||t.to!==myPeerId||$("callVideo").srcObject)return;say("Live tu dah cukup 2 orang, cari lain");const a=curLive;await endCall();curLive=a;randomLive()}).on("broadcast",{event:"leave"},({payload:t})=>{if(e!==sesi||!cHost||t.id!==cViewer)return;
lepasTetamu()}).on("broadcast",{event:"end"},()=>{if(e!==sesi||cHost)return;say("Live telah tamat");endCall()}).on("broadcast",{event:"watch"},({payload:t})=>{if(e!==sesi||!cHost||!cPeer||!cStream)return;if(cBusy&&cViewer===t.id)return;if(cBusy&&cCall&&cCall.peerConnection&&["closed","failed","disconnected"].includes(cCall.peerConnection.iceConnectionState))lepasTetamu();if(cBusy){cChan.send({type:"\
broadcast",event:"busy",payload:{to:t.id}});return}cBusy=true;cViewer=t.id;const a=cPeer.call(t.id,cStream);cCall=a;a.on("stream",n=>{openCall("🔴 "+(t.name||"Tetamu"),n,false);if(!$("callTop").children.length)addSmall(cStream,"Kau")});a.on("close",()=>{if(cCall===a)lepasTetamu()});a.on("error",()=>{if(cCall===a)lepasTetamu()})}).subscribe()}async function startLive(){if(!S.user)return needLogin();
try{cStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user"},audio:true})}catch(a){return say("Kamera/mik tak dibenarkan")}const e=++sesi;let t=false;cHost=true;cViewer="";cCall=null;cRoom="mychat-"+S.user.id.slice(0,8)+"-"+Date.now();cPeer=new Peer(cRoom,PEER_OPT);cPeer.on("open",async()=>{if(t||e!==sesi)return;t=true;await db.from("lives").update({is_live:false}).eq("user_id",
S.user.id);const{data:a,error:n}=await db.from("lives").insert({user_id:S.user.id,title:"Live "+(mine()?.username||""),room:cRoom,is_live:true}).select().single();if(n)return say(n.message);myLive=a.id;clearInterval(window._liveBeat);window._liveBeat=setInterval(()=>{if(myLive)db.from("lives").update({created_at:new Date().toISOString()}).eq("id",myLive)},2e4);$("liveM").classList.remove("show");$(
"callTop").replaceChildren();$("callMsgs").replaceChildren();openCall("🔴 Live kau",cStream,true);listenRoom()});cPeer.on("call",a=>{a.answer(cStream);if(!a.metadata?.watch)a.on("stream",n=>addSmall(n,a.metadata?.name||"Tetamu"))});cPeer.on("disconnected",()=>{if(cPeer&&!cPeer.destroyed&&e===sesi)cPeer.reconnect()});cPeer.on("error",a=>say("Live: "+a.type))}async function joinLive(e){curLive=e;cHost=
false;cRoom=e.room;cBusy=false;cViewer="";cCall=null;myPeerId="";const t=++sesi;cPeer=new Peer(PEER_OPT);let a=false,n=false;const i=r=>{if(n||t!==sesi)return;n=true;let p=0;const g=()=>{if(t!==sesi||$("callVideo").srcObject||p++>20)return;cChan.send({type:"broadcast",event:"watch",payload:{id:r,name:myName()}});setTimeout(g,1500)};setTimeout(g,300);try{const v=cPeer.connect(e.room);v.on("open",()=>{
try{v.close()}catch(c){}})}catch(v){}};cPeer.on("open",r=>{myPeerId=r;if(a)i(r)});cPeer.on("disconnected",()=>{if(cPeer&&!cPeer.destroyed&&t===sesi)cPeer.reconnect()});cPeer.on("error",async r=>{if(t!==sesi)return;if(r.type==="peer-unavailable"){await db.from("lives").update({is_live:false}).eq("id",e.id);say("Orang tu dah tak live, cari lain");await endCall();curLive=e;randomLive();return}say("Li\
ve: "+r.type)});let s=null;try{s=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user"},audio:true})}catch(r){s=null;say("Kamera tak dibenarkan, tengok saja")}if(t!==sesi){if(s)s.getTracks().forEach(r=>r.stop());return}cStream=s;$("liveM").classList.remove("show");$("callTop").replaceChildren();$("callMsgs").replaceChildren();openCall("Sambung live…",null,false);if(cStream)addSmall(
cStream,"Kau");listenRoom();cPeer.on("call",r=>{if(t!==sesi)return;r.answer(cStream||new MediaStream);r.on("stream",p=>openCall("🔴 "+e.title,p,false));r.on("close",()=>{if(t!==sesi)return;say("Live telah tamat");endCall()})});a=true;if(cPeer.open&&cPeer.id)i(cPeer.id);setTimeout(()=>{if(t!==sesi||$("callVideo").srcObject||cHost)return;say("Tak dapat sambung, cuba lagi atau cari lain");endCall()},
25e3)}async function endCall(){sesi++;const e=cHost,t=cChan,a=myPeerId;if(t){try{await Promise.race([t.send({type:"broadcast",event:e?"end":"leave",payload:{id:a}}),new Promise(n=>setTimeout(n,400))])}catch(n){}}clearInterval(window._liveBeat);if(e&&myLive)await db.from("lives").update({is_live:false}).eq("id",myLive);myLive=null;cHost=false;cBusy=false;cViewer="";cCall=null;myPeerId="";if(cStream)
cStream.getTracks().forEach(n=>n.stop());if(cPeer)cPeer.destroy();if(cChan)db.removeChannel(cChan);cPeer=cStream=cChan=null;$("callVideo").srcObject=null;$("callScreen").classList.remove("show");wakeOff()}async function randomLive(){const{data:e,error:t}=await db.from("lives").select("*").eq("is_live",true).gt("created_at",new Date(Date.now()-9e4).toISOString()).order("created_at",{ascending:false});
if(t)return say(t.message);const a=(e||[]).filter(n=>!blocked.has(n.user_id)&&(!S.user||n.user_id!==S.user.id)&&(!curLive||n.id!==curLive.id));if(!a.length){if(curLive)return say("Tiada orang lain live sekarang");say("Belum ada orang, kau mula dulu");return startLive()}joinLive(a[Math.floor(Math.random()*a.length)])}async function nextLive(){const e=curLive;await endCall();curLive=e;randomLive()}if($(
"liveRandom"))$("liveRandom").onclick=()=>{curLive=null,cBusy=false,myPeerId="";randomLive()};if($("callNext"))$("callNext").onclick=nextLive;if($("callBlock"))$("callBlock").onclick=async()=>{if(curLive)blocked.add(curLive.user_id);say("Dah block, tukar orang");nextLive()};if($("liveBtn"))$("liveBtn").onclick=()=>{openM("liveM");$("liveStart").style.display=S.user?"":"none";loadLives()};if($("liv\
eStart"))$("liveStart").onclick=startLive;if($("callEnd"))$("callEnd").onclick=async()=>{await endCall();say("⏹ Live telah ditamatkan")};if($("callMic"))$("callMic").onclick=()=>{if(!cStream)return;const e=cStream.getAudioTracks()[0];e.enabled=!e.enabled;$("callMic").textContent=e.enabled?"🎤":"🔇"};if($("callCam"))$("callCam").onclick=()=>{if(!cStream)return;const e=cStream.getVideoTracks()[0];
e.enabled=!e.enabled;$("callCam").textContent=e.enabled?"🎥":"🚫"};function sendCallMsg(){const e=$("callInput").value.trim();if(!e||!cChan)return;addMsg(myName(),e);$("callInput").value="";cChan.send({type:"broadcast",event:"msg",payload:{name:myName(),text:e}})}if($("callSend"))$("callSend").onclick=sendCallMsg;if($("callInput"))$("callInput").onkeydown=e=>{if(e.key==="Enter")sendCallMsg()};
refreshUser();let ytPlayer=null,ytList=[],ytIdx=0,ytBerhenti=false,ytBox=null;document.addEventListener("click",e=>{if(e.target.closest("#ytBtn")){const t=document.getElementById("topMenu");if(t)t.classList.add("sembunyi");S.view={t:"youtube"};S.hist=[];render()}});function ytWrapBuat(){let e=$("ytWrap");if(e)return e;e=el("div","ytWrap");e.id="ytWrap";const t=el("div","ytHolder");t.id="ytHolder";
t.style.cssText="width:100%;height:100%";const a=el("div","ytMiniBar"),n=el("span","ytMiniTitle","YouTube");n.id="ytMiniTitle";const i=el("button","","⏸"),s=el("button","","⏭"),r=el("button","","✕");i.onclick=()=>{if(!ytPlayer)return;if(ytPlayer.getPlayerState()===1){ytPlayer.pauseVideo();i.textContent="▶"}else{ytBerhenti=false;ytPlayer.playVideo();i.textContent="⏸"}};s.onclick=()=>ytMain(
ytIdx+1);r.onclick=()=>{ytStop();e.remove();ytPlayer=null;render()};const p=el("span","ytSeret","✥");a.append(p,n,i,s,r);e.append(t,a);document.body.append(e);return e}function ytBuatPlayer(){const e=$("ytHolder");if(!e||!ytList[ytIdx])return;e.replaceChildren();const t=el("div","");t.id="ytFrame";t.style.cssText="width:100%;height:100%";e.append(t);const a=()=>{ytPlayer=new YT.Player("ytFrame",
{width:"100%",height:"100%",videoId:ytList[ytIdx].id.videoId,playerVars:{playsinline:1,rel:0,autoplay:1},events:{onStateChange:n=>{if(n.data===YT.PlayerState.ENDED&&!ytBerhenti)ytMain(ytIdx+1)}}})};if(window.YT&&YT.Player)a();else{window.onYouTubeIframeAPIReady=a;const n=document.createElement("script");n.src="https://www.youtube.com/iframe_api";document.head.append(n)}}function ytSusun(){const e=$(
"ytWrap");if(!e)return;const t=e.classList.contains("mini")?null:ytBox;if(t&&t.isConnected){const a=t.getBoundingClientRect();e.style.position="fixed";e.style.left=a.left+"px";e.style.top=a.top+"px";e.style.width=a.width+"px";e.style.transform="none";e.style.bottom="auto";e.style.height=e.classList.contains("mini")?"auto":a.height+"px"}}(function e(){ytSusun();requestAnimationFrame(e)})();function ytKeKecil(){
const e=$("ytWrap");if(!e||!ytList.length)return;e.classList.add("mini");if(e.parentNode!==document.body)document.body.append(e);e.style.cssText="position:fixed;z-index:9999;width:min(52vw,200px);left:50%;transform:translateX(-50%);top:64px;bottom:auto;height:auto;background:#000;border-radius:14px;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.7)";const t=$("ytHolder");if(t)t.style.cssText="w\
idth:100%;aspect-ratio:16/9";ytSusun()}function ytKeBesar(e){const t=ytWrapBuat();ytBox=e;t.classList.remove("mini");if(t.parentNode!==document.body)document.body.append(t);t.style.cssText="position:fixed;z-index:60;background:#000;border-radius:12px;overflow:hidden";const a=$("ytHolder");if(a)a.style.cssText="width:100%;height:100%";if(!ytPlayer)ytBuatPlayer();const n=ytList[ytIdx];if(n)$("ytMini\
Title").textContent=n.snippet.title;ytSusun()}function ytMain(e){if(!ytList.length)return;ytBerhenti=false;ytIdx=(e+ytList.length)%ytList.length;const t=ytList[ytIdx];const a=$("ytNow");if(a)a.replaceChildren(el("b","",t.snippet.title),el("small","",t.snippet.channelTitle));const n=$("ytMiniTitle");if(n)n.textContent=t.snippet.title;if(ytPlayer&&ytPlayer.loadVideoById)ytPlayer.loadVideoById(t.id.videoId);else
ytBuatPlayer()}function ytStop(){ytBerhenti=true;if(ytPlayer&&ytPlayer.stopVideo)ytPlayer.stopVideo()}(function(){const e=["Live","YouTube","Radio","Wallpaper","Log keluar","Log masuk"];function t(){document.querySelectorAll("button,a,div").forEach(d=>{const h=(d.textContent||"").trim().replace(/\s+/g," ");if(d.id!=="btnMeet"&&d.id!=="btnBalik"&&e.some(m=>h===m||h.endsWith(" "+m))&&d.children.length<=
3){d.classList.remove("noKotak");const m=d.parentElement;if(m&&(m.textContent||"").trim().replace(/\s+/g," ")===h)m.classList.remove("noKotak")}})}function a(){document.querySelectorAll("button,div").forEach(d=>{const h=(d.textContent||"").trim();if((h==="▼ ▲"||h==="▼▲")&&d.children.length<3&&d.id!=="menuArrow"&&!d.classList.contains("feedToggle"))d.remove()})}t();a();new MutationObserver(()=>{t();
a()}).observe(document.body,{childList:true,subtree:true});const n=document.getElementById("menuArrow");if(n)n.onclick=()=>document.getElementById("topMenu")?.classList.toggle("sembunyi");function c(){document.getElementById("ytHomeBox")?.remove();const d=document.getElementById("ytWrap");if(!d)return;const h=d.querySelector(".ytMiniBar");if(!h)return;if(!h.querySelector(".ytSeret")){const o=document.createElement("span");o.className="ytSeret";o.textContent="✥";h.prepend(o)}let m=d.querySelector(".ytSeretVideo");if(!m){m=document.createElement(
"div");m.className="ytSeretVideo";d.appendChild(m)}if(d.dataset.drag)return;d.dataset.drag="1";function u(o,f){o.addEventListener("pointerdown",b=>{if(b.target.closest&&b.target.closest("button"))return;if(!d.classList.contains("mini"))return;const w=d.getBoundingClientRect();const E=b.clientX-w.left,M=b.clientY-w.top;let R=!f,N=Date.now();const q=f?setTimeout(()=>{R=true;if(navigator.vibrate)navigator.
vibrate(30)},350):null;try{o.setPointerCapture(b.pointerId)}catch(x){}function l(x){if(!R)return;d.style.transform="none";d.style.bottom="auto";const T=Math.max(0,Math.min(innerWidth-d.offsetWidth,x.clientX-E));const C=Math.max(0,Math.min(innerHeight-d.offsetHeight,x.clientY-M));d.style.setProperty("left",T+"px","important");d.style.setProperty("top",C+"px","important");d.style.setProperty("transf\
orm","none","important");d.style.setProperty("bottom","auto","important")}function k(){if(q)clearTimeout(q);o.removeEventListener("pointermove",l);o.removeEventListener("pointerup",k);o.removeEventListener("pointercancel",k);if(f&&!R&&Date.now()-N<350){const x=h.querySelectorAll("button")[0];if(x)x.click()}}o.addEventListener("pointermove",l);o.addEventListener("pointerup",k);o.addEventListener("p\
ointercancel",k);b.preventDefault()})}u(h,false);u(m,true)}c();new MutationObserver(()=>{c()}).observe(document.body,{childList:true,subtree:true})})();setInterval(()=>{const e=document.getElementById("btnApk");if(e)e.style.display=S.user?"none":""},500);;if(matchMedia("(display-mode: standalone)").matches||document.referrer.includes("android-app://"))document.getElementById("btnApk").remove();
;(function(){const e=document.createElement("style");e.textContent=`
audio.suara{display:block;margin-top:8px}
#btnVoiceRec{border:0;border-radius:50%;width:40px;height:40px;background:rgba(255,255,255,.85);font-size:20px;cursor:pointer;flex-shrink:0}
#btnVoiceRec.rec{background:#ff2d55;color:#fff;animation:vpulse 1s infinite}
@keyframes vpulse{50%{transform:scale(1.12)}}
`;document.head.appendChild(e);let t,a=[],n=0,i="",s=null;window.startVoiceComment=async function(p,g){if(t&&t.state==="recording"){t.stop();return}let v;try{v=await navigator.mediaDevices.getUserMedia({audio:true})}catch(d){alert("Benarkan mic dulu");return}a=[];i="";n=Date.now();t=new MediaRecorder(v);p.classList.add("rec");p.textContent="■";const c=window.SpeechRecognition||window.webkitSpeechRecognition;
if(c){s=new c;s.lang="ms-MY";s.continuous=true;s.interimResults=true;s.onresult=d=>{i=[...d.results].map(h=>h[0].transcript).join(" ")};try{s.start()}catch(d){}}t.ondataavailable=d=>a.push(d.data);t.onstop=()=>{p.classList.remove("rec");p.textContent="🎤";v.getTracks().forEach(d=>d.stop());try{s&&s.stop()}catch(d){}g(new Blob(a,{type:"audio/webm"}),(Date.now()-n)/1e3,i.trim())};t.start();setTimeout(
()=>{if(t.state==="recording")t.stop()},6e4)};window.hantarKomenSuara=function(p){if(!S.user){needLogin();return}const g=S.view.id,v=S.view.t==="bilik",c=S.view.t==="dm";startVoiceComment(p,async(d,h,m)=>{const u=new File([d],"suara_"+Date.now()+".webm",{type:"audio/webm"});const o=await uploadFile(u);if(!o)return;if(v)return window.simpanBilik(m||" ",o,"audio");if(c)return window.simpanDm(g,m||" ",
o,"audio");const{error:f}=await db.from("posts").insert({user_id:S.user.id,content:m||" ",parent_id:g,media_url:o,media_type:"audio"});if(f){alert("Suara dah upload, tapi simpan balasan gagal: "+f.message);return}say("Balasan suara dihantar");load()})};function r(){if(document.getElementById("btnVoiceRec"))return;const p=document.querySelector('input[placeholder*="balasan" i],textarea[placeholder*\
="balasan" i],textarea[placeholder*="kepada semua" i],textarea[placeholder*="Tulis mesej" i],input[placeholder*="komen" i],input[placeholder*="comment" i],textarea[placeholder*="komen" i],#commentInput,#komenInput,#inputKomen');if(!p)return;const g=document.createElement("button");g.id="btnVoiceRec";g.type="button";g.textContent="🎤";g.onclick=()=>hantarKomenSuara(g);const v=p.parentNode.querySelector(
".row .cta");if(v&&v.parentNode){v.parentNode.insertBefore(g,v)}else{p.parentNode.insertBefore(g,p.nextSibling)}}setInterval(r,1e3);r()})();;(function(){let e=false;window.rakamVideo=t;async function t(){if(!S.user)return needLogin();if(e)return;e=true;const n=S.view.id,i=S.view.t==="bilik",s=S.view.t==="dm";let r;try{r=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},
height:{ideal:480}},audio:true})}catch(w){e=false;return say("Kamera/mik tak dibenarkan")}const p=el("div");p.style.cssText="position:fixed;inset:0;z-index:100005;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:14px;box-sizing:border-box";const g=document.createElement("video");g.muted=true;g.autoplay=true;g.playsInline=true;g.srcObject=
r;g.style.cssText="max-width:100%;max-height:75%;border-radius:18px;transform:scaleX(-1)";const v=el("div","","Merakam 0s");v.style.color="#fff";const c=el("button","cta","■ Stop & Hantar"),d=el("button","ghost","Batal");p.append(g,v,c,d);document.body.append(p);let h;try{h=new MediaRecorder(r,{videoBitsPerSecond:1e6})}catch(w){r.getTracks().forEach(E=>E.stop());p.remove();e=false;return say("Pe\
layar tak boleh rakam video")}const m=[];let u=false,o=0;const f=setInterval(()=>{v.textContent="Merakam "+ ++o+"s";if(o>=60)b()},1e3);function b(){clearInterval(f);if(h.state==="recording")h.stop()}h.ondataavailable=w=>m.push(w.data);h.onstop=async()=>{r.getTracks().forEach(M=>M.stop());p.remove();e=false;if(u)return;const w=(h.mimeType||"video/webm").split(";")[0];const E=new File(m,"video_"+Date.
now()+(w.includes("mp4")?".mp4":".webm"),{type:w});if(i)return window.hantarBilik("",null,E);if(s)return window.hantarDm("",n,E);if(await sendPost("",n,E)){say("Balasan video dihantar");load()}};c.onclick=b;d.onclick=()=>{u=true;b()};h.start()}function a(){const n=document.getElementById("btnVoiceRec");if(!n||document.getElementById("btnVideoRec"))return;const i=el("button","","📹");i.id="btnVid\
eoRec";i.type="button";i.style.cssText="border:0;border-radius:50%;width:40px;height:40px;background:rgba(255,255,255,.85);font-size:20px;flex-shrink:0";i.onclick=t;n.after(i)}setInterval(a,1e3)})();;(function(){const e=document.querySelector('#nav [data-t="activity"]');if(e){e.dataset.t="bilik";e.innerHTML="💬<span>Bilik</span>"}let t=[],a=null,n="";const i=new Map;function s(c){if(i.has(c.id))
return i.get(c.id);const d=S.user&&c.user_id===S.user.id,h=prof(c.user_id);const m=el("div","bub"+(d?" me":""));if(!d)m.append(el("b","",(h.name||h.username)+": "));let u=warnaPesan(c.content,m),o=null;const f=u.match(/\[\[LAGU:([^|]+)\|([^\]]+)\]\]/);if(f){o={name:decodeURIComponent(f[1]),url:decodeURIComponent(f[2])};u=u.replace(f[0],"")}m.append(document.createTextNode(u.trim()));if(c.media_url){
const b=c.media_type==="video"?"video":c.media_type==="audio"?"audio":"img";const w=document.createElement(b);if(b!=="img"){w.controls=true;w.preload="metadata";w.playsInline=true}w.style.cssText="display:block;width:"+(b==="audio"?"230px":"220px")+";max-width:100%;border-radius:12px;margin-top:6px";b2Url(c.media_url).then(E=>w.src=E).catch(()=>{});m.append(w)}if(o){const b=el("button","laguBar","\
🎵 "+o.name);b.onclick=()=>mainLagu(o.url,b);m.append(b)}m.append(el("small",""," "+ago(c.created_at)));if(d)m.append(butangPadam(async()=>{if(await padamChat("bilik",c.id))p(c.id)}));i.set(c.id,m);return m}function r(){const c=document.getElementById("bilikBox");if(!c)return;c.replaceChildren(...t.length?t.map(s):[empty("Belum ada mesej. Mulakan sembang!")]);c.scrollTop=c.scrollHeight}function p(c){
t=t.filter(d=>d.id!==c);i.delete(c);r()}function g(c){if(String(c.content||"").includes("[[LIVE]]"))return;if(t.some(d=>d.id===c.id))return;t.push(c);t=t.slice(-100);r()}async function v(){const{data:c,error:d}=await db.from("bilik").select("*").order("created_at",{ascending:false}).limit(100);if(d)return say("Bilik: "+d.message);t=c.filter(x=>!String(x.content||"").includes("[[LIVE]]")).reverse();r()}window.simpanBilik=async function(c,d,h){c=tambahWarna(c);const{data:m,error:u}=await db.from("bilik").
insert({user_id:S.user.id,content:c,media_url:d,media_type:h}).select().single();if(u){say(u.message);return false}g(m);return true};window.hantarBilik=async function(c,d,h,m){let u="",o="";if(h){u=await uploadFile(h);if(!u)return false;o=h.type.startsWith("video")?"video":"image"}let f=c.trim()||" ";if(m)f+="\n[[LAGU:"+encodeURIComponent(m.name)+"|"+encodeURIComponent(m.url)+"]]";return window.simpanBilik(
f,u,o)};window.bilik=function(c){if(!S.user)return c.append(empty("Log masuk dahulu"));if(n!==S.user.id){n=S.user.id;a=null;i.clear();t=[]}const d=el("div","chatbox");d.id="bilikBox";d.style.cssText="max-height:55vh;overflow-y:auto";if(!a){a=composer("Mesej kepada semua…",null,null,window.hantarBilik);a.querySelector(".row .cta").textContent="Hantar"}c.append(el("div","box","💬 Bilik awam"),d,
a);r();v()};db.channel("bilik-live").on("postgres_changes",{event:"DELETE",schema:"public",table:"bilik"},c=>p(c.old.id)).on("postgres_changes",{event:"INSERT",schema:"public",table:"bilik"},c=>g(c.new)).subscribe()})();;(function(){let e="",t=null,a=null,n=Promise.resolve();function i(m,u,o){n=n.then(()=>new Promise(f=>{const b=db.channel("panggil-"+m);const w=setTimeout(()=>{db.removeChannel(b);
f()},5e3);b.subscribe(async E=>{if(E!=="SUBSCRIBED")return;await b.send({type:"broadcast",event:u,payload:o});clearTimeout(w);await db.removeChannel(b);f()})})).catch(()=>{})}function s(m){const u=el("div");u.style.cssText="position:fixed;inset:0;z-index:100001;background:#000;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:14px;box-sizing:b\
order-box";const o=el("b","",m),f=document.createElement("video"),b=document.createElement("video"),w=el("div");f.autoplay=b.autoplay=true;f.playsInline=b.playsInline=true;b.muted=true;f.style.cssText="width:100%;flex:1;min-height:0;object-fit:cover;border-radius:18px;background:#111";b.style.cssText="position:absolute;right:22px;top:56px;width:30%;border-radius:14px;transform:scaleX(-1)";w.style.
cssText="display:flex;gap:10px";u.append(o,f,b,w);document.body.append(u);return{l:u,t:o,dia:f,aku:b,bar:w}}function r(m,u){const o=a;if(!o)return;a=null;clearTimeout(o.masa);if(m)i(o.uid,"tamat",{id:o.id,from:e});try{o.call&&o.call.close()}catch(f){}try{o.peer&&o.peer.destroy()}catch(f){}if(o.stream)o.stream.getTracks().forEach(f=>f.stop());if(o.ui)o.ui.l.remove();if(u)say(u)}async function p(m){
hentiBunyi();const u=await navigator.mediaDevices.getUserMedia({video:m.video?{facingMode:"user"}:false,audio:true});if(a!==m){u.getTracks().forEach(w=>w.stop());return false}m.stream=u;m.ui.aku.srcObject=u;const o=el("button","cta","🎤"),f=el("button","cta","🎥"),b=el("button","cta","⏹ Tamat");o.onclick=()=>{const w=u.getAudioTracks()[0];w.enabled=!w.enabled;o.textContent=w.enabled?"🎤":"\
🔇"};f.onclick=()=>{const w=u.getVideoTracks()[0];w.enabled=!w.enabled;f.textContent=w.enabled?"🎥":"🚫"};b.onclick=()=>r(true,"Live berdua ditamatkan");if(!m.video){m.ui.aku.style.display="none";f.style.display="none"}m.ui.bar.replaceChildren(o,f,b);return true}function g(m,u){m.call=u;u.on("stream",o=>{clearTimeout(m.masa);m.ui.dia.srcObject=o;m.ui.t.textContent=(m.video?"🔴 Live berdua: ":
"📞 Sembang: ")+m.nama});u.on("close",()=>{if(a===m)r(false,"Live berdua tamat")})}async function v(m,u){if(!S.user)return needLogin();if(a)return;const o=prof(m);const f=a={uid:m,video:u,id:Math.random().toString(36).slice(2),nama:o.name||o.username};f.ui=s("Memanggil "+f.nama+"…");try{if(!await p(f))return}catch(b){return r(false,"Kamera/mik tak dibenarkan")}f.peer=new Peer(PEER_OPT);f.peer.
on("open",b=>{if(a===f)i(m,"ajak",{id:f.id,from:e,peer:b,video:f.video})});f.peer.on("call",b=>{if(a!==f||f.call||b.metadata?.id!==f.id)return b.close();b.answer(f.stream);g(f,b)});f.peer.on("error",b=>{if(a===f)r(true,"Live: "+b.type)});f.masa=setTimeout(()=>{if(a===f)r(true,"Tiada jawapan")},4e4)}function c(m){if(a)return i(m.from,"tolak",{id:m.id,sibuk:true});const u=prof(m.from);const o=a={uid:m.
from,id:m.id,video:m.video!==false,nama:u.name||u.username};o.ui=s((o.video?"📹 ":"📞 ")+o.nama+" ("+u.username+(o.video?") ajak live berdua":") call awak"));const f=el("button","cta","✅ Terima"),b=el("button","cta","❌ Tolak");o.ui.bar.append(f,b);o.masa=setTimeout(()=>{if(a===o)r(false)},4e4);b.onclick=()=>{i(o.uid,"tolak",{id:o.id});r(false)};f.onclick=async()=>{f.disabled=true;clearTimeout(
o.masa);try{if(!await p(o))return}catch(w){return r(true,"Kamera/mik tak dibenarkan")}o.ui.t.textContent="Menyambung…";o.peer=new Peer(PEER_OPT);o.peer.on("open",()=>{if(a===o)g(o,o.peer.call(m.peer,o.stream,{metadata:{id:o.id}}))});o.peer.on("error",w=>{if(a===o)r(true,"Live: "+w.type)});o.masa=setTimeout(()=>{if(a===o)r(true,"Tak dapat sambung")},25e3)}}function d(){const m=S.user?S.user.id:"";
if(m===e)return;r(true);if(t)db.removeChannel(t);t=null;e=m;if(!m)return;t=db.channel("panggil-"+m).on("broadcast",{event:"ajak"},({payload:u})=>c(u)).on("broadcast",{event:"tolak"},({payload:u})=>{if(a&&a.id===u.id)r(false,u.sibuk?"Dia tengah dalam panggilan lain":"Ajakan ditolak")}).on("broadcast",{event:"tamat"},({payload:u})=>{if(a&&a.id===u.id)r(false,"Live berdua tamat")}).subscribe()}function h(){
d();const m=S.view;if(!S.user||!m.id||m.id===S.user.id||document.getElementById("btnBerdua"))return;const u=m.t==="profile"?document.querySelector("#main .prof .btns"):m.t==="dm"?document.querySelector("#main"):null;if(!u)return;const o=el("span");o.id="btnBerdua";o.style.cssText="display:inline-flex;gap:8px;margin:4px";const f=el("button","cta sm","📞 Call"),b=el("button","cta sm","📹 Live Berd\
ua");f.onclick=()=>v(m.id,false);b.onclick=()=>v(m.id,true);o.append(f,b);if(m.t==="dm")u.querySelector(".back")?.after(o);else u.append(o)}setInterval(h,700)})();;(function(){const e=document.querySelector('#nav [data-t="search"]');if(e)e.innerHTML="🛍️<span>MyStore</span>";let t=null;const a=(c,d)=>{const h=document.createElement("input");h.placeholder=c;h.type=d||"text";return h};function n(){
const c=el("div");c.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:10px";[["🛒","Jual Beli",i],["🔍","Cari Orang",d=>search(d)],["🕌","Waktu Solat",s]].forEach(([d,h,m])=>{const u=el("button","box",d+" "+h);u.style.cssText="padding:24px 8px;font-size:16px;border:0;color:inherit";u.onclick=()=>{const o=el("button","back","← Kembali"),f=el("div");o.onclick=n;t.replaceChildren(
o,el("h2","",d+" "+h),f);m(f)};c.append(u)});t.replaceChildren(el("h2","","🛍️ MyStore"),c)}function i(c){if(!S.user)return c.append(empty("Log masuk dahulu"));const d=el("div","box"),h=a("Nama barang"),m=a("Harga (RM)","number"),u=a("","file");h.maxLength=80;u.accept="image/*";const o=el("button","cta","Jual"),f=el("div");d.append(h,m,u,o);c.append(d,f);async function b(){const{data:w,error:E}=await db.
from("barang").select("*").order("created_at",{ascending:false}).limit(100);if(E)return f.replaceChildren(empty(E.message));if(!w.length)return f.replaceChildren(empty("Belum ada barang"));f.replaceChildren(...w.map(M=>{const R=el("div","box"),N=prof(M.user_id);if(M.gambar){const l=document.createElement("img");l.style.cssText="width:100%;border-radius:14px";b2Url(M.gambar).then(k=>l.src=k).catch(
()=>{});R.append(l)}R.append(el("b","",M.nama),el("div","","RM "+Number(M.harga).toFixed(2)),el("small","",""+N.username+" "));const q=el("button","cta sm",M.user_id===S.user.id?"Padam":"Chat penjual");q.onclick=async()=>{if(M.user_id!==S.user.id)return go({t:"dm",id:M.user_id});if(!confirm("Padam barang ini?"))return;const{error:l}=await db.from("barang").delete().eq("id",M.id);l?say(l.message):
b()};R.append(q);return R}))}o.onclick=async()=>{const w=h.value.trim(),E=parseFloat(m.value);if(!w||!(E>=0))return say("Isi nama dan harga");o.disabled=true;let M="";if(u.files[0]){M=await uploadFile(u.files[0]);if(!M){o.disabled=false;return}}const{error:R}=await db.from("barang").insert({user_id:S.user.id,nama:w,harga:E,gambar:M});o.disabled=false;if(R)return say(R.message);h.value=m.value=u.value=
"";b()};b()}async function s(c){const d=document.createElement("select"),h=el("div","box","Memuatkan…");d.style.cssText="width:100%;padding:12px;border-radius:14px";c.append(d,h);const m="https://api.waktusolat.app";async function u(f){const b=await fetch(f);if(!b.ok)throw new Error(b.status);return b.json()}async function o(){h.textContent="Memuatkan…";const f=d.value;try{localStorage.setItem(
"mychat_zon",f)}catch(b){}try{const[b,w,E]=new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Kuala_Lumpur"}).split("-").map(Number);const M=await u(m+"/v2/solat/"+f+"?year="+b+"&month="+w);if(d.value!==f)return;const R=M.prayers.find(N=>N.day===E);h.replaceChildren(el("b","","Hari ini, "+E+"/"+w+"/"+b));[["Subuh","fajr"],["Syuruk","syuruk"],["Zohor","dhuhr"],["Asar","asr"],["Maghrib","maghrib"],
["Isyak","isha"]].forEach(([N,q])=>{const l=new Date(R[q]*1e3).toLocaleTimeString("ms-MY",{timeZone:"Asia/Kuala_Lumpur",hour:"numeric",minute:"2-digit",hour12:true});const k=el("div");k.style.cssText="display:flex;justify-content:space-between;padding:8px 0";k.append(el("span","",N),el("b","",l));h.append(k)});h.append(el("small","","Sumber: api.waktusolat.app (data JAKIM)"))}catch(b){h.textContent=
"Gagal dapatkan waktu solat, cuba lagi"}}try{const f=await u(m+"/zones");f.forEach(w=>{const E=el("option","",w.negeri+" - "+w.daerah+" ("+w.jakimCode+")");E.value=w.jakimCode;E.style.color="#000";d.append(E)});let b="";try{b=localStorage.getItem("mychat_zon")||""}catch(w){}d.value=f.some(w=>w.jakimCode===b)?b:"WLY01";d.onchange=o;o()}catch(f){h.textContent="Gagal dapatkan senarai zon, cuba lagi"}}
function r(c){const d=el("b","","Giliran awak (X)"),h=el("div"),m=el("button","cta","Main lagi");h.style.cssText="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:300px;margin:12px auto";let u,o;const f=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];const b=N=>f.some(q=>q.every(l=>u[l]===N));const w=N=>{for(const q of f){const l=q.filter(k=>!u[k]);if(l.length===
1&&q.filter(k=>u[k]===N).length===2)return l[0]}};function E(){[...h.children].forEach((N,q)=>N.textContent=u[q])}function M(){if(b("X"))d.textContent="Awak menang! 🎉";else if(b("O"))d.textContent="Komputer menang";else if(u.every(Boolean))d.textContent="Seri";else return false;return o=true}function R(){u=Array(9).fill("");o=false;d.textContent="Giliran awak (X)";E()}for(let N=0;N<9;N++){const q=el(
"button","box","");q.style.cssText="aspect-ratio:1;font-size:36px;border:0;color:inherit;margin:0";q.onclick=()=>{if(o||u[N])return;u[N]="X";if(!M()){const l=u.map((x,T)=>x?null:T).filter(x=>x!==null);const k=w("O")??w("X")??(!u[4]?4:l[Math.floor(Math.random()*l.length)]);u[k]="O";M()}E()};h.append(q)}m.onclick=R;c.append(d,h,m);R()}function p(c){const d=a("Nama bandar, contoh Ipoh"),h=el("button",
"cta","Cari"),m=el("div","box","Taip nama bandar");async function u(){const o=d.value.trim();if(!o)return;m.textContent="Mencari…";try{const f=await(await fetch("https://geocoding-api.open-meteo.com/v1/search?count=1&name="+encodeURIComponent(o))).json();const b=f.results&&f.results[0];if(!b)return m.textContent="Bandar tak jumpa";const w=await(await fetch("https://api.open-meteo.com/v1/forecast\
?latitude="+b.latitude+"&longitude="+b.longitude+"&current=temperature_2m,relative_humidity_2m&daily=precipitation_probability_max&timezone=auto")).json();m.textContent=b.name+": "+w.current.temperature_2m+"°C, lembapan "+w.current.relative_humidity_2m+"%, kemungkinan hujan hari ni "+w.daily.precipitation_probability_max[0]+"% (data Open-Meteo)"}catch(f){m.textContent="Gagal dapatkan cuaca, cuba \
lagi"}}h.onclick=u;d.onkeydown=o=>{if(o.key==="Enter")u()};c.append(d,h,m)}function g(c){const d=a("0");d.readOnly=true;d.style.cssText="width:100%;font-size:30px;text-align:right;box-sizing:border-box";const h=el("div");h.style.cssText="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:8px";["C","(",")","÷","7","8","9","×","4","5","6","−","1","2","3","+","0",".","⌫","="].forEach(
m=>{const u=el("button","cta",m);u.onclick=()=>{if(d.value==="Ralat")d.value="";if(m==="C")d.value="";else if(m==="⌫")d.value=d.value.slice(0,-1);else if(m==="="){const o=d.value.replace(/÷/g,"/").replace(/×/g,"*").replace(/−/g," - ");try{if(!/^[\d+\-*/.() ]+$/.test(o)||o.includes("**"))throw 0;const f=Function('"use strict";return ('+o+")")();if(!Number.isFinite(f))throw 0;d.value=String(+f.
toFixed(10))}catch(f){d.value="Ralat"}}else d.value+=m};h.append(u)});c.append(d,h)}let v=null;window.kedai=function(c){const d=S.user?S.user.id:"";if(!t||v!==d){v=d;t=el("div");n()}c.append(t);if(window.segarCari)window.segarCari()}})();;(function(){const e=new Map,t=new Map;function a(i){if(t.has(i.id))return t.get(i.id);const s=el("div","bub"+(i.sender_id===S.user.id?" me":""));let r=warnaPesan(i.content,s),p=null;const g=r.match(/\[\[LAGU:([^|]+)\|([^\]]+)\]\]/);
if(g){p={name:decodeURIComponent(g[1]),url:decodeURIComponent(g[2])};r=r.replace(g[0],"")}s.append(document.createTextNode(r.trim()));if(i.media_url){const v=i.media_type==="video"?"video":i.media_type==="audio"?"audio":"img";const c=document.createElement(v);if(v!=="img"){c.controls=true;c.preload="metadata";c.playsInline=true}c.style.cssText="display:block;width:"+(v==="audio"?"230px":"220px")+"\
;max-width:100%;border-radius:12px;margin-top:6px";b2Url(i.media_url).then(d=>c.src=d).catch(()=>{});s.append(c)}if(p){const v=el("button","laguBar","🎵 "+p.name);v.onclick=()=>mainLagu(p.url,v);s.append(v)}s.append(el("small","",ago(i.created_at)));s.dataset.id=i.id;if(i.sender_id===S.user.id)s.append(butangPadam(async()=>{if(!await padamChat("messages",i.id))return;S.msgs=S.msgs.filter(v=>v.id!==
i.id);t.delete(i.id);s.remove()}));t.set(i.id,s);return s}function n(i){return S.msgs.filter(s=>s.sender_id===S.user.id&&s.receiver_id===i||s.sender_id===i&&s.receiver_id===S.user.id)}window.kemasDm=function(i){const s=document.querySelector("#main #dmBox");if(!s||s.dataset.id!==i||s.dataset.saya!==(S.user&&S.user.id))return false;let r=false;const p=new Set(n(i).map(g=>String(g.id)));[...s.children].
forEach(g=>{if(g.dataset.id&&!p.has(g.dataset.id))g.remove()});n(i).forEach(g=>{const v=a(g);if(v.parentNode!==s){s.append(v);r=true}});if(r)s.scrollTop=s.scrollHeight;return true};window.simpanDm=async function(i,s,r,p){s=tambahWarna(s);const{error:g}=await db.from("messages").insert({sender_id:S.user.id,receiver_id:i,content:s,media_url:r,media_type:p});if(g){say(g.message);return false}await load();
return true};window.hantarDm=async function(i,s,r,p){let g="",v="";if(r){g=await uploadFile(r);if(!g)return false;v=r.type.startsWith("video")?"video":"image"}let c=i.trim()||" ";if(p)c+="\n[[LAGU:"+encodeURIComponent(p.name)+"|"+encodeURIComponent(p.url)+"]]";return window.simpanDm(s,c,g,v)};window.papanDm=function(i,s){const r=el("button","back","← "+prof(s).username);r.onclick=back;const p=el(
"div","chatbox");p.id="dmBox";p.dataset.id=s;p.dataset.saya=S.user.id;p.style.cssText="max-height:52vh;overflow-y:auto";const g=S.user.id+"|"+s;if(!e.has(g)){const v=composer("Tulis mesej…",s,null,window.hantarDm);v.querySelector(".row .cta").textContent="Hantar";e.set(g,v)}i.append(r,p,e.get(g));p.append(...n(s).map(a));p.scrollTop=p.scrollHeight}})();
/* KONGSI PROFIL BETUL */
;(function(){
function buka(){
 document.getElementById("kongsiM")?.remove();
 const url=location.href,teks="Tengok profil saya dekat MyChat";
 const u=encodeURIComponent(url),t=encodeURIComponent(teks+" "+url);
 const m=document.createElement("div");m.id="kongsiM";
 m.style.cssText="position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.45)";
 m.innerHTML='<div style="width:min(92vw,360px);max-height:92vh;overflow:auto;padding:18px;border-radius:20px;background:rgba(0,0,0,.25);border:1px solid rgba(255,255,255,.5);color:#fff;text-align:center">'
 +'<h3 style="margin:0 0 14px">Kongsi profil</h3>'
 +[['WhatsApp','https://wa.me/?text='+t],['Facebook','intent://m.facebook.com/sharer.php?u='+u+'#Intent;scheme=https;package=com.facebook.katana;S.browser_fallback_url='+encodeURIComponent('https://m.facebook.com/sharer.php?u='+u)+';end'],['Threads','https://www.threads.net/intent/post?text='+t],['TikTok','https://www.tiktok.com/upload'],['Instagram','https://www.instagram.com/'],['Messenger','https://www.facebook.com/dialog/send?link='+u+'&app_id=291494419107518&redirect_uri='+u],['Telegram','https://t.me/share/url?url='+u+'&text='+encodeURIComponent(teks)],['X','https://twitter.com/intent/tweet?text='+t],['Gmail','mailto:?subject=MyChat&body='+t]]
 .map(x=>'<a href="'+x[1]+'" target="_top" style="display:block;margin:8px 0;padding:12px;border-radius:999px;background:rgba(0,0,0,.18);border:1px solid rgba(255,255,255,.5);color:#fff;text-decoration:none;font-weight:700">'+x[0]+'</a>').join("")
 +'<button id="kongsiSalin" style="width:100%;margin:8px 0;padding:12px;border-radius:999px;background:rgba(0,0,0,.18);border:1px solid rgba(255,255,255,.5);color:#fff;font-weight:700">Salin link</button>'
 +'<button id="kongsiTutup" style="width:100%;padding:12px;border-radius:999px;background:transparent;border:0;color:#fff;font-weight:700">Tutup</button></div>';
 document.body.append(m);
 m.onclick=x=>{if(x.target===m)m.remove()};
 m.querySelector("#kongsiTutup").onclick=()=>m.remove();
 m.querySelector("#kongsiSalin").onclick=async()=>{try{await navigator.clipboard.writeText(url);say("Link profil disalin")}catch(x){}m.remove()};
}
function pasang(){document.querySelectorAll("button").forEach(b=>{
 if(b.textContent.includes("Kongsi profil")&&!b.dataset.kongsi){b.dataset.kongsi="1";
  b.onclick=e=>{e.preventDefault();e.stopPropagation();buka()}}})}
setInterval(pasang,400);pasang();
})();
/* GLASS JERNIH TIADA KABUR SEMUA */
;(function(){const s=document.createElement("style");s.textContent=
"*,*::before,*::after{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}"+
"#main .prof .btns button,.pill,.cta,.ghost,.pick,button,input,textarea,select,.sheet,.box,.modal .sheet,#kongsiM>div{background:transparent!important;border:1px solid rgba(255,255,255,.65)!important;box-shadow:none!important;color:#fff!important;filter:none!important;text-shadow:none!important}"+
".modal{background:transparent!important}";
document.head.appendChild(s)})();
/* KOTAK TAB PENUH TEPI KE TEPI */
;(function(){const s=document.createElement("style");s.textContent=
"#main .profTabs,#main .profGrid{width:calc(100% + 24px)!important;max-width:none!important;margin-left:-12px!important;margin-right:-12px!important;box-sizing:border-box!important}"+
"#main .profTabs{display:flex!important;overflow:hidden!important}"+
"#main .profTabs button{flex:1 1 0!important;min-width:0!important;width:0!important;padding:10px 0!important;font-size:14px!important;white-space:nowrap!important;box-sizing:border-box!important}"+
"#main .profGrid{grid-template-columns:repeat(4,1fr)!important;gap:3px!important}"+
"#main .profGrid .gi{position:relative!important;height:0!important;padding-bottom:133.33%!important;overflow:hidden!important}"+
"#main .profGrid .gi img,#main .profGrid .gi video{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:cover!important}";
document.head.appendChild(s)})();

/* BUTANG PROFIL GLASS + KONGSI MEDIA SOSIAL */
;(function(){
const s=document.createElement("style");s.textContent=
"#main .prof .btns button{background:transparent!important;text-shadow:none!important;border:1px solid rgba(255,255,255,.45)!important;box-shadow:none!important;color:#fff!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;text-shadow:0 1px 3px rgba(0,0,0,.85)!important}";
document.head.appendChild(s);
document.addEventListener("click",async e=>{
 const b=e.target.closest&&e.target.closest("#main .prof .btns button");
 if(!b||!b.textContent.includes("Kongsi profil"))return;
 e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
 const url=location.href,teks="Tengok profil saya dekat MyChat";
 document.getElementById("kongsiM")?.remove();
 const m=document.createElement("div");m.id="kongsiM";
 m.style.cssText="position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.35)";
 const u=encodeURIComponent(url),t=encodeURIComponent(teks+" "+url);
 m.innerHTML='<div style="width:min(92vw,360px);padding:18px;border-radius:20px;background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.45);color:#fff;text-align:center;text-shadow:0 1px 3px #000">'
 +'<h3 style="margin:0 0 14px">Kongsi profil</h3>'
 +[['WhatsApp','https://wa.me/?text='+t],['Facebook','intent://m.facebook.com/sharer.php?u='+u+'#Intent;scheme=https;package=com.facebook.katana;S.browser_fallback_url='+encodeURIComponent('https://m.facebook.com/sharer.php?u='+u)+';end'],['Threads','https://www.threads.net/intent/post?text='+t],['TikTok','https://www.tiktok.com/upload'],['Instagram','https://www.instagram.com/'],['Messenger','https://www.facebook.com/dialog/send?link='+u+'&app_id=291494419107518&redirect_uri='+u],['Telegram','https://t.me/share/url?url='+u+'&text='+encodeURIComponent(teks)],['X','https://twitter.com/intent/tweet?text='+t],['Gmail','mailto:?subject='+encodeURIComponent('MyChat')+'&body='+t]]
 .map(x=>'<a href="'+x[1]+'" target="_top" style="display:block;margin:8px 0;padding:12px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.45);color:#fff;text-decoration:none;font-weight:700">'+x[0]+'</a>').join("")
 +'<button id="kongsiSalin" style="width:100%;margin:8px 0;padding:12px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.45);color:#fff;font-weight:700">Salin link</button>'
 +'<button id="kongsiTutup" style="width:100%;margin:8px 0 0;padding:12px;border-radius:999px;background:transparent;border:0;color:#fff;font-weight:700">Tutup</button></div>';
 document.body.append(m);
 m.querySelectorAll("a").forEach(a=>a.onclick=()=>{if(["TikTok","Instagram"].includes(a.textContent)){try{navigator.clipboard.writeText(url);say("Link disalin, tampal dekat "+a.textContent)}catch(x){}}});
 m.onclick=x=>{if(x.target===m)m.remove()};
 m.querySelector("#kongsiTutup").onclick=()=>m.remove();
 m.querySelector("#kongsiSalin").onclick=async()=>{try{await navigator.clipboard.writeText(url);say("Link profil disalin")}catch(x){}m.remove()};
},true);
})();

/* TAMAT BAHAGIAN 2 */

;(function(){const e=p=>"mychat_wp_"+S.user.
id+"_"+p;const t={};const a=p=>{if(p in t)return t[p];try{return localStorage.getItem(p)||""}catch(g){return""}};function n(p,g){t[p]=g;try{g?localStorage.setItem(p,g):localStorage.removeItem(p)}catch(v){say("Wallpaper tak dapat disimpan, ruang penuh")}}function i(p,g){p.dataset.wp=g;p.style.backgroundImage=g?'linear-gradient(rgba(10,10,30,.25),rgba(10,10,30,.25)),url("'+g+'")':"";p.style.backgroundSize=
"cover";p.style.backgroundPosition="center"}function s(p){const g=el("div","laguModal"),v=el("div","laguBox"),c=el("div","walls");v.style.overflowY="auto";const d=o=>{n(p,o);g.remove();r()};WALLS.forEach(o=>{const f=document.createElement("img");f.src=o;f.onclick=()=>d(o);c.append(f)});const h=document.createElement("input");h.type="file";h.accept="image/*";h.onchange=async()=>{if(!h.files[0])return;
try{const o=await createImageBitmap(h.files[0]),f=document.createElement("canvas"),b=Math.min(900/o.width,900/o.height,1);f.width=o.width*b;f.height=o.height*b;f.getContext("2d").drawImage(o,0,0,f.width,f.height);d(f.toDataURL("image/jpeg",.7))}catch(o){say("Gambar tak boleh baca")}};const m=el("button","pick","Wallpaper asal"),u=el("button","pick","Tutup");m.onclick=()=>d("");u.onclick=()=>g.remove();
v.append(el("h2","","🖼 Wallpaper chat"),c,el("div","","Atau pilih gambar sendiri:"),h,m,u);g.append(v);document.body.append(g)}function r(){if(!S.user)return;const p=document.querySelector("#main #bilikBox, #main #dmBox");if(!p)return;const g=e(p.id==="bilikBox"?"bilik":p.dataset.id),v=a(g);if(p.dataset.wp!==v)i(p,v);p.style.minHeight="45vh";p.style.borderRadius="18px";p.style.padding="10px";if(!document.
getElementById("btnWpChat")){const c=el("button","pick","🖼 Wallpaper chat");c.id="btnWpChat";c.style.margin="6px 0";c.onclick=()=>s(g);p.before(c)}}setInterval(r,500)})();;(function(){const e=8;let t=null;const a=document.createElement("style");a.textContent=`
#meetYT{margin:8px 0}
#meetYT .utama{width:100%;aspect-ratio:16/9;background:#000;border-radius:12px;overflow:hidden;cursor:pointer}
#meetYT .utama video{width:100%;height:100%;object-fit:contain;display:block}
#meetYT .kad{position:relative;width:100%;aspect-ratio:16/9;background:#222;border-radius:8px;overflow:hidden}
#meetYT .kad img{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);height:55%;aspect-ratio:1;border-radius:50%}
#meetYT .kad video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#meetYT .tutup video{opacity:0}
#meetYT .ytCard3.on .kad{outline:2px solid #f00;outline-offset:-2px}
#meetYT .bawah{display:flex;justify-content:center;gap:10px;padding:2px 0 12px}
#meetYT .bawah button{border:0;border-radius:50%;width:42px;height:42px;font-size:17px;background:#3c4043;color:#fff;padding:0}
#meetYT .bawah .keluar{background:#ea4335;border-radius:999px;width:62px}
#meetYT .orang{padding:0 2px 10px;font-size:13px}
`;document.head.append(a);const n=(l,k)=>{const x=prof(k);return t&&l===t.id?"Awak":x.name||x.username};const i=l=>l.skrin.querySelectorAll("video").forEach(k=>k.play().catch(()=>{}));function s(l){return l.ch?Object.entries(l.ch.presenceState()).map(([k,x])=>({id:k,...x[x.length-1]})).filter(k=>!k.tonton):[]}function r(l,k){const x=l.kad.get(k);if(!x)return;l.pilihan=k;l.besar.srcObject=x.video.srcObject;
l.besar.style.transform=k===l.id?"scaleX(-1)":"";l.besar.play().catch(()=>{});l.kad.forEach((T,C)=>T.el.classList.toggle("on",C===k));f(l)}function p(l,k,x,T){g(l,k);const C=k===l.id,j=prof(x);const B=el("button","ytCard3"),L=el("div","kad"),A=document.createElement("img"),y=document.createElement("video");A.src=avatar(j).src;y.autoplay=true;y.playsInline=true;y.muted=C;y.srcObject=T;if(C)y.style.
transform="scaleX(-1)";L.append(A,y);const I=el("small","",""+j.username);B.append(L,el("b","",n(k,x)),I);B.onclick=U=>{U.stopPropagation();r(l,k)};l.senarai.append(B);l.kad.set(k,{el:B,video:y,uid:x,status:I,kotak:L});y.play().catch(()=>{});if(!l.pilihan||l.pilihan===l.id&&!C)r(l,k);else f(l)}function g(l,k){const x=l.kad.get(k);if(!x)return;x.el.remove();l.kad.delete(k);if(l.pilihan===k){l.pilihan=
"";const T=[...l.kad.keys()].pop();if(T)r(l,T)}}let v=null;function c(){if(v)return v;try{return JSON.parse(localStorage.getItem("mychat_blok")||"[]")}catch(l){return[]}}function d(l){v=l;try{localStorage.setItem("mychat_blok",JSON.stringify(l))}catch(k){}}function h(l){return s(l).filter(k=>!k.tunggu).sort((k,x)=>k.masa-x.masa||(k.id<x.id?-1:1))[0]}const m=(l,k)=>{const x=h(l);if(!x)return false;
const T=s(l).find(C=>C.id===k);return x.id===k||!!(T&&(x.mods||[]).includes(T.uid))};function u(l,k){l.saya={...l.saya,...k};l.ch.track(l.saya)}function o(l,k){const x=h(l),T=x&&x.id===l.id,C=m(l,l.id),j=[];const B=(y,I,U)=>{const Y=el("button","ytChip",I);Y.onclick=U;y.append(Y)};const L=(y,I)=>l.chSuka&&l.chSuka.send({type:"broadcast",event:"arahan",payload:{to:y,jenis:I,from:l.id}});if(x&&x.pin)
l.info.prepend(el("b","","📌 "+String(x.pin).slice(0,120)));if(l.saya&&l.saya.tunggu)l.info.prepend(el("b","","⏳ Menunggu host terima awak…"));if(T){const y=el("div","aksi");B(y,l.saya.kunci?"🔒 Kelulusan: ON":"🔓 Kelulusan: OFF",()=>u(l,{kunci:!l.saya.kunci}));B(y,"📌 Pin komen",()=>{const I=prompt("Komen untuk dipin (kosongkan untuk buang)",l.saya.pin||"");if(I!==null)u(l,{pin:I.trim().
slice(0,120)})});j.push(y)}k.forEach(y=>{const I=el("div","aksi");I.append(el("span","",n(y.id,y.uid)+(x&&y.id===x.id?" 👑":x&&(x.mods||[]).includes(y.uid)?" 🛡️":"")+" "+(y.tunggu?"⏳":(y.mic?"🎤":"🔇")+(y.cam?"":" 🚫🎥"))));if(C&&y.id!==l.id&&!(x&&y.id===x.id)){if(y.tunggu){B(I,"✅ Terima",()=>L(y.id,"terima"));B(I,"❌ Tolak",()=>L(y.id,"tolak"))}else{B(I,"Mute",()=>L(y.id,"mic"));
B(I,"Tutup kamera",()=>L(y.id,"cam"));B(I,"Kick",()=>L(y.id,"kick"))}if(T){const U=l.saya.mods||[];B(I,U.includes(y.uid)?"Buang mod":"Jadi mod",()=>u(l,{mods:U.includes(y.uid)?U.filter(Y=>Y!==y.uid):[...U,y.uid]}));B(I,"Halang",()=>{if(!confirm("Halang orang ni dari live?"))return;u(l,{halang:[...l.saya.halang||[],y.uid]});L(y.id,"kick")})}}j.push(I)});l.orang.replaceChildren(...j);const A=k.filter(
y=>y.tunggu).length;if(C&&A>(l.menunggu||0)){l.orang.style.display="";say("Ada orang nak join live")}l.menunggu=A}function f(l){const k=s(l),x=l.kad.get(l.pilihan);k.forEach(L=>{const A=l.kad.get(L.id);if(!A)return;A.kotak.classList.toggle("tutup",!L.cam);A.status.textContent=(L.mic?"🎤":"🔇")+(L.cam?"":" Kamera tutup")});l.info.replaceChildren(el("b","",x?"🔴 "+n(l.pilihan,x.uid)+" sedang l\
ive":"Menyambung…"),el("small","",Math.max(k.length,1)+" orang dalam live (had "+e+")"));const T=k.find(L=>L.id===l.pilihan);if(T&&T.tajuk)l.info.prepend(el("b","",String(T.tajuk).slice(0,60)));const C=c();l.kad.forEach((L,A)=>{const y=C.includes(L.uid);L.el.style.display=y?"none":"";L.video.muted=y||A===l.id});const j=el("div","aksi"),B=(L,A)=>{const y=el("button","ytChip",L);y.onclick=A;j.append(
y)};if(x&&x.uid!==S.user.id){B(isFollowing(x.uid)?"✓ Mengikuti":"＋ Ikut",async()=>{await toggleFollow(x.uid);setTimeout(()=>{if(t===l)f(l)},900)});B("👤 Profil",()=>go({t:"profile",id:x.uid}));B("🚫 Block",()=>{if(!confirm("Block orang ni?"))return;d([...C,x.uid]);f(l)});B("⚠️ Report",async()=>{if(!confirm("Laporkan orang ni?"))return;const{error:L}=await db.from("laporan").insert({pelapor:S.
user.id,dilapor:x.uid});say(L?"Laporan gagal: "+L.message:"Laporan dihantar")})}if(C.length)B("Nyahblok semua",()=>{d([]);f(l)});l.info.append(j);if(x&&C.includes(x.uid)){const L=[...l.kad].find(([,A])=>!C.includes(A.uid));if(L)r(l,L[0]);else l.besar.srcObject=null}o(l,k)}function b(l,k){const x=l.sambung.get(k);if(x){l.sambung.delete(k);try{x.close()}catch(T){}}g(l,k)}function w(l){const k=t;if(!k)
return;t=null;if(k.rakam&&k.rakam.state==="recording")k.rakam.stop();[...k.sambung.values(),...k.tonton.values()].forEach(x=>{try{x.close()}catch(T){}});if(k.ch)db.removeChannel(k.ch);if(k.chSuka)db.removeChannel(k.chSuka);if(k.peer)k.peer.destroy();if(k.stream)k.stream.getTracks().forEach(x=>x.stop());k.skrin.remove();k.balik.remove();if(l)say(l)}function E(l,k,x){const T=k.peer;b(l,T);l.sambung.
set(T,k);let C=false;k.on("stream",j=>{if(t!==l||C||l.sambung.get(T)!==k)return;C=true;p(l,T,x,j)});k.on("close",()=>{if(l.sambung.get(T)===k)b(l,T)});k.on("error",()=>{if(l.sambung.get(T)===k)b(l,T)})}function M(l){const k=Object.entries(l.ch.presenceState()).map(([C,j])=>({id:C,...j[j.length-1]})).filter(C=>C.tonton);l.penonton=k.length;const x=new Set(k.map(C=>C.id)),T=h(l)?.halang||[];l.tonton.
forEach((C,j)=>{if(!x.has(j)){l.tonton.delete(j);try{C.close()}catch(B){}}});if(!l.masuk||l.saya.tunggu)return;k.slice(0,10).forEach(C=>{if(!l.tonton.has(C.id)&&!T.includes(C.uid))l.tonton.set(C.id,l.peer.call(C.id,l.stream,{metadata:{uid:S.user.id}}))})}function R(l){if(t!==l)return;M(l);const k=s(l);if(!l.masuk){const T=h(l);if(T&&(T.halang||[]).includes(S.user.id))return w("Host dah halang awak\
 dari live ni");if(k.filter(C=>!C.tunggu).length>=e)return w("Video Live penuh ("+e+" orang)");l.masuk=true;l.saya.tunggu=!!(T&&T.kunci);l.ch.track(l.saya);if(!T)umum();return}if(l.saya.tunggu&&!h(l)){u(l,{tunggu:false});return}const x=new Set(k.map(T=>T.id));[...l.sambung.keys()].forEach(T=>{if(!x.has(T))b(l,T)});k.forEach(T=>{if(T.id===l.id||l.sambung.has(T.id)||T.tunggu||l.saya.tunggu)return;const C=l.
saya.masa>T.masa||l.saya.masa===T.masa&&l.id>T.id;if(C&&x.has(l.id))E(l,l.peer.call(T.id,l.stream,{metadata:{uid:S.user.id}}),T.uid)});f(l)}function N(){const l=t;if(!l)return;const k=document.querySelector("#main #bilikBox");if(k){if(l.skrin.parentNode===k.parentNode)return;k.before(l.skrin);l.skrin.style.display="";l.balik.remove()}else{if(l.skrin.parentNode===document.body)return;l.skrin.style.
display="none";document.body.append(l.skrin,l.balik)}i(l)}async function q(){if(!S.user)return needLogin();if(t)return;const l=el("div","ytDesk"),k=el("div","ytHead"),x=el("div","utama"),T=document.createElement("video"),C=el("div","ytNow"),j=el("div","bawah"),B=el("div","orang"),L=el("div","ytGrid3"),A=el("button","cta","📹 Balik ke Video Live");l.id="meetYT";T.autoplay=true;T.playsInline=true;
T.muted=true;k.append(el("b","ytLogo","▶ Video Live"));x.append(T);x.onclick=e=>{if(e.target!==T&&e.target!==x)return;(document.fullscreenElement?document.exitFullscreen():l.requestFullscreen?.())?.catch(()=>{})};A.id="btnBalik";A.style.cssText="position:fixed;right:10px;bottom:90px;z-index:9000";A.onclick=()=>{S.view={t:"bilik"};S.hist=[];render()};B.style.display="none";const y=t={skrin:l,balik:A,orang:B,besar:T,info:C,senarai:L,kad:new Map,sambung:new Map,tonton:new Map,penonton:0,masuk:false,
pilihan:""};const I=el("button","keluar","📞");I.onclick=()=>w("Keluar dari Video Live");j.append(I);l.append(k,x,j,C,B);const U=el("div","lencana","LIVE");x.append(L,U);y.lencana=U;y.mula=Date.now();y.suka=0;y.depan=true;f(y);N();hentiBunyi();let Y;try{Y=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:360}},audio:true})}catch(D){return w("Kame\
ra/mik tak dibenarkan")}if(t!==y)return Y.getTracks().forEach(D=>D.stop());y.stream=Y;y.peer=new Peer(PEER_OPT);y.peer.on("call",D=>{if(t!==y||y.saya.tunggu)return D.close();D.answer(Y);E(y,D,D.metadata?.uid)});y.peer.on("error",D=>{if(t===y&&D.type!=="peer-unavailable")say("Video: "+D.type)});y.peer.on("open",D=>{if(t!==y||y.ch)return;y.id=D;y.saya={uid:S.user.id,masa:Date.now(),mic:true,cam:true};
p(y,D,S.user.id,Y);y.ch=db.channel("bilik-video",{config:{presence:{key:D}}}).on("presence",{event:"sync"},()=>R(y)).subscribe();const V=el("button","","🎤"),H=el("button","","🎥"),ee=el("button","","👥"),te=el("button","","💬");const ae=(_,P,z,G,J)=>{_.enabled=!_.enabled;z.textContent=_.enabled?G:J;y.saya={...y.saya,[P]:_.enabled};y.kad.get(y.id).kotak.classList.toggle("tutup",!y.saya.cam);
if(y.masuk)y.ch.track(y.saya)};V.onclick=()=>ae(Y.getAudioTracks()[0],"mic",V,"🎤","🔇");H.onclick=()=>ae(Y.getVideoTracks()[0],"cam",H,"🎥","🚫");ee.onclick=()=>B.style.display=B.style.display==="none"?"":"none";te.onclick=()=>{const b=document.getElementById("meetYT");if(!b)return;b.classList.remove("sembunyi");const inp=b.querySelector("input.komen");if(inp){inp.focus();setTimeout(()=>inp.focus(),80)}};const K=el("button","","🔄"),W=el("button","","🔦"),ne=el("button","","❤️"),ie=el("button","","🔗");K.onclick=async()=>{K.disabled=true;const _=Y.
getVideoTracks()[0],P=_.enabled;_.stop();let z;const G=async X=>(await navigator.mediaDevices.getUserMedia({video:{facingMode:X?"user":"environment"}})).getVideoTracks()[0];try{z=await G(!y.depan);y.depan=!y.depan}catch(X){say("Kamera tak boleh ditukar");try{z=await G(y.depan)}catch(Q){}}K.disabled=false;if(!z)return;if(t!==y)return z.stop();z.enabled=P;Y.removeTrack(_);Y.addTrack(z);[...y.sambung.
values(),...y.tonton.values()].forEach(X=>X.peerConnection?.getSenders().find(Q=>Q.track?.kind==="video"||Q.track===null)?.replaceTrack(z));const J=y.kad.get(y.id);J.video.srcObject=Y;J.video.style.transform=y.depan?"scaleX(-1)":"";r(y,y.pilihan);if(y.pilihan===y.id&&!y.depan)y.besar.style.transform="";W.textContent="🔦"};W.onclick=async()=>{if(W.disabled)return;const P=W.textContent==="🔦";W.disabled=true;try{if(P&&y.depan){await K.onclick();if(y.depan)return}const _=Y.getVideoTracks()[0];if(!_)return say("Kamera tak aktif");for(let i=0;P&&i<10&&!_.getCapabilities?.().torch;i++)await new Promise(r=>setTimeout(r,200));if(!_.getCapabilities?.().torch)return say("Telefon atau pelayar ni tak benarkan lampu");await _.applyConstraints({advanced:[{torch:P}]});W.textContent=P?"💡":"🔦"}catch(z){say("Lampu tak boleh dibuka")}finally{W.disabled=false}};const Z=(_="❤️")=>{if(_==="❤️")y.suka++;const P=el("span","hati",_);P.style.right=8+Math.random()*40+"px";y.lencana.parentNode.append(P);setTimeout(()=>P.remove(),1800)};y.
chSuka=db.channel("live-suka").on("broadcast",{event:"arahan"},({payload:_})=>{if(t!==y||!_||_.to!==y.id||!m(y,_.from))return;if(_.jenis==="terima"){if(y.saya.tunggu)u(y,{tunggu:false})}else if(_.jenis==="tolak")w("Host tak terima permintaan join");else if(_.jenis==="kick")w("Awak dikeluarkan dari live");else if(_.jenis==="mic"&&y.saya.mic){V.click();say("Host tutup mic awak")}else if(_.jenis==="c\
am"&&y.saya.cam){H.click();say("Host tutup kamera awak")}}).on("broadcast",{event:"suka"},({payload:_})=>{if(t===y)Z(_?.e||"❤️")}).subscribe();ne.onclick=()=>{Z();y.chSuka.send({type:"broadcast",event:"suka",payload:{}})};ie.onclick=async()=>{const _={title:"MyChat Video Live",url:location.href.replace("/pen/","/full/")};try{if(navigator.share)await navigator.share(_);else{await navigator.clipboard.
writeText(_.url);say("Link disalin")}}catch(P){say("Tak dapat kongsi")}};const F=el("button","","⏺"),oe=el("button","","📨");F.onclick=()=>{if(y.rakam&&y.rakam.state==="recording")return y.rakam.stop();const _=[];let P;try{P=y.rakam=new MediaRecorder(new MediaStream(Y.getTracks()),{videoBitsPerSecond:8e5});P.start()}catch(z){return say("Pelayar tak boleh rekod")}P.ondataavailable=z=>_.push(z.data);
P.onstop=()=>{F.textContent="⏺";siapRekod(_,P.mimeType)};F.textContent="⏹";say("Merakam video awak (maksimum 5 minit)");setTimeout(()=>{if(P.state==="recording")P.stop()},3e5)};oe.onclick=jemputKawan;j.replaceChildren(V,H,K,W,ne,F,oe,ee,te,ie,I);const re=el("div","bawah"),O=document.createElement("input");["😂","😍","👏","🔥","😮","😢"].forEach(_=>{const P=el("button","",_);P.onclick=
()=>{Z(_);y.chSuka.send({type:"broadcast",event:"suka",payload:{e:_}})};re.append(P)});O.placeholder="Tajuk live awak…";O.maxLength=60;O.className="tajuk";O.onchange=()=>{y.saya={...y.saya,tajuk:O.value.trim()};if(y.masuk)y.ch.track(y.saya)};j.after(re,O)})}setInterval(()=>{dengarNotif();if(t&&!S.user)return w();N();if(t){const x=Math.floor((Date.now()-t.mula)/1e3),T=Math.max(s(t).length,1);t.lencana.
textContent="🔴 LIVE "+String(Math.floor(x/60)).padStart(2,"0")+":"+String(x%60).padStart(2,"0")+"  👤 "+T+"  👁 "+t.penonton+"  ❤️ "+t.suka}const l=document.getElementById("bilikBox");if(!l||document.getElementById("btnMeet"))return;const k=el("button","pick","📹 Video Live");k.id="btnMeet";k.style.cssText="margin:6px;color:#fff";k.onclick=q;l.before(k)},300)})();;{const e=document.createElement(
"style");e.textContent="input,textarea,select{font-size:16px!important}";document.head.append(e);let t=document.querySelector('meta[name="viewport"]');if(!t){t=document.createElement("meta");t.name="viewport";document.head.append(t)}t.content="width=device-width,initial-scale=1,maximum-scale=1"};{const e=document.createElement("style");e.textContent=`
#meetYT .utama{position:relative;aspect-ratio:1/1}
#meetYT .utama .ytGrid3{position:absolute;left:6px;top:6px;width:60%;grid-template-columns:repeat(4,minmax(0,1fr));gap:3px;align-content:start}
#meetYT .utama .ytCard3{position:relative}
#meetYT .utama .kad{aspect-ratio:3/4;border:1px solid #fff}
#meetYT .utama .ytCard3 b{position:absolute;left:2px;bottom:1px;margin:0;font-size:8px;z-index:2;text-shadow:0 0 3px #000}
#meetYT .utama .ytCard3 small{display:none}
#meetYT .lencana{position:absolute;right:6px;bottom:6px;background:rgba(0,0,0,.6);border-radius:8px;padding:4px 8px;font-size:11px}
#meetYT .hati{position:absolute;bottom:30px;font-size:24px;pointer-events:none;animation:naik 1.8s ease-out forwards}
@keyframes naik{to{transform:translateY(-220px);opacity:0}}
#meetYT .bawah{flex-wrap:wrap;gap:7px}
`;document.head.append(e)};{const e=document.createElement("style");e.textContent=`
#meetYT .aksi{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
#meetYT .tajuk{display:block;width:calc(100% - 16px);margin:0 8px 10px;padding:9px 12px;border-radius:999px;border:0;background:#2a2b2e;color:#fff;box-sizing:border-box}
`;document.head.append(e)};function kotakTindan(e){const t=el("div","laguModal"),a=el("div","laguBox");t.style.zIndex=100015;a.style.height="auto";a.style.maxHeight="80vh";a.style.overflowY="auto";const n=el("button","pick","Tutup");n.onclick=()=>t.remove();a.append(el("h2","",e),n);t.append(a);document.body.append(t);return{m:t,tambah:i=>a.insertBefore(i,n)}}function siapRekod(e,t){const a=(t||"v\
ideo/webm").split(";")[0],n=new File(e,"live_"+Date.now()+(a.includes("mp4")?".mp4":".webm"),{type:a});if(!n.size||!S.user)return;const i=kotakTindan("⏺ Rekod live siap"),s=URL.createObjectURL(n);const r=document.createElement("video");r.src=s;r.controls=true;r.playsInline=true;r.style.cssText="width:100%;max-height:40vh";const p=el("a","pick","💾 Simpan dalam telefon");p.href=s;p.download=n.name;
p.style.textAlign="center";const g=el("button","cta","📤 Post ke siaran");g.onclick=async()=>{g.disabled=true;if(await sendPost("🔴 Rekod live",null,n)){say("Dah dipost");i.m.remove();load()}else g.disabled=false};[r,p,g].forEach(i.tambah)}function jemputKawan(){const e=kotakTindan("📨 Jemput kawan"),t=S.follows.filter(a=>a.follower_id===S.user.id).map(a=>a.following_id);if(!t.length)e.tambah(
el("div","","Ikut kawan dulu untuk jemput mereka"));t.forEach(a=>{const n=prof(a),i=el("button","pick","Jemput "+(n.name||n.username));i.onclick=async()=>{i.disabled=true;const{error:s}=await db.from("messages").insert({sender_id:S.user.id,receiver_id:a,content:"🔴 Jom join Video Live! Buka Bilik, tekan Video Live."});if(s){say(s.message);i.disabled=false}else i.textContent="✓ Dijemput "+(n.name||
n.username)};e.tambah(i)})}let chNotif=null,notifUid="";function dengarNotif(){const e=S.user?S.user.id:"";if(e===notifUid)return;if(chNotif)db.removeChannel(chNotif);chNotif=null;notifUid=e;if(!e)return;chNotif=db.channel("live-notif").on("broadcast",{event:"mula"},({payload:t})=>{if(t&&t.uid!==e&&isFollowing(t.uid))say("🔴 "+(prof(t.uid).name||prof(t.uid).username)+" mula live. Pergi ke Bilik!")}).
subscribe()}function umum(){if(chNotif)chNotif.send({type:"broadcast",event:"mula",payload:{uid:S.user.id}})};let tabKini="chat";function pilihTab(e){tabKini=e;susunTab()}function susunTab(){const e=document.querySelector("#main #bilikBox");if(!e)return;let t=document.getElementById("tabBilik");if(!t){t=el("div");t.id="tabBilik";t.style.cssText="display:flex;gap:8px;margin:8px 0";[["chat","💬 Chat"],
["live","🎥 Live Video"]].forEach(([i,s])=>{const r=el("button","",s);r.dataset.tab=i;r.onclick=()=>pilihTab(i);t.append(r)});e.parentNode.insertBefore(t,e.parentNode.children[1]||e)}t.querySelectorAll("button").forEach(i=>{const s=i.dataset.tab===tabKini;i.style.cssText="flex:1;padding:11px;border-radius:999px;border:1px solid rgba(255,255,255,.4);font-weight:700;color:"+(s?"#000":"#fff")+";bac\
kground:"+(s?"#fff":"rgba(0,0,0,.45)")});const a=tabKini==="chat",n=(i,s)=>{if(i&&i.style.display!==(s?"":"none"))i.style.display=s?"":"none"};[e,e.nextElementSibling,document.getElementById("btnWpChat")].forEach(i=>n(i,a));[document.getElementById("btnTonton"),document.getElementById("btnMeet")].forEach(i=>n(i,!a));const my=document.getElementById("meetYT");if(my&&!my.classList.contains("terapung"))n(my,!a)}setInterval(susunTab,250);;{const e=document.createElement(
"style");e.textContent=`
#meetYT{position:fixed;inset:0;z-index:100002;margin:0;border-radius:0;display:flex;flex-direction:column;background:#000}
#meetYT .utama{position:absolute;inset:0;width:100%;height:100%;aspect-ratio:auto;border-radius:0;z-index:0}
#meetYT .utama>video{object-fit:cover}
#meetYT .ytHead,#meetYT .bawah,#meetYT .tajuk,#meetYT .ytNow,#meetYT .orang{position:relative;z-index:2;flex:none;background:transparent;text-shadow:0 1px 3px #000}
#meetYT .ytHead{margin-bottom:auto;padding:10px}
#meetYT .utama .ytGrid3{top:44px}
#meetYT .lencana{top:10px;bottom:auto;right:10px}
#meetYT .hati{bottom:220px}
#meetYT .bawah{padding:0 6px 8px;gap:6px}
#meetYT .bawah button{width:38px;height:38px;font-size:16px;background:rgba(0,0,0,.45)}
#meetYT .bawah .keluar{width:56px;background:#ea4335}
#meetYT .tajuk{background:rgba(0,0,0,.45)}
#meetYT .ytNow{padding:0 10px 10px}
#meetYT .orang{max-height:35vh;overflow:auto;background:rgba(0,0,0,.6);padding:8px 10px}
body:has(#meetYT) #toast{z-index:100020!important}
`;document.head.append(e)};{let n=function(i){const s=document.querySelector("#meetYT .komenTerbang");if(!s)return;const r=prof(i.user_id),p=(i.content||"").replace(/\[\[(LAGU|WARNA):[^\]]+\]\]/g,"").trim()||{image:"📷 Gambar",video:"🎥 Video",audio:"🎤 Suara"}[i.media_type]||"";const g=el("div");g.append(el("b","",(r.name||r.username)+": "),document.createTextNode(p.slice(0,120)));const v=Math.
max(0,a+900-Date.now());a=Date.now()+v;setTimeout(()=>{s.append(g);setTimeout(()=>g.remove(),6e3)},v)};var papar=n;let e=null;const t=document.createElement("style");t.textContent=`
#meetYT .komenTerbang{position:absolute;left:10px;bottom:230px;z-index:1;width:75%;pointer-events:none}
#meetYT .komenTerbang div{position:absolute;left:0;bottom:0;max-width:100%;padding:6px 12px;border-radius:16px;background:rgba(0,0,0,.5);color:#fff;font-size:14px;word-break:break-word;animation:komenNaik 6s linear forwards}
@keyframes komenNaik{75%{opacity:1}100%{transform:translateY(-260px);opacity:0}}
#meetYT input.komen{position:relative;z-index:2;flex:none;margin:0 8px 8px;padding:10px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.4);background:rgba(0,0,0,.45);color:#fff}
`;document.head.append(t);let a=0;setInterval(()=>{const i=document.getElementById("meetYT");if(!i){if(e){db.removeChannel(e);e=null}return}if(!e)e=db.channel("live-komen").on("postgres_changes",{event:"INSERT",schema:"public",table:"bilik"},p=>{if(String(p.new.content||"").includes("[[LIVE]]"))n({...p.new,content:String(p.new.content).replace("[[LIVE]]","")})}).subscribe();if(i.querySelector(".komenTerbang"))return;const s=el("div","komenTerbang"),r=document.createElement("input");r.className="komen";r.placeholder=
"Tulis komen…";r.maxLength=200;r.enterKeyHint="send";r.onkeydown=async p=>{if(p.key!=="Enter")return;const g=r.value.trim();if(!g)return;r.value="";if(!await window.simpanBilik("[[LIVE]]"+g,"",""))r.value=g};i.querySelector(".tajuk")?.before(r);if(r.parentNode)i.append(s)},300)};{const e=document.createElement("style");e.textContent=`
#meetYT .togol{position:relative;z-index:3;flex:none;align-self:flex-end;margin:0 10px 8px;width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.5);background:rgba(0,0,0,.5);color:#fff;font-size:20px;padding:0}
#meetYT.sembunyi .bawah,#meetYT.sembunyi .tajuk,#meetYT.sembunyi .orang{display:none!important}
#meetYT.sembunyi .komenTerbang{bottom:120px}
`;document.head.append(e);setInterval(()=>{const t=document.getElementById("meetYT");if(!t||t.querySelector(".togol"))return;const a=t.querySelector(".bawah");if(!a)return;const n=el("button","togol","☰");n.type="button";n.onclick=()=>{n.textContent=t.classList.toggle("sembunyi")?"☰":"✕"};t.classList.add("sembunyi");a.before(n)},200)};{const e=document.createElement("style");e.textContent=`
#meetYT.sembunyi .ytHead,#meetYT.sembunyi .utama .ytGrid3,#meetYT.sembunyi .lencana,#meetYT.sembunyi input.komen,#meetYT.sembunyi .ytNow{display:none!important}
#meetYT.sembunyi .togol{margin-top:auto;margin-bottom:20px}
#meetYT.sembunyi .komenTerbang{bottom:80px}
`;document.head.append(e)};{let t=function(){const n=e;if(!n)return;e=null;if(n.ch)db.removeChannel(n.ch);if(n.chK)db.removeChannel(n.chK);n.peer.destroy();n.l.remove()},a=function(){if(!S.user)return needLogin();if(e)return;if(document.getElementById("meetYT"))return say("Awak tengah live");hentiBunyi();const n=el("div"),i=el("div"),s=el("div","","Mencari live…"),r=el("div"),p=el("div"),g=document.
createElement("input"),v=el("button","","✕");n.id="tontonYT";n.style.cssText="position:fixed;inset:0;z-index:100002;background:#000;color:#fff;display:flex;flex-direction:column";i.style.cssText="flex:1;min-height:0;display:grid;grid-auto-rows:minmax(0,1fr);gap:3px";s.style.cssText="position:absolute;top:14px;left:12px;text-shadow:0 1px 3px #000";r.style.cssText="position:absolute;left:10px;righ\
t:80px;bottom:70px;max-height:35vh;overflow:hidden;pointer-events:none";p.style.cssText="display:flex;gap:8px;padding:8px";g.placeholder="Tulis komen…";g.maxLength=200;g.style.cssText="flex:1;min-width:0;padding:10px 14px;border-radius:999px;border:0";v.style.cssText="width:44px;border-radius:50%;border:0;background:#ea4335;color:#fff";v.onclick=t;p.append(g,v);n.append(i,s,r,p);document.body.append(
n);const c=e={l:n,peer:new Peer(PEER_OPT),video:new Map};const d=()=>{const h=c.video.size;i.style.gridTemplateColumns=h>2?"1fr 1fr":"1fr";s.textContent=h?"🔴 Menonton "+h+" orang live":"Belum ada orang live"};g.onkeydown=async h=>{const m=g.value.trim();if(h.key!=="Enter"||!m)return;g.value="";if(!await window.simpanBilik("[[LIVE]]"+m,"",""))g.value=m};c.peer.on("call",h=>{if(e!==c)return;h.answer();h.on(
"stream",m=>{if(e!==c||c.video.has(h.peer))return;const u=document.createElement("video");u.autoplay=true;u.playsInline=true;u.srcObject=m;u.style.cssText="width:100%;height:100%;object-fit:cover;min-height:0";i.append(u);c.video.set(h.peer,u);u.play().catch(()=>{});d()})});c.peer.on("open",h=>{if(e!==c||c.ch)return;let m=false;c.ch=db.channel("bilik-video",{config:{presence:{key:h}}}).on("presenc\
e",{event:"sync"},()=>{if(e!==c)return;if(!m){m=true;c.ch.track({uid:S.user.id,tonton:true});return}const u=c.ch.presenceState();c.video.forEach((o,f)=>{if(!u[f]){o.remove();c.video.delete(f)}});d()}).subscribe();c.chK=db.channel("tonton-komen").on("postgres_changes",{event:"INSERT",schema:"public",table:"bilik"},u=>{if(!String(u.new.content||"").includes("[[LIVE]]"))return;u.new.content=String(u.new.content).replace("[[LIVE]]","");const o=prof(u.new.user_id),f=el("div","",(o.name||o.username)+": "+String(u.new.
content||"").replace(/\[\[[A-Z]+:[^\]]+\]\]/g,"").slice(0,120));f.style.cssText="background:rgba(0,0,0,.5);border-radius:14px;padding:6px 12px;margin-top:5px;width:fit-content;max-width:100%";r.append(f);setTimeout(()=>f.remove(),7e3)}).subscribe()})};var tutup=t,tonton=a;let e=null;setInterval(()=>{if(e&&!S.user)return t();const n=document.getElementById("btnMeet");if(!n||document.getElementById(
"btnTonton"))return;const i=el("button","pick","👁 Tonton");i.id="btnTonton";i.style.cssText="margin:6px;color:#fff";i.onclick=a;n.after(i)},300)};document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest("#meet .senarai img, .bub img, .post img.media");if(!t||!t.src)return;e.preventDefault();e.stopPropagation();const a=el("div"),n=document.createElement("img");a.style.cssText=
"position:fixed;inset:0;z-index:100020;background:rgba(0,0,0,.94);display:flex;align-items:center;justify-content:center";n.src=t.src;n.style.cssText="max-width:100%;max-height:100%;object-fit:contain";const i=el("button","","✕");i.style.cssText="position:absolute;top:14px;right:14px;width:42px;height:42px;border-radius:50%;border:0;background:#fff;color:#000;font-size:18px";a.onclick=()=>a.remove();
a.append(n,i);document.body.append(a)},true);;const WARNA=["#ef4444","#f97316","#facc15","#22c55e","#14b8a6","#3b82f6","#8b5cf6","#ec4899","#111827","#ffffff"];let warnaSaya="";try{warnaSaya=localStorage.getItem("mychat_warna")||""}catch(e){}function tambahWarna(e){return warnaSaya?e+"\n[[WARNA:"+warnaSaya+"]]":e}function warnaPesan(e,t){const a=(e||"").match(/\n?\[\[WARNA:(#[0-9a-f]{6})\]\]/);if(!a)
return e||"";t.style.background=a[1];t.style.color=["#facc15","#ffffff","#22c55e","#14b8a6","#f97316"].includes(a[1])?"#000":"#fff";return e.replace(a[0],"")}function pilihWarna(){const e=el("div","laguModal"),t=el("div","laguBox"),a=el("div");e.style.zIndex=100015;t.style.height="auto";a.style.cssText="display:grid;grid-template-columns:repeat(5,1fr);gap:12px;justify-items:center";const n=r=>{warnaSaya=
r;try{localStorage.setItem("mychat_warna",r)}catch(p){}e.remove();say("Warna mesej ditukar")};WARNA.forEach(r=>{const p=el("button");p.style.cssText="width:44px;height:44px;border-radius:50%;border:2px solid #fff;background:"+r;p.onclick=()=>n(r);a.append(p)});const i=el("button","pick","Warna asal"),s=el("button","pick","Tutup");i.onclick=()=>n("");s.onclick=()=>e.remove();t.append(el("h2","","🎨\
 Warna mesej awak"),a,i,s);e.append(t);document.body.append(e)}setInterval(()=>{document.querySelectorAll('textarea[placeholder*="kepada semua"],textarea[placeholder*="Tulis mesej"]').forEach(e=>{const t=e.parentNode.querySelector(".row");if(!t)return;let a=t.querySelector(".warnaBtn");if(!a){a=el("button","warnaBtn","🎨");a.type="button";a.onclick=pilihWarna;a.style.cssText="border-radius:50%;w\
idth:36px;height:36px;padding:0;flex:0 0 auto;border:2px solid #fff";t.style.flexWrap="wrap";t.querySelector(".cta").before(a)}a.style.background=warnaSaya||"rgba(255,255,255,.85)"})},600);;async function padamChat(e,t){if(!confirm("Padam mesej ini?"))return false;const{data:a,error:n}=await db.from(e).delete().eq("id",t).select("id");if(n||!a||!a.length){say(n?n.message:"Tak dapat padam. Run SQL \
padam dulu");return false}return true}function butangPadam(e){const t=el("button","","🗑 Padam");t.style.cssText="display:block;margin-top:4px;border:0;border-radius:999px;padding:2px 9px;font-size:11px;background:rgba(0,0,0,.35);color:#fff";t.onclick=a=>{a.stopPropagation();e()};return t}(function(){const e=document.createElement("style");e.textContent=`
#meet{background:#0b0b10!important}
#meet .tengah{flex:1;min-height:0;overflow:hidden}
#meet .grid{display:grid!important;gap:3px!important;padding:3px!important;
height:100%!important;box-sizing:border-box;overflow-y:auto;align-content:stretch!important}
#meet .petak{min-height:0!important;min-width:0;height:100%;
border-radius:4px;overflow:hidden;position:relative;background:#1c1c24}
#meet .petak video{width:100%;height:100%;object-fit:cover;display:block}
#meet .kosong{background:transparent!important;color:transparent!important;
border:0!important;box-shadow:none!important}
#meet .petak.besar{position:fixed!important;inset:0!important;width:100%!important;
height:100%!important;z-index:6;border-radius:0}
#meet .sembang{height:45%!important;max-height:45%!important}
#meet .bawah{display:flex;gap:10px;justify-content:center;align-items:center;
padding:10px;background:#111118}
#meet .bawah button{width:48px;height:48px;border-radius:50%;border:0;
background:#2a2a35;color:#fff;font-size:19px}
#meet .bawah .keluar{background:#e02424;width:64px;border-radius:999px}
#meet .atas{background:transparent!important;padding:8px!important}
#meet .atas button{background:rgba(0,0,0,.18)!important;
backdrop-filter:none!important;
-webkit-backdrop-filter:none!important;
color:#fff!important;border:1px solid rgba(255,255,255,.35)!important;
border-radius:999px!important;padding:8px 16px!important;font-size:14px!important;
font-weight:600;box-shadow:0 4px 18px rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.45)!important;
text-shadow:0 1px 4px rgba(0,0,0,.5)}
`;document.head.append(e);function t(){const a=document.querySelector("#meet .grid");if(!a)return;const n=innerWidth>innerHeight;const i=n?6:5;const s=a.querySelectorAll(".petak").length;const r=Math.max(n?4:6,Math.ceil(s/i));const p=i*r-s;let g=a.querySelectorAll(".kosong").length;while(g<p){const v=document.createElement("div");v.className="kosong";a.append(v);g++}while(g>p){a.querySelector(".ko\
song").remove();g--}a.style.gridTemplateColumns="repeat("+i+",minmax(0,1fr))";a.style.gridTemplateRows="repeat("+r+",minmax(0,1fr))"}new MutationObserver(t).observe(document.body,{childList:true,subtree:true});addEventListener("resize",t);setInterval(t,1e3);t()})();(function(){const e=document.createElement("style");e.textContent=`
#nav{height:auto!important;padding:6px 4px calc(8px + env(safe-area-inset-bottom))!important}
#nav button,#nav [data-t]{font-size:32px!important;line-height:1.15!important;padding:4px 2px!important}
#nav button span,#nav [data-t] span{display:block!important;font-size:14px!important;
font-weight:600!important;margin-top:2px!important}
#nav svg,#nav img{width:34px!important;height:34px!important}
`;document.head.append(e);function t(){document.querySelectorAll("#nav *").forEach(n=>{if(n.children.length===0&&(n.textContent||"").trim()==="+"){n.style.setProperty("font-size","52px","important");n.style.setProperty("line-height","1","important");n.style.setProperty("font-weight","700","important");n.style.setProperty("display","inline-block","important");const i=n.closest("button")||n.parentElement;
if(i)i.style.setProperty("font-size","52px","important")}});const a=document.getElementById("plus");if(a){a.style.setProperty("font-size","52px","important");a.querySelectorAll("*").forEach(n=>n.style.setProperty("font-size","52px","important"))}}t();new MutationObserver(t).observe(document.body,{childList:true,subtree:true});setInterval(t,800)})();(function(){const e=document.createElement("style");
e.textContent=`
#main .prof .btns{display:flex!important;flex-wrap:nowrap!important;gap:7px!important;
justify-content:center!important;align-items:stretch!important;width:100%!important;
box-sizing:border-box!important;padding:0 6px!important}
#btnBerdua{display:flex!important;gap:7px!important;margin:0!important;
flex:2 1 0!important;min-width:0!important}
#main .prof .btns>button{flex:1 1 0!important;min-width:0!important}
#btnBerdua button{flex:1 1 0!important;min-width:0!important}
#main .prof .btns button,#btnBerdua button{
background:rgba(0,0,0,.18)!important;
backdrop-filter:none!important;
-webkit-backdrop-filter:none!important;
color:#fff!important;border:1px solid rgba(255,255,255,.35)!important;
border-radius:999px!important;padding:10px 2px!important;
font-size:14px!important;font-weight:600!important;white-space:nowrap!important;
text-align:center!important;overflow:hidden!important;text-overflow:ellipsis!important;
box-shadow:none!important;
text-shadow:none!important}
#main .prof .btns button:active,#btnBerdua button:active{
background:rgba(0,0,0,.18)!important}
`;document.head.append(e);function t(){document.querySelectorAll("#btnBerdua button").forEach(a=>{if(a.textContent.includes("Berdua"))a.textContent="📹 Live"})}t();new MutationObserver(t).observe(document.body,{childList:true,subtree:true});setInterval(t,800)})();
/* TAMAT BAHAGIAN 3 */

/* ===== BUTANG TERAPUNG DALAM LIVE V3 ===== */
(function(){
const st=document.createElement("style");
st.textContent=`
#meetYT.terapung{
  inset:auto!important;
  left:50%!important;top:50%!important;
  right:auto!important;bottom:auto!important;
  transform:translate(-50%,-50%);
  width:72vw!important;max-width:320px!important;
  height:52dvh!important;max-height:480px!important;
  min-width:180px;min-height:240px;
  border-radius:18px!important;overflow:hidden!important;
  z-index:100010!important;
  box-shadow:0 14px 40px rgba(0,0,0,.65)!important;
  border:1px solid rgba(255,255,255,.35)!important;
  touch-action:none;
}
#meetYT.terapung .tajuk,#meetYT.terapung .ytNow,#meetYT.terapung .orang{display:none!important} #meetYT.terapung input.komen{display:block!important;flex:none!important;margin:0 6px 6px!important;padding:8px 12px!important;font-size:16px!important;height:38px!important;box-sizing:border-box!important;width:auto!important;touch-action:auto!important}
#meetYT.terapung .bawah{padding:0 4px 6px!important;gap:4px!important}
#meetYT.terapung .bawah button{
  width:30px!important;height:30px!important;font-size:13px!important
}
#meetYT.terapung .bawah .keluar{width:44px!important}
#btnTerapung{
  width:auto!important;border-radius:999px!important;
  padding:0 10px!important;font-size:11px!important;font-weight:700!important;
  background:rgba(0,0,0,.55)!important;color:#fff!important;
}
`;
document.head.appendChild(st);

function pasang(){
  const box=document.getElementById("meetYT");
  if(!box||box.querySelector("#btnTerapung"))return;
  const bar=box.querySelector(".bawah");
  if(!bar)return;

  const btn=document.createElement("button");
  btn.id="btnTerapung";
  btn.textContent="Terapung";
  const keluar=bar.querySelector(".keluar");
  if(keluar)bar.insertBefore(btn,keluar);
  else bar.appendChild(btn);

  btn.onclick=e=>{
    e.stopPropagation();
    const on=box.classList.toggle("terapung");
    btn.textContent=on?"Besar":"Terapung";
    ["left","top","width","height","transform","max-width","max-height"]
      .forEach(p=>box.style.removeProperty(p));
  };

  let mode="",sx=0,sy=0,ox=0,oy=0,ow=0,oh=0;

  box.addEventListener("pointerdown",e=>{
    if(!box.classList.contains("terapung"))return;
    if(e.target.closest("button,input"))return;

    const r=box.getBoundingClientRect();
    const tepiKanan=e.clientX>r.right-28;
    const tepiBawah=e.clientY>r.bottom-28;
    const tepiKiri=e.clientX<r.left+28;
    const tepiAtas=e.clientY<r.top+28;

    /* dekat tepi/bucu = ubah saiz, tengah = alih tempat */
    mode=(tepiKanan||tepiBawah||tepiKiri||tepiAtas)?"saiz":"alih";
    box.dataset.tepi=(tepiKiri?"kiri":"")+(tepiAtas?"atas":"");

    sx=e.clientX;sy=e.clientY;
    ox=r.left;oy=r.top;ow=r.width;oh=r.height;
    box.style.setProperty("transform","none","important");
    box.style.setProperty("left",ox+"px","important");
    box.style.setProperty("top",oy+"px","important");
    box.setPointerCapture(e.pointerId);
  });

  box.addEventListener("pointermove",e=>{
    if(!mode)return;
    const dx=e.clientX-sx, dy=e.clientY-sy;

    if(mode==="alih"){
      let x=Math.max(4,Math.min(ox+dx,innerWidth-box.offsetWidth-4));
      let y=Math.max(4,Math.min(oy+dy,innerHeight-box.offsetHeight-4));
      box.style.setProperty("left",x+"px","important");
      box.style.setProperty("top",y+"px","important");
      return;
    }

    /* ubah saiz ikut arah tarik */
    let w=ow+dx, h=oh+dy, x=ox, y=oy;
    if(box.dataset.tepi.includes("kiri")){ w=ow-dx; x=ox+dx; }
    if(box.dataset.tepi.includes("atas")){ h=oh-dy; y=oy+dy; }

    w=Math.max(180,Math.min(w,innerWidth-8));
    h=Math.max(240,Math.min(h,innerHeight-8));
    if(box.dataset.tepi.includes("kiri"))x=ox+ow-w;
    if(box.dataset.tepi.includes("atas"))y=oy+oh-h;

    box.style.setProperty("width",w+"px","important");
    box.style.setProperty("height",h+"px","important");
    box.style.setProperty("max-width","none","important");
    box.style.setProperty("max-height","none","important");
    box.style.setProperty("left",Math.max(4,x)+"px","important");
    box.style.setProperty("top",Math.max(4,y)+"px","important");
  });

  box.addEventListener("pointerup",()=>mode="");
  box.addEventListener("pointercancel",()=>mode="");
}

pasang();
setInterval(pasang,600);
})();
;(function(){
  const st=document.createElement("style");
  st.textContent="#meetYT input.komen{width:65%!important;box-sizing:border-box!important;margin:0 8px 8px!important}";
  document.head.appendChild(st);
})();
/* ===== LOGO BUTANG TERAPUNG / BESAR ===== */
;(function(){
  const svg=d=>'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>')+'")';
  const kecil=svg('<rect x="3" y="5" width="18" height="14" rx="2"/><rect x="12" y="11" width="6" height="5" fill="black"/>');
  const besar=svg('<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>');
  const st=document.createElement("style");
  st.textContent=`
#meetYT .bawah button{width:32px!important;height:32px!important;font-size:14px!important;padding:0!important}
#meetYT .bawah .keluar{width:46px!important}
#meetYT .bawah #btnTerapung{font-size:0!important}
#meetYT .bawah #btnTerapung::before{content:"";display:block;width:17px;height:17px;margin:auto;background:#fff;
-webkit-mask:${kecil} center/contain no-repeat;mask:${kecil} center/contain no-repeat}
#meetYT.terapung .bawah #btnTerapung::before{-webkit-mask-image:${besar};mask-image:${besar}}
`;
  document.head.appendChild(st);
})();
;(function(){var s=document.createElement('style');s.id='glassJernih';s.textContent='/* === GLASS KACA JERNIH SEMUA — tembus wallpaper, tiada kabur === */\n*{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}\nheader,nav,#nav,#main,.modal{background:transparent!important;border:0!important;box-shadow:none!important}\n.box,.sheet,.loginCard,.liveSheet,.post,.bub,.bub.me,.prof,.com,.empty,.toast,\nbutton,.cta,.ghost,.pick,.pill,.lgBtn,.lgGreen,.lgGhost,.lgField,.tabs button,.tabs button.on,\nheader button,#menuArrow,#btnApk,input,textarea,select,.sendbar,.livebar,.ytBar,.ytCard,.ytChip,\n.liveTabs span,.liveCountries span,.radios button,.profTabs button,.feedToggle button{\n background:rgba(255,255,255,.08)!important;\n border:1px solid rgba(255,255,255,.35)!important;\n box-shadow:none!important;color:#fff!important}\nbutton,input,textarea,select,.box,.sheet,.post,.bub,small,span,p,h1,h2,h3,b,label,a{\n color:#fff!important;text-shadow:0 1px 3px rgba(0,0,0,.85)!important}\n::placeholder{color:rgba(255,255,255,.85)!important;text-shadow:0 1px 3px rgba(0,0,0,.85)}\n.logo img,.lgLogo img{filter:none!important}\n';document.head.appendChild(s)})();
;(function(){var s=document.createElement('style');s.textContent='#nav,#nav button,#nav button.on{background:transparent!important;border:0!important;box-shadow:none!important;outline:0!important}';document.head.appendChild(s)})();
;(function(){var s=document.createElement('style');s.textContent='body{background-size:cover!important;background-position:center!important;background-attachment:fixed!important}#bilikBox,#dmBox,.prof{background-color:transparent!important;background-size:cover!important;background-position:center!important}';document.head.appendChild(s)})();
;(function(){var s=document.createElement('style');s.textContent='.profTabs button{opacity:1!important;font-size:15px!important;font-weight:800!important}.profStats span,.profStats b{opacity:1!important}.empty{font-size:16px!important;font-weight:700!important}#menuArrow{font-size:16px!important;font-weight:800!important;padding:10px 34px!important}small,span{opacity:1!important}';document.head.appendChild(s)})();
window.simpanDm=async function(i,s,r,ty){s=tambahWarna(s);let q=await db.from("messages").insert({sender_id:S.user.id,receiver_id:i,content:s,media_url:r||null,media_type:ty||null});if(q.error)q=await db.from("messages").insert({sender_id:S.user.id,receiver_id:i,content:s+(r?"\n"+r:"")});if(q.error){say(q.error.message);return false}await load();return true};

/* WALLPAPER PROFIL — buat balik semua */
;(function(){
const LIST=["https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=80","https://images.unsplash.com/photo-1519046904884-53103b34b206?w=900&q=80","https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=900&q=80","https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=900&q=80","https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900&q=80","https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=900&q=80","https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=900&q=80","https://images.unsplash.com/photo-1514565131-fce0801e5785?w=900&q=80","https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80","https://images.unsplash.com/photo-1538370965046-79c0d6907d47?w=900&q=80"];
async function simpan(url){
 if(!S.user)return needLogin();
 $("editErr").textContent="Menyimpan wallpaper profil…";
 const {error}=await db.from("profiles").update({profile_wallpaper_url:url}).eq("id",S.user.id);
 if(error){$("editErr").textContent="Gagal: "+error.message;return}
 if(mine())mine().profile_wallpaper_url=url;
 document.querySelectorAll(".prof").forEach(p=>{p.style.backgroundImage=url?'linear-gradient(rgba(10,10,30,.35),rgba(10,10,30,.35)),url("'+url+'")':"";p.style.backgroundSize="cover";p.style.backgroundPosition="center"});
 $("editErr").textContent=url?"✓ Wallpaper profil dah tukar":"✓ Wallpaper profil asal";
 say("Wallpaper profil disimpan");
}
function buat(){
 const box=$("pwalls"); if(!box||box.dataset.baru)return; box.dataset.baru="1";
 box.replaceChildren(); box.style.cssText="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 0";
 LIST.forEach(u=>{const im=document.createElement("img");im.src=u;im.style.cssText="width:100%;height:70px;object-fit:cover;border-radius:12px;cursor:pointer";
  im.onclick=()=>{box.querySelectorAll("img").forEach(x=>x.style.outline="");im.style.outline="3px solid #e021c8";window.pickedPWall=u;simpan(u)};box.append(im)});
 const asal=el("button","ghost","Wallpaper profil asal"); asal.type="button";
 asal.onclick=()=>{window.pickedPWall="";simpan("")}; box.after(asal);
 const f=$("eWall");
 if(f)f.onchange=async()=>{const file=f.files[0];if(!file)return;
  try{const bmp=await createImageBitmap(file),c=document.createElement("canvas"),p=Math.min(900/bmp.width,900/bmp.height,1);
  c.width=bmp.width*p;c.height=bmp.height*p;c.getContext("2d").drawImage(bmp,0,0,c.width,c.height);
  window.pickedPWall=c.toDataURL("image/jpeg",.75);simpan(window.pickedPWall)}
  catch(e){$("editErr").textContent="Gambar tak boleh baca"}};
}
setInterval(buat,500);buat();
})();

/* ===== WALLPAPER ASING-ASING: halaman / profil / chat ===== */
;(function(){
const st=document.createElement("style");
st.textContent=".prof{background-color:transparent!important}";
document.head.appendChild(st);
function letak(el,url){
 const v=url?'linear-gradient(rgba(10,10,30,.35),rgba(10,10,30,.35)),url("'+url+'")':"";
 if(el.dataset.wpAsing!==v){el.dataset.wpAsing=v;
  if(v)el.style.setProperty("background-image",v,"important");
  else el.style.removeProperty("background-image");
  el.style.setProperty("background-size","cover","important");
  el.style.setProperty("background-position","center","important");}
}
async function asing(){
 if(!S.user)return;
 /* 1) HALAMAN — body saja, dari wallpaper_url */
 const halaman=(mine()&&mine().wallpaper_url)||"";
 if(document.body.dataset.wpAsing!==halaman){
   const u=await b2Url(halaman).catch(()=>"");
   letak(document.body,u);document.body.dataset.wpAsing=halaman;}
 /* 2) PROFIL — kotak .prof saja, dari profile_wallpaper_url orang tu */
 const profEl=document.querySelector("#main .prof");
 if(profEl&&S.view.t==="profile"){
   const url=(S.profiles[S.view.id]||{}).profile_wallpaper_url||"";
   if(profEl.dataset.wpSumber!==url){profEl.dataset.wpSumber=url;
     const u=await b2Url(url).catch(()=>"");letak(profEl,u);}}
 /* 3) CHAT — bilikBox / dmBox saja, asing ikut bilik & orang */
 const chatEl=document.querySelector("#main #bilikBox, #main #dmBox");
 if(chatEl){
   const key="mychat_wp_"+S.user.id+"_"+(chatEl.id==="bilikBox"?"bilik":chatEl.dataset.id);
   let url="";try{url=localStorage.getItem(key)||""}catch(e){}
   if(chatEl.dataset.wpSumber!==key+"|"+url){chatEl.dataset.wpSumber=key+"|"+url;letak(chatEl,url);}}
}
setInterval(asing,500);asing();
})();

/* ===== KOTAK BAWAH PROFIL SAMA LEBAR KOTAK NAMA ===== */
;(function(){const s=document.createElement("style");s.textContent=
".profTabs{display:flex!important}.profTabs button{flex:1 1 0!important;min-width:0!important;box-sizing:border-box!important}"+
".profGrid .empty{grid-column:1/-1!important;width:100%!important;max-width:none!important;box-sizing:border-box!important}";
document.head.appendChild(s)})();

/* ===== GAMBAR GRID PROFIL SAMA BESAR ===== */
;(function(){const s=document.createElement("style");s.textContent=
".profGrid .gi{position:relative!important;height:0!important;padding-bottom:133.33%!important;overflow:hidden!important}"+
".profGrid .gi img,.profGrid .gi video{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:cover!important;display:block!important}";
document.head.appendChild(s)})();

/* BETUL 3: wallpaper boleh ubah, kotak sama, bawah tiada garisan */
;(function(){const s=document.createElement("style");s.textContent=
"#nav,#nav button,#nav [data-t],#nav .plus{background:transparent!important;border:0!important;box-shadow:none!important;outline:0!important}"+
".profTabs{display:flex!important}.profTabs button{flex:1 1 0!important;min-width:0!important;box-sizing:border-box!important}";
document.head.appendChild(s);
document.addEventListener("click",e=>{const im=e.target.closest&&e.target.closest("#walls img");if(im&&im.src){document.body.style.setProperty("background-image",'linear-gradient(rgba(10,10,30,.35),rgba(10,10,30,.35)),url("'+im.src+'")',"important");document.body.dataset.wpAsing="__tukar__"}},true);
})();
;(function(){const asal=window.simpanBilik;let ch=null,siap=false;function buat(){if(ch)return ch;ch=db.channel("komen-live-asing",{config:{broadcast:{self:true}}});ch.on("broadcast",{event:"komen"},p=>{const d=p.payload||{};document.querySelectorAll("#meetYT .komenTerbang").forEach(s=>{const r=prof(d.user_id),g=el("div");g.append(el("b","",(r.name||r.username)+": "),document.createTextNode(String(d.content||"").slice(0,120)));s.append(g);setTimeout(()=>g.remove(),6000)});document.querySelectorAll("#tontonYT .komenTonton").forEach(s=>{const r=prof(d.user_id),f=el("div","",(r.name||r.username)+": "+String(d.content||"").slice(0,120));f.style.cssText="background:rgba(0,0,0,.5);border-radius:14px;padding:6px 12px;margin-top:5px;width:fit-content;max-width:100%";s.append(f);setTimeout(()=>f.remove(),7000)})});ch.subscribe(s=>{siap=s==="SUBSCRIBED"});return ch}setInterval(()=>{if(document.getElementById("meetYT")||document.getElementById("tontonYT"))buat()},500);window.simpanBilik=async function(c,d,h){if(String(c||"").includes("[[LIVE]]")){buat();const teks=String(c).replace("[[LIVE]]","").trim();for(let i=0;i<20&&!siap;i++)await new Promise(r=>setTimeout(r,150));await ch.send({type:"broadcast",event:"komen",payload:{user_id:S.user.id,content:teks}});return true}return asal(c,d,h)}})();
;(function(){
const PAUTAN="";
window.addEventListener("click",e=>{
  const a=e.target.closest&&e.target.closest("#kongsiM a");
  if(!a)return;
  e.stopPropagation();
  const nama=a.textContent;
  let h=a.getAttribute("href");
  if(h.startsWith("intent:"))h="https://m.facebook.com/sharer.php?u="+encodeURIComponent(location.href);
  if(PAUTAN)h=h.split(encodeURIComponent(location.href)).join(encodeURIComponent(PAUTAN));
  a.href=h;a.target="_blank";a.rel="noopener";
  if(nama==="TikTok"||nama==="Instagram")navigator.clipboard?.writeText(PAUTAN||location.href).then(()=>say("Link disalin, tampal dalam "+nama)).catch(()=>{});
},true);
})();
;(function(){
const s=document.createElement("style");
s.textContent='body:has(.modal.show,#kongsiM) header,body:has(.modal.show,#kongsiM) #main,body:has(.modal.show,#kongsiM) #nav,body:has(.modal.show,#kongsiM) #btnApk,body:has(#topMenu:not(.sembunyi)) #main{visibility:hidden!important}';
document.head.appendChild(s);
document.addEventListener("click",e=>{
  const t=e.target,menu=document.getElementById("topMenu");
  if(t.matches(".modal.show")&&!["authM","postM","editM"].includes(t.id))t.classList.remove("show");
  if(menu&&!t.closest("#menuArrow")&&(t.closest("#topMenu button")||!t.closest("#topMenu")))menu.classList.add("sembunyi");
},true);
})();
;(function(){
const s=document.createElement("style");
s.textContent='body:has(.laguModal) header,body:has(.laguModal) #main,body:has(.laguModal) #nav,body:has(.laguModal) #btnApk,body:has(.laguModal) .modal{visibility:hidden!important}';
document.head.appendChild(s);
document.addEventListener("click",e=>{
  const t=e.target;
  if(t.matches(".laguModal"))t.remove();
  if(t.matches("#postM.show,#editM.show"))t.classList.remove("show");
},true);
})();
;(function(){
const s=document.createElement("style");
s.textContent=".post .who{flex-direction:row!important;justify-content:center!important;align-items:center!important;gap:9px!important}";
document.head.appendChild(s);
})();
;(function(){
let T=[];
const sama=(x,id)=>x.post_id===id;
const saya=id=>S.user&&T.some(x=>sama(x,id)&&x.user_id===S.user.id);
function lukis(b){
  const id=b.dataset.id;
  b.textContent="💩 "+T.filter(x=>sama(x,id)).length;
  b.style.outline=saya(id)?"2px solid #facc15":"";
}
async function muat(){
  const{data,error}=await db.from("taik").select("*");
  if(error)return;
  T=data;
  document.querySelectorAll(".taikBtn").forEach(lukis);
}
const asal=card;
card=function(p,sub){
  const k=asal(p,sub),b=el("button","taikBtn");
  b.dataset.id=String(p.id);
  b.onclick=async e=>{
    e.stopPropagation();
    if(!S.user)return needLogin();
    const f={post_id:b.dataset.id,user_id:S.user.id};
    const r=saya(f.post_id)?await db.from("taik").delete().match(f):await db.from("taik").insert(f);
    if(r.error)return say(r.error.message);
    muat();
  };
  lukis(b);
  const a=k.querySelector(".acts");
  a.insertBefore(b,a.children[1]);
  return k;
};
muat();
setInterval(muat,15000);
})();

;(function(){
const baca=u=>{const m=/^vid:([\d.]+),([\d.]+),(\d+)\|(.+)$/.exec(u||"");return m&&{mula:+m[1],tamat:+m[2],y:+m[3],url:m[4]}};
function ulang(v,had){
  const balik=()=>{const h=had();v.currentTime=h.mula;v.play().catch(()=>{})};
  v.ontimeupdate=()=>{const h=had();if(v.currentTime>=h.tamat||v.currentTime<h.mula-0.5)v.currentTime=h.mula};
  v.onended=balik;
  v.onloadedmetadata=balik;
}
function buatVideo(){
  const v=document.createElement("video");
  v.muted=true;v.autoplay=true;v.playsInline=true;
  return v;
}
function editor(fail){
  const lapis=el("div","laguModal"),kotak=el("div","laguBox"),v=buatVideo(),src=URL.createObjectURL(fail);
  lapis.style.zIndex=100015;kotak.style.height="auto";kotak.style.overflowY="auto";
  v.style.cssText="width:100%;height:260px;object-fit:cover;border-radius:16px;flex:none";
  const h={mula:0,tamat:1,y:50};
  const gelangsar=(teks,nilai)=>{const l=el("label",""),s=el("span",""),i=document.createElement("input");i.type="range";i.min=0;i.max=100;i.step=0.1;i.value=nilai;i.style.width="100%";l.append(s,i);s.textContent=teks;return{l,s,i}};
  const a=gelangsar("Mula",0),b=gelangsar("Tamat",100),c=gelangsar("Posisi atas / bawah",50);
  const teks=()=>{a.s.textContent="✂️ Mula: "+h.mula.toFixed(1)+"s";b.s.textContent="✂️ Tamat: "+h.tamat.toFixed(1)+"s"};
  ulang(v,()=>h);
  v.addEventListener("loadedmetadata",()=>{
    const d=isFinite(v.duration)?v.duration:60;
    a.i.max=b.i.max=d;h.tamat=d;b.i.value=d;teks();
  });
  a.i.oninput=()=>{h.mula=Math.max(0,Math.min(+a.i.value,h.tamat-1));a.i.value=h.mula;v.currentTime=h.mula;teks()};
  b.i.oninput=()=>{h.tamat=Math.max(+b.i.value,h.mula+1);b.i.value=h.tamat;v.currentTime=Math.max(h.mula,h.tamat-1);teks()};
  c.i.oninput=()=>{h.y=Math.round(+c.i.value);v.style.objectPosition="50% "+h.y+"%"};
  const simpan=el("button","cta","Simpan wallpaper"),batal=el("button","pick","Batal");
  batal.onclick=()=>lapis.remove();
  simpan.onclick=async()=>{
    simpan.disabled=true;simpan.textContent="Upload…";
    const url=await uploadFile(fail);
    if(url){
      const nilai="vid:"+h.mula.toFixed(1)+","+h.tamat.toFixed(1)+","+h.y+"|"+url;
      const{error}=await db.from("profiles").update({profile_wallpaper_url:nilai}).eq("id",S.user.id);
      if(!error){window.pickedPWall="";lapis.remove();say("Wallpaper bergerak disimpan");return load()}
      say(error.message);
    }
    simpan.disabled=false;simpan.textContent="Simpan wallpaper";
  };
  kotak.append(el("h2","","🎞 Potong wallpaper"),v,a.l,b.l,c.l,simpan,batal);
  lapis.append(kotak);document.body.append(lapis);
  v.src=src;
}
const asal=$("eWall");
if(asal){
  const pilih=document.createElement("input"),btn=el("button","pick","🎞 Wallpaper bergerak (video)");
  pilih.type="file";pilih.accept="video/*";pilih.style.display="none";btn.type="button";
  btn.onclick=()=>pilih.click();
  pilih.onchange=()=>{
    const f=pilih.files[0];pilih.value="";
    if(!f||!S.user)return;
    if(f.size>30*1024*1024)return say("Pilih video bawah 30MB");
    editor(f);
  };
  asal.closest("label").after(btn,pilih);
}
function papar(){
  const p=document.querySelector("#main .prof");
  if(!p||S.view.t!=="profile")return;
  const w=baca((S.profiles[S.view.id]||{}).profile_wallpaper_url);
  let v=p.querySelector("video.wpVid");
  if(!w){if(v)v.remove();return}
  const kunci=w.url+w.mula+w.tamat+w.y;
  if(v&&v.dataset.kunci===kunci){if(v.paused&&v.src)v.play().catch(()=>{});return}
  if(v)v.remove();
  v=buatVideo();v.className="wpVid";v.dataset.kunci=kunci;
  p.style.position="relative";p.style.isolation="isolate";p.style.overflow="hidden";
  v.style.cssText="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% "+w.y+"%;z-index:-1;pointer-events:none";
  ulang(v,()=>w);
  p.prepend(v);
  b2Url(w.url).then(u=>v.src=u).catch(()=>{});
}
setInterval(papar,500);
})();
;(function(){
const s=document.createElement("style");
s.textContent="#ytWrap.mini{width:var(--ytw,200px)!important}#ytWrap.mini .ytMiniBar{padding-left:22px!important;padding-right:22px!important}.ytBucu{position:absolute;width:28px;height:28px;z-index:20;touch-action:none;border:0 solid #fff}#ytWrap:not(.mini) .ytBucu{display:none}";
document.head.appendChild(s);
function pasang(){
  const d=document.getElementById("ytWrap");
  if(!d||d.querySelector(".ytBucu"))return;
  [[0,0],[1,0],[0,1],[1,1]].forEach(([kanan,bawah])=>{
    const h=el("div","ytBucu");
    h.style[kanan?"right":"left"]="0";
    h.style[bawah?"bottom":"top"]="0";
    h.style[kanan?"borderRightWidth":"borderLeftWidth"]="3px";
    h.style[bawah?"borderBottomWidth":"borderTopWidth"]="3px";
    h.style["border"+(bawah?"Bottom":"Top")+(kanan?"Right":"Left")+"Radius"]="14px";
    h.onpointerdown=e=>{
      e.preventDefault();e.stopPropagation();
      const r=d.getBoundingClientRect(),x=e.clientX;
      h.setPointerCapture(e.pointerId);
      h.onpointermove=m=>{
        const w=Math.max(180,Math.min(innerWidth-8,r.width+(kanan?1:-1)*(m.clientX-x)));
        document.documentElement.style.setProperty("--ytw",w+"px");
        let kiri=kanan?r.left:r.right-w;
        let atas=bawah?r.top:r.bottom-d.offsetHeight;
        kiri=Math.max(4,Math.min(kiri,innerWidth-w-4));
        atas=Math.max(4,Math.min(atas,innerHeight-d.offsetHeight-4));
        [["left",kiri+"px"],["top",atas+"px"],["transform","none"]].forEach(([k,v])=>d.style.setProperty(k,v,"important"));
      };
      h.onpointerup=h.onpointercancel=()=>h.onpointermove=null;
    };
    d.append(h);
  });
}
setInterval(pasang,500);
})();
;(function(){
const asal=ytKeKecil;
ytKeKecil=function(){
  const d=$("ytWrap");
  if(d&&d.classList.contains("mini"))return;
  asal();
};
window.addEventListener("pointerdown",e=>{
  const t=e.target,d=$("ytWrap");
  if(!d||!d.classList.contains("mini")||!t.classList.contains("ytSeretVideo"))return;
  e.preventDefault();e.stopPropagation();
  const r=d.getBoundingClientRect(),x=e.clientX,y=e.clientY;
  let gerak=false;
  t.setPointerCapture(e.pointerId);
  t.onpointermove=m=>{
    const dx=m.clientX-x,dy=m.clientY-y;
    if(Math.abs(dx)+Math.abs(dy)>6)gerak=true;
    if(!gerak)return;
    const kiri=Math.max(0,Math.min(innerWidth-d.offsetWidth,r.left+dx));
    const atas=Math.max(0,Math.min(innerHeight-d.offsetHeight,r.top+dy));
    [["left",kiri+"px"],["top",atas+"px"],["transform","none"],["bottom","auto"]].forEach(([k,v])=>d.style.setProperty(k,v,"important"));
  };
  t.onpointerup=()=>{t.onpointermove=null;if(!gerak)d.querySelector(".ytMiniBar button")?.click()};
  t.onpointercancel=()=>t.onpointermove=null;
},true);
})();
;(function(){
const s=document.createElement("style");
s.textContent="#ytWrap.mini .ytSeretVideo{clip-path:polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,28% 20%,28% 80%,72% 80%,72% 20%,28% 20%)}";
document.head.appendChild(s);
})();