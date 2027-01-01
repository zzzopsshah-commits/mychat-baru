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
e),dm:()=>window.papanDm(e,t.id),profile:()=>profile(e,t.id)}[t.t]||(()=>home(e)))()}var home;
/* ===== TEMA DEPAN BAHARU: ganti function home lama ===== */
;(function(){
let gulungPos=0,semua=false,lives=[],masaLive=0;
const P="body.rumah :is(#rm,#_a#_b#_c#_d#_e#_f#_g#_h#_i#_j)";
const s=document.createElement("style");
s.textContent=`
body.rumah header .logo,body.rumah #menuArrow{display:none!important}
${P}{color:#fff;text-shadow:0 1px 4px #000;padding-bottom:90px}
${P} .br{display:flex;align-items:center;gap:10px;margin:10px 0}
${P} .br>.isi{flex:1;min-width:0}
${P} button{background:transparent!important;border:0!important;color:#fff!important;padding:4px;margin:0;font-weight:700}
${P}.sorok>*:not(:first-child){display:none!important}
${P} .logo2{width:74px;height:64px;object-fit:contain}
${P} .menu{font-size:17px;line-height:1.3}
${P} .av{width:46px;height:46px;border-radius:50%;object-fit:cover}
${P} .lencana{font-size:11px;background:#fe2c55;border-radius:9px;padding:0 5px;vertical-align:top}
${P} .kaca{background:rgba(255,255,255,.14)!important;border:1px solid rgba(255,255,255,.4)!important;border-radius:999px}
${P} input{width:100%;padding:12px 16px;color:#fff}
${P} .cerita{display:flex;gap:12px;overflow-x:auto}
${P} .cerita button{flex:0 0 76px;font-size:12px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
${P} .cerita .av{width:58px;height:58px;border:3px solid #e021c8!important;display:block;margin:0 auto 4px}
${P} h3{margin:0;font-size:17px;flex:1}
${P} .live{display:grid;grid-template-columns:2fr 1fr;grid-template-rows:90px 90px;gap:8px}
${P} .live button{display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;text-align:left;padding:8px;border-radius:14px!important;background:rgba(0,0,0,.35) center/cover!important;font-size:12px;overflow:hidden}
${P} .live button:first-child{grid-row:span 2;font-size:16px}
${P} .live button.solat{justify-content:center;align-items:stretch;padding:4px 8px;line-height:15px;font-size:11px}
${P} .solat div{display:flex;justify-content:space-between;gap:4px}
${P} .solat div.kini span{color:#facc15!important;-webkit-text-fill-color:#facc15!important;font-weight:800}
${P} .awam{display:grid;grid-auto-flow:column;grid-auto-columns:47%;gap:8px;overflow-x:auto}
${P} .live button.kalendar{justify-content:flex-start;align-items:stretch;padding:3px 4px;font-size:10px;line-height:11px;text-align:center}
${P} .live{grid-template-rows:112px 90px}
${P} .kalendar .hari{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:1px;font-size:8px;line-height:12px;margin-top:1px}
${P} .kalendar .hari b{font-size:6.5px}
${P} .kalendar .hari span{background:rgba(255,255,255,.12);border-radius:3px}
${P} .kalendar .hari span.luar{opacity:.35}
${P} .kalendar .hari span.cuti{color:#ff8080!important;-webkit-text-fill-color:#ff8080!important}
${P} .kalendar .hari span.ada{box-shadow:inset 0 -2px #2ee6c8}
${P} .kalendar .hari span.kini{background:#fe2c55;outline:1px solid #facc15;font-weight:800}
${P} .kad{position:relative;border-radius:14px;overflow:hidden;background:rgba(0,0,0,.45);padding:8px;min-height:150px;display:flex;flex-direction:column;justify-content:space-between}
${P} .kad>.latar{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.7}
${P} .kad>*:not(.latar){position:relative}
${P} .kad .av{width:30px;height:30px}
${P} .kad .br{margin:0;gap:6px;font-size:12px}
${P} .kad .acts{display:flex;justify-content:space-between;gap:0;margin:0}
${P} .kad .acts button{font-size:11px}
${P} .sembangBilik{max-height:45vh;overflow-y:auto;border-radius:16px;padding:0 8px}
${P} .sembangBilik .gelembung[data-warna]{background:var(--warna)!important;color:var(--warna-tulis)!important;-webkit-text-fill-color:var(--warna-tulis)!important}
${P} .gelembung{display:inline-block;background:rgba(255,255,255,.85);color:#111!important;-webkit-text-fill-color:#111!important;text-shadow:none!important;border-radius:12px;padding:5px 10px;font-size:13px}
${P} .alat{justify-content:space-between}
${P} .alat button{font-size:25px}
`;
document.head.appendChild(s);

const b=(teks,klik,kelas)=>{const x=el("button",kelas||"",teks);x.type="button";x.onclick=e=>{e.stopPropagation();klik()};return x};
const baris=(...x)=>{const d=el("div","br");d.append(...x);return d};
const perlu=f=>()=>S.user?f():needLogin();
/* tunggu butang muncul, kemudian tekan */
const tekan=cari=>{let n=0;const t=setInterval(()=>{const x=cari();if(x){x.click();clearInterval(t)}else if(++n>20)clearInterval(t)},150)};
const bilik=id=>perlu(()=>{go({t:"bilik"});if(id)tekan(()=>$(id))});
const keBilik=cari=>perlu(()=>{go({t:"bilik"});tekan(()=>{const x=cari();if(x&&x.tagName==="TEXTAREA"){x.focus();x.scrollIntoView({block:"center"})}return x})});
const ikonBilik=label=>keBilik(()=>document.querySelector('#main .row>button[aria-label="'+label+'"]'));
const tulis=label=>perlu(()=>{$("plus").click();if(label)tekan(()=>$("postBox").querySelector('button[aria-label="'+label+'"]'))});

let ramai=null,chRamai=null,solat=null,masaSolat=0;
const semulaLive=()=>{const k=document.querySelector("#rm .live");if(k)lukisLive(k)};
/* lepaskan saluran pemerhati dahulu supaya Video Live boleh guna saluran yang sama */
const pratonton=document.createElement("video");
pratonton.muted=true;pratonton.autoplay=true;pratonton.playsInline=true;
pratonton.style.cssText="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none";
let peerRamai=null,rawak=null;
const pratontonR=pratonton.cloneNode();pratontonR.muted=true;
let audioSenyap=null;
/* butang buka / senyap suara; hanya satu kotak berbunyi pada satu masa */
function butangSuara(v){
  const s=el("span","",v.muted?"🔇":"🔊");
  s.setAttribute("role","button");s.setAttribute("aria-label",v.muted?"Buka suara":"Senyapkan");
  s.style.cssText="position:absolute;right:4px;bottom:4px;z-index:2;font-size:20px;padding:6px";
  s.onclick=e=>{
    e.stopPropagation();e.preventDefault();
    const buka=v.muted;
    pratonton.muted=pratontonR.muted=true;v.muted=!buka;
    if(buka)hentiLaguSaja();
    v.play().catch(()=>{});semulaLive();
  };
  return s;
}
function lepasRawak(){const r=rawak;rawak=null;pratontonR.muted=true;pratontonR.srcObject=null;pratontonR.remove();if(r)r.peer.destroy()}
/* tengok orang pertama yang live: hos jawab panggilan {watch:true} tanpa ambil slot tetamu */
function pantauRawak(){
  if(rawak&&!lives.some(l=>l.id===rawak.live.id)){lepasRawak();semulaLive()}
  if(rawak||!lives.length)return;
  const r=rawak={live:lives[0],peer:new Peer(PEER_OPT)};
  r.peer.on("error",()=>{});
  r.peer.on("open",()=>{
    if(r!==rawak)return;
    const kanvas=document.createElement("canvas");kanvas.width=kanvas.height=2;kanvas.getContext("2d").fillRect(0,0,2,2);
    const strimKosong=kanvas.captureStream(1);
    try{
      audioSenyap=audioSenyap||new AudioContext();
      strimKosong.addTrack(audioSenyap.createMediaStreamDestination().stream.getAudioTracks()[0]);
    }catch(e){}
    const panggil=r.peer.call(r.live.room,strimKosong,{metadata:{watch:true}});
    if(!panggil)return;
    panggil.on("stream",strim=>{if(r===rawak){pratontonR.srcObject=strim;semulaLive()}});
    panggil.on("close",()=>{if(r===rawak){lepasRawak();semulaLive()}});
  });
}
function kosongkanPratonton(){pratonton.muted=true;pratonton.srcObject=null;delete pratonton.dataset.peer;pratonton.remove()}
async function lepasRamai(){
  const c=chRamai,p=peerRamai;chRamai=peerRamai=null;ramai=null;kosongkanPratonton();
  if(p)p.destroy();if(c)await db.removeChannel(c);
}
const masukRamai=id=>perlu(async()=>{await lepasRamai();go({t:"bilik"});tekan(()=>$(id))});
const bukaSolat=()=>{
  go({t:"search"});
  const cari=()=>[...document.querySelectorAll("#main button")].find(x=>x.textContent.includes("Waktu Solat"));
  if(!cari())document.querySelector("#main .back")?.click();
  tekan(cari);
};
function lukisLive(kotak){
  const kosong=(nama,klik)=>{const x=b("",klik);x.setAttribute("aria-label",nama);return x};
  kotak.replaceChildren(
    (()=>{const x=kosong("Video Live",masukRamai("btnMeet"));x.style.position="relative";
      if(pratonton.srcObject){x.append(pratonton,butangSuara(pratonton));setTimeout(()=>pratonton.play().catch(()=>{}),0)}return x})(),
    kadKalendar(),
    kadSolat());
}
function kadKalendar(){
  const x=b("",()=>{
    go({t:"search"});
    if(!$("btnKalendar"))document.querySelector("#main .back")?.click();
    tekan(()=>$("btnKalendar"));
  },"kalendar");
  const d=new Date(),y=d.getFullYear(),m=d.getMonth();
  const cuti=["1-1","5-1","8-31","9-16","12-25"];
  let nota={};try{nota=JSON.parse(localStorage.getItem("mychat_kalendar_"+(S.user?S.user.id:"tetamu"))||"{}")}catch(err){}
  const grid=el("div","hari");
  ["Aha","Isn","Sel","Rab","Kha","Jum","Sab"].forEach(h=>grid.append(el("b","",h)));
  const mula=new Date(y,m,1).getDay();
  for(let i=0;i<42;i++){
    const h=new Date(y,m,1-mula+i),c=el("span","",String(h.getDate()));
    if(h.getMonth()!==m)c.classList.add("luar");
    if(cuti.includes((h.getMonth()+1)+"-"+h.getDate()))c.classList.add("cuti");
    if((nota[h.getFullYear()+"-"+(h.getMonth()+1)+"-"+h.getDate()]||[]).length)c.classList.add("ada");
    if(h.toDateString()===d.toDateString())c.classList.add("kini");
    grid.append(c);
  }
  x.append(el("b","",["Januari","Februari","Mac","April","Mei","Jun","Julai","Ogos","September","Oktober","November","Disember"][m]+" "+y),grid);
  return x;
}
function kadSolat(){
  const x=b("",bukaSolat,"solat");
  if(!Array.isArray(solat)){x.append(el("b","","🕌 Waktu Solat"),el("span","",solat||"Memuatkan…"));return x}
  const seterusnya=solat.find(w=>w[1]*1000>Date.now());
  solat.forEach(w=>{
    const r=el("div",w===seterusnya?"kini":"");
    r.append(el("span","",w[0]),el("span","",new Date(w[1]*1000).toLocaleTimeString("ms-MY",{timeZone:"Asia/Kuala_Lumpur",hour:"numeric",minute:"2-digit",hour12:true})));
    x.append(r);
  });
  return x;
}
async function ambilLive(){
  ambilSolat();
  if(Date.now()-masaLive<15000)return;
  masaLive=Date.now();
  const{data}=await db.from("lives").select("*").eq("is_live",true).gt("created_at",new Date(Date.now()-9e4).toISOString());
  lives=(data||[]).filter(l=>!S.user||l.user_id!==S.user.id);
  semulaLive();
}
async function ambilSolat(){
  if(Date.now()-masaSolat<60000)return;
  masaSolat=Date.now();
  try{
    let zon="WLY01";try{zon=localStorage.getItem("mychat_zon")||zon}catch(e){}
    const[y,m,d]=new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Kuala_Lumpur"}).split("-").map(Number);
    const j=await(await fetch("https://api.waktusolat.app/v2/solat/"+zon+"?year="+y+"&month="+m)).json();
    const h=j.prayers.find(x=>x.day===d);
    solat=h?[["Subuh",h.fajr],["Zohor",h.dhuhr],["Asar",h.asr],["Maghrib",h.maghrib],["Isyak",h.isha]]:"Tekan untuk lihat";
  }catch(e){solat="Tekan untuk lihat";masaSolat=Date.now()-45000}
  semulaLive();
}
/* kira orang dalam Video Live, hanya bila di halaman depan */
setInterval(()=>{
  const perluPerhati=S.user&&S.view.t==="home"&&!document.getElementById("meetYT")&&!document.getElementById("tontonYT")&&!$("callScreen")?.classList.contains("show");
  if(!perluPerhati){if(chRamai||peerRamai)lepasRamai();if(rawak)lepasRawak();return}
  ambilLive();
  if(peerRamai)return;
  /* masuk sebagai penonton supaya orang yang live hantar videonya */
  const p=peerRamai=new Peer(PEER_OPT);
  p.on("call",panggil=>{
    if(p!==peerRamai)return panggil.close();
    panggil.answer();
    panggil.on("stream",strim=>{
      if(p!==peerRamai||pratonton.dataset.peer)return;
      pratonton.dataset.peer=panggil.peer;pratonton.srcObject=strim;semulaLive();
    });
  });
  p.on("error",()=>{});
  p.on("open",id=>{
    if(p!==peerRamai||chRamai)return;
    const c=chRamai=db.channel("bilik-video",{config:{presence:{key:id}}});
    c.on("presence",{event:"sync"},()=>{
      if(c!==chRamai)return;
      const keadaan=c.presenceState();
      ramai=Object.values(keadaan).map(x=>x[x.length-1]).filter(x=>!x.tonton&&!x.tunggu).length;
      if(pratonton.dataset.peer&&!keadaan[pratonton.dataset.peer])kosongkanPratonton();
      semulaLive();
    }).subscribe(st=>{if(c===chRamai&&st==="SUBSCRIBED")c.track({uid:S.user.id,tonton:true})});
  });
},1000);

let pesan=[],masaBilik=0;
const kotakChat=el("div","sembangBilik");let tulisBilik=null,tanda="",milik="";
function lukisBilik(){
  const baru=pesan.map(m=>m.id).join()+"|"+(S.user?S.user.id:"");
  if(baru===tanda&&kotakChat.childNodes.length)return;
  tanda=baru;
  if(!pesan.length)return kotakChat.replaceChildren(el("div","",""));
  kotakChat.replaceChildren(...pesan.map(m=>{
    const p=prof(m.user_id),d=el("div","isi",p.name||p.username),g=el("span","gelembung");
    let teks=warnaPesan(m.content,g),lagu=teks.match(/\[\[LAGU:([^|]+)\|([^\]]+)\]\]/);
    if(lagu)teks=teks.replace(lagu[0],"");
    d.append(el("br"));
    if(teks.trim()){g.textContent=teks.trim();d.append(g)}
    if(m.media_url){
      const jenis=m.media_type==="video"?"video":m.media_type==="audio"?"audio":"img",w=document.createElement(jenis);
      if(jenis!=="img"){w.controls=true;w.preload="metadata";w.playsInline=true}
      w.style.cssText="display:block;width:220px;max-width:100%;border-radius:12px;margin-top:4px";
      b2Url(m.media_url).then(u=>w.src=u).catch(()=>{});d.append(w);
    }
    if(lagu){const nama=decodeURIComponent(lagu[1]),url=decodeURIComponent(lagu[2]),x=el("button","laguBar","🎵 "+nama);x.onclick=()=>mainLagu(url,x);d.append(x)}
    if(S.user&&m.user_id===S.user.id){d.append(el("br"),butangPadam(async()=>{
      if(!await padamChat("bilik",m.id))return;
      pesan=pesan.filter(v=>v.id!==m.id);tanda="";lukisBilik();
    }))}
    const gambar=avatar(p),nama=el("b","",d.firstChild.textContent);
    d.firstChild.replaceWith(nama);
    gambar.style.cursor=nama.style.cursor="pointer";
    gambar.onclick=nama.onclick=ev=>{ev.stopPropagation();go({t:"profile",id:m.user_id})};
    const x=el("div","br");x.style.alignItems="flex-start";x.append(gambar,d,el("small","",ago(m.created_at)));
    return x;
  }));
  setTimeout(()=>kotakChat.scrollTop=kotakChat.scrollHeight,50);
}
const kunciWp=()=>"mychat_wp_"+(S.user?S.user.id:"")+"_bilik";
function wallpaperDepan(){
  if(!S.user||!window.bacaWpChat)return;
  const u=window.bacaWpChat(kunciWp());
  if(kotakChat.dataset.wp===u)return;
  kotakChat.dataset.wp=u;
  if(u)kotakChat.style.setProperty("background",'linear-gradient(rgba(10,10,30,.25),rgba(10,10,30,.25)),url("'+u+'") center/cover',"important");
  else kotakChat.style.removeProperty("background");
  kotakChat.style.minHeight=u?"35vh":"";
}
setInterval(wallpaperDepan,400);
const segarBilik=()=>{masaBilik=0;ambilBilik()};
function kotakTulis(){
  const id=S.user?S.user.id:"";
  if(!tulisBilik||milik!==id){
    milik=id;
    tulisBilik=composer("Mesej kepada semua…",null,null,async(...x)=>{const ok=await window.hantarBilik(...x);if(ok)segarBilik();return ok});
    tulisBilik.querySelector(".row .cta").textContent="Hantar";
  }
  return tulisBilik;
}
async function ambilBilik(){
  if(!S.user){pesan=[];return}
  if(Date.now()-masaBilik<4000)return;
  masaBilik=Date.now();
  const{data}=await db.from("bilik").select("*").order("created_at",{ascending:false}).limit(20);
  if(!data)return;
  pesan=data.filter(m=>!String(m.content||"").includes("[[LIVE]]")).slice(0,20).reverse();
  lukisBilik();
}
setInterval(()=>{if(S.view.t==="home")ambilBilik()},5000);

const bunyiPos=new Audio();bunyiPos.loop=true;
const mediaPos=new Map();
let aktifPos=null,suaraPos=true;
const bersih=s=>s.replace(/\[\[[A-Z]+:[^\]]+\]\]/g,"").trim();
function hentiPos(){
  const k=aktifPos;aktifPos=null;bunyiPos.pause();
  k?.querySelector("video.latar")?.pause();
}
function mainPos(){
  const k=aktifPos;if(!k)return;
  const v=k.querySelector("video.latar");
  /* bunyi hanya selepas skrin disentuh, dan bila tiada bunyi lain */
  const boleh=suaraPos&&laguSentuh&&!(laguAudio&&!laguAudio.paused)&&pratonton.muted&&pratontonR.muted;
  const audio=k.dataset.audio;
  if(audio){
    b2Url(audio).then(u=>{
      if(aktifPos!==k)return;
      if(bunyiPos.dataset.asal!==audio){bunyiPos.dataset.asal=audio;bunyiPos.src=u}
      if(boleh)bunyiPos.play().catch(()=>{});else bunyiPos.pause();
    }).catch(()=>{});
  }else bunyiPos.pause();
  if(v){v.muted=!boleh||!!audio;v.play().catch(()=>{v.muted=true;v.play().catch(()=>{})})}
}
let manualPos=null;
/* pilih kotak ikut kedudukan swipe: mula = pertama, hujung = terakhir */
function pilihPos(){
  const awam=document.querySelector("#rm .awam");
  const r=awam?.getBoundingClientRect();
  if(!r||!r.width||S.view.t!=="home"||document.hidden||r.bottom<60||r.top>innerHeight-90||
    document.querySelector(".modal.show,.laguModal,#meetYT,#tontonYT,#callScreen.show,#tvFinal[style*='display: flex']"))return hentiPos();
  const had=awam.scrollWidth-awam.clientWidth,bahagian=had>0?Math.min(1,Math.max(0,awam.scrollLeft/had)):0;
  const titik=r.left+bahagian*r.width,jarak=k=>{const q=k.getBoundingClientRect();return Math.abs(q.left+q.width/2-titik)};
  const k=manualPos?.isConnected?manualPos:[...awam.querySelectorAll(".kad")].sort((p,q)=>jarak(p)-jarak(q))[0];
  if(k!==aktifPos){hentiPos();if(k){aktifPos=k;mainPos()}}
}
setInterval(pilihPos,300);
document.addEventListener("scroll",ev=>{
  if(ev.target.classList?.contains("awam"))manualPos=null;
  pilihPos();
},true);
/* kalau telefon sekat bunyi, sentuhan seterusnya hidupkan semula */
document.addEventListener("touchend",()=>{
  laguSentuh=true;
  const v=aktifPos?.querySelector("video.latar");
  if(aktifPos&&suaraPos&&(aktifPos.dataset.audio?bunyiPos.paused:v&&(v.muted||v.paused)))mainPos();
},true);
document.addEventListener("visibilitychange",()=>{if(document.hidden)hentiPos()});

function kadPos(p){
  const u=prof(p.user_id),k=el("div","kad");
  const lagu=p.content.match(/\[\[LAGU:([^|]+)\|([^\]]+)\]\]/);
  if(p.media_url&&p.media_type!=="audio"){
    let m=mediaPos.get(p.id);
    if(!m){
      m=document.createElement(p.media_type==="video"?"video":"img");
      m.className="latar";m.muted=true;m.playsInline=true;m.loop=true;m.preload="metadata";
      b2Url(p.media_url).then(x=>{m.src=p.media_type==="video"?x+"#t=0.1":x;if(aktifPos?.contains(m))mainPos()}).catch(()=>{});
      mediaPos.set(p.id,m);
    }
    k.append(m);
  }
  const audio=lagu?decodeURIComponent(lagu[2]):p.media_type==="audio"?p.media_url:"";
  if(audio)k.dataset.audio=audio;
  const nama=el("div","isi",u.name||u.username);nama.append(el("div","",ago(p.created_at)));
  const atas=baris(avatar(u),nama);
  if(audio||p.media_type==="video"){
    const s=b(suaraPos?"🔊":"🔇",()=>{
      suaraPos=!suaraPos;laguSentuh=true;
      if(suaraPos){hentiLaguSaja();pratonton.muted=pratontonR.muted=true}
      document.querySelectorAll("#rm .bunyi").forEach(x=>x.textContent=suaraPos?"🔊":"🔇");
      manualPos=k;hentiPos();aktifPos=k;mainPos();
    },"bunyi");
    s.setAttribute("aria-label","Buka atau senyapkan suara");atas.append(s);
  }
  const acts=card(p).querySelector(".acts");
  [...acts.children].forEach(x=>{if(x.textContent==="Padam")x.remove();else if(x.textContent.includes("Simpan"))x.textContent="🔖"});
  const teks=[bersih(p.content).slice(0,60),!lagu&&p.media_type==="audio"?"🎤 Suara":""].filter(Boolean).join(" · ");
  k.append(atas,el("div","teks",teks),acts);
  k.onclick=()=>go({t:"thread",id:p.id});
  return k;
}

home=function(e){
  document.body.classList.add("rumah");
  const r=el("div");r.id="rm";e.append(r);
  const saya=mine()||{username:"M"};

  const logo=el("img","logo2");logo.src=document.querySelector("header .logo img")?.src||"";
  const sorok=b("☰",()=>{S.feedShow=S.feedShow===false;r.classList.toggle("sorok",S.feedShow===false)},"menu");
  sorok.setAttribute("aria-label","Sorok atau tunjuk halaman depan");
  const menu=b("Menu",()=>$("menuArrow")?.click(),"menu");
  r.classList.toggle("sorok",S.feedShow===false);
  const atas=baris(logo,menu,sorok);
  atas.style.cssText="display:grid;grid-template-columns:74px 1fr 74px;align-items:center";
  menu.style.justifySelf="center";sorok.style.justifySelf="end";
  r.append(atas);

  const cari=el("input","kaca"),hasil=el("div");cari.placeholder="Cari kawan…";
  const tunjuk=()=>{
    const q=cari.value.toLowerCase();
    hasil.replaceChildren(...Object.values(S.profiles).filter(p=>(p.username+" "+(p.name||"")).toLowerCase().includes(q)).slice(0,8).map(userRow));
  };
  cari.oninput=()=>cari.value?tunjuk():hasil.replaceChildren();
  const isi=el("div","isi");isi.append(cari);
  r.append(baris(isi,b("⚙",()=>hasil.children.length?hasil.replaceChildren():tunjuk(),"kaca")),hasil);

  const cerita=el("div","cerita");
  const orang=(p,teks,klik)=>{const x=b("",klik);x.append(avatar(p),document.createTextNode(teks));cerita.append(x)};
  orang(saya,"Cerita Anda",tulis());
  Object.values(S.profiles).filter(p=>isFollowing(p.id)).forEach(p=>orang(p,p.name||p.username,()=>go({t:"profile",id:p.id})));
  r.append(cerita);

  const live=el("div","live");
  r.append(baris(el("h3"),b("Lihat Semua ›",perlu(()=>{$("liveBtn")?.click()}))),live);
  lukisLive(live);ambilLive();

  const pos=S.posts.filter(p=>!p.parent_id);
  r.append(baris(el("h3"),b(semua?"Tutup ‹":"Lihat Semua ›",()=>{semua=!semua;render()})));
  const awam=el("div",semua?"":"awam");
  if(semua)awam.append(...pos.map(p=>card(p)));
  else{
    awam.append(...pos.map(kadPos));
    awam.onscroll=()=>{gulungPos=awam.scrollLeft};
    setTimeout(()=>awam.scrollLeft=gulungPos,0);
  }
  r.append(pos.length?awam:el("div","","Belum ada siaran"));

  r.append(baris(el("h3","","Chat"),b("🖼️ Wallpaper chat",perlu(()=>window.pilihWpChat(kunciWp())))));
  r.append(kotakChat,kotakTulis());lukisBilik();ambilBilik();

  
};
setInterval(()=>document.body.classList.toggle("rumah",S.view.t==="home"),300);
})();
function thread(e,t){const a=el("button","back","← Kembali");a.onclick=back;e.append(
a);const n=S.posts.find(i=>i.id===t);if(!n)return e.append(empty("Siaran dipadam"));e.append(card(n,true),composer("Tulis balasan…",n.id));S.posts.filter(i=>i.parent_id===n.id).reverse().forEach(i=>e.append(card(i,false)))}function search(e){const t=el("div","box"),a=document.createElement("input");a.placeholder="Cari nama pengguna";a.value=S.q;t.append(a);e.append(t);const n=el("div");e.append(n);const i=()=>{n.replaceChildren();const q=S.q.toLowerCase(),saya=S.user&&S.user.id;const cocok=p=>!q||p.username.toLowerCase().includes(q)||(p.name||"").toLowerCase().includes(q);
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
n)})}function profile(e,t){const a=S.profiles[t];if(!a)return e.append(empty("Profil tidak dijumpai"));const n=extra(a),i=el("div","prof");if(a.profile_wallpaper_url){i.style.backgroundSize="cover";i.style.backgroundPosition="center";b2Url(a.profile_wallpaper_url).then(o=>i.style.backgroundImage='linear-gradient(rgba(10,10,30,.35),rgba(10,10,30,.35)),url("'+o+'")').catch(()=>{})}const s=el(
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
refreshUser();(function(){const e=["Live","YouTube","Radio","Wallpaper","Log keluar","Log masuk"];function t(){document.querySelectorAll("button,a,div").forEach(d=>{const h=(d.textContent||"").trim().replace(/\s+/g," ");if(d.id!=="btnMeet"&&d.id!=="btnBalik"&&e.some(m=>h===m||h.endsWith(" "+m))&&d.children.length<=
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
()=>{if(t.state==="recording")t.stop()},6e4)};window.hantarKomenSuara=function(p){if(!S.user){needLogin();return}const g=S.view.id,v=["bilik","home"].includes(S.view.t),c=S.view.t==="dm";startVoiceComment(p,async(d,h,m)=>{const u=new File([d],"suara_"+Date.now()+".webm",{type:"audio/webm"});const o=await uploadFile(u);if(!o)return;if(v)return window.simpanBilik(m||" ",o,"audio");if(c)return window.simpanDm(g,m||" ",
o,"audio");const{error:f}=await db.from("posts").insert({user_id:S.user.id,content:m||" ",parent_id:g,media_url:o,media_type:"audio"});if(f){alert("Suara dah upload, tapi simpan balasan gagal: "+f.message);return}say("Balasan suara dihantar");load()})};function r(){if(document.getElementById("btnVoiceRec"))return;const p=document.querySelector('input[placeholder*="balasan" i],textarea[placeholder*\
="balasan" i],textarea[placeholder*="kepada semua" i],textarea[placeholder*="Tulis mesej" i],input[placeholder*="komen" i],input[placeholder*="comment" i],textarea[placeholder*="komen" i],#commentInput,#komenInput,#inputKomen');if(!p)return;const g=document.createElement("button");g.id="btnVoiceRec";g.type="button";g.textContent="🎤";g.onclick=()=>hantarKomenSuara(g);const v=p.parentNode.querySelector(
".row .cta");if(v&&v.parentNode){v.parentNode.insertBefore(g,v)}else{p.parentNode.insertBefore(g,p.nextSibling)}}setInterval(r,1e3);r()})();;(function(){let e=false;window.rakamVideo=t;async function t(){if(!S.user)return needLogin();if(e)return;e=true;const n=S.view.id,i=["bilik","home"].includes(S.view.t),s=S.view.t==="dm";let r;try{r=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},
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
f,u,o)};window.bilik=function(c){if(!S.user)return c.append(empty("Log masuk dahulu"));if(n!==S.user.id){n=S.user.id;a=null;i.clear();t=[]}const d=el("div","chatbox");d.id="bilikBox";d.style.cssText="max-height:55vh;overflow-y:auto";if(!a){a=composer("Mesej kepada semua…",null,null,window.hantarBilik);a.querySelector(".row .cta").textContent="Hantar"}c.append(el("div","box","🎥 Video Live"),d,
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
const c=el("div");c.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:10px";[["🛒","Jual Beli",i],["🕌","Waktu Solat",s]].forEach(([d,h,m])=>{const u=el("button","box",d+" "+h);u.style.cssText="padding:24px 8px;font-size:16px;border:0;color:inherit";u.onclick=()=>{const o=el("button","back","← Kembali"),f=el("div");o.onclick=n;t.replaceChildren(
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
forEach(g=>{if(g.dataset.id&&!p.has(g.dataset.id))g.remove()});n(i).forEach(g=>{const v=a(g);if(v.parentNode!==s){s.append(v);r=true}});if(r)s.scrollTop=s.scrollHeight;return true};window.hantarDm=async function(i,s,r,p){let g="",v="";if(r){g=await uploadFile(r);if(!g)return false;v=r.type.startsWith("video")?"video":"image"}let c=i.trim()||" ";if(p)c+="\n[[LAGU:"+encodeURIComponent(p.name)+"|"+encodeURIComponent(p.url)+"]]";return window.simpanDm(s,c,g,v)};window.papanDm=function(i,s){const r=el("button","back","← "+prof(s).username);r.onclick=back;const p=el(
"div","chatbox");p.id="dmBox";p.dataset.id=s;p.dataset.saya=S.user.id;p.style.cssText="max-height:52vh;overflow-y:auto";const g=S.user.id+"|"+s;if(!e.has(g)){const v=composer("Tulis mesej…",s,null,window.hantarDm);v.querySelector(".row .cta").textContent="Hantar";e.set(g,v)}i.append(r,p,e.get(g));p.append(...n(s).map(a));p.scrollTop=p.scrollHeight}})();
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
v.append(el("h2","","🖼 Wallpaper chat"),c,el("div","","Atau pilih gambar sendiri:"),h,m,u);g.append(v);document.body.append(g)}window.pilihWpChat=s;window.bacaWpChat=a;function r(){if(!S.user)return;const p=document.querySelector("#main #bilikBox, #main #dmBox");if(!p)return;const g=e(p.id==="bilikBox"?"bilik":p.dataset.id),v=a(g);if(p.dataset.wp!==v)i(p,v);p.style.minHeight="45vh";p.style.borderRadius="18px";p.style.padding="10px";if(!document.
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
textContent="🔴 LIVE "+String(Math.floor(x/60)).padStart(2,"0")+":"+String(x%60).padStart(2,"0")+"  👤 "+T+"  👁 "+t.penonton+"  ❤️ "+t.suka}const l=document.getElementById("bilikBox");if(!l||document.getElementById("btnMeet"))return;const k=el("button","pick","Video Live");k.id="btnMeet";k.style.cssText="margin:6px;color:#fff";k.onclick=q;l.before(k)},300)})();;{const e=document.createElement(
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
subscribe()}function umum(){if(chNotif)chNotif.send({type:"broadcast",event:"mula",payload:{uid:S.user.id}})};let tabKini="live";function pilihTab(e){tabKini=e;susunTab()}function susunTab(){const e=document.querySelector("#main #bilikBox");if(!e)return;let t=document.getElementById("tabBilik");if(!t){t=el("div");t.id="tabBilik";t.style.cssText="display:flex;gap:8px;margin:8px 0";[["chat","💬 Chat"],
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
"btnTonton"))return;const i=el("button","pick","Tonton");i.id="btnTonton";i.style.cssText="margin:6px;color:#fff";i.onclick=a;n.after(i)},300)};document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest("#meet .senarai img, .bub img, .post img.media, .sembangBilik .isi img");if(!t||!t.src)return;e.preventDefault();e.stopPropagation();const a=el("div"),n=document.createElement("img");a.style.cssText=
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
/* ===== BUANG GARIS KACA SEMUA ===== */
;(function(){
const s=document.createElement("style");
s.textContent=`
*:not(.ytBucu):not(.av):not(.profTabs button):not(#_a#_b#_c),
*:not(#_a#_b#_c)::before,*:not(#_a#_b#_c)::after{
  border-color:transparent!important;
  box-shadow:none!important;
}
#authM .lgHeart i:not(#_a#_b),#authM .lgOr i:not(#_a#_b){background:none!important}
`;
document.head.appendChild(s);
})();

/* ===== KOSONG SEMUA: tiada kotak, macam bar bawah ===== */
;(function(){
const x=":not(#_a#_b#_c)";
const butang=["button:not(.liveBox)",".cta",".ghost",".pick",".pill","input","textarea","select",".box",".sheet",".loginCard",".liveSheet",".lgField",".sendbar",".user",".act",".empty",".bub",".laguBox",".laguRow",".laguBar",".laguPilih",".ytDesk",".ytCard",".callMsg","#kongsiM>div","#kongsiM a"];
const s=document.createElement("style");
s.textContent=
butang.map(q=>q+x).join(",")+"{background-color:transparent!important;background-image:none!important;border-color:transparent!important;box-shadow:none!important;text-shadow:0 1px 6px rgba(0,0,0,.85)!important}"+
".prof"+x+"{background-color:transparent!important;border-color:transparent!important;box-shadow:none!important}";
document.head.appendChild(s);
})();

/* ===== LOGO BUTANG PROFIL: Ikut, Chat, Call, Live ===== */
;(function(){
const IKON={"ikut": "data:image/webp;base64,UklGRoAIAABXRUJQVlA4IHQIAAAQLQCdASqAAIAAPjEWiUMiISEXiZy0IAMEsQBk/Bpm++g/JT2wrS/dPvp+MXXrHs9OPjT9P/ZfyG+ffos8wf9Pf9f/Sfxm7lnmP/aT9t/d18AD4Bv5X/r+tl9Dry2v3D+GP9mf2A9pbVLfQHZx/ieXHSOfcL8zw27Wu8VZI4ltKVMj/YDzs/R/7H+zF/0OwB6In60kPa+D6xxbxZs5axUr8pC27oCVL8ECl9a/PMEInsilYeCVk9Rzg21ZvbbMpYwVSjV8DE2cov8tJ5DV8a1SJV7AcrAIrLGIuKVuxFwHcD+SGxW+RyAXMrOlZG+keR4BE1jcjubr3AYeHm2EsPL4VZd+8Xj+rvH9KFBXeRS2PhwX0Bl+CqvAtqkdj6c+n4Eoodg/GMoOFpN6yiplHcxAElCGXcbuUsQMMwtbi9Pti/e0tRJqno/uIvuje0Sw270ce4nudUiRxEiUJMnPTpR+mQTzT4Ii+W8HXBsgcMRYRQAA/v9HstYpsJcolbFlsZaAULAnJko0JWAEE1x/KGpyLWd8ULfGbsG6vjuRKT3xHY60bN7LZ3Mqj7f/HP5GI2vnzTaDbJeVGa/cmksZyGYHymVsqdE7Qusb4ZJrYBLwbaoDjQs0/C/Xoxvkjqup6GVXTtk7ahmewQA1OoPCQ1R6WM79mtAAfYo27/Ded5Puf8SX24QuRotaJAj/7fR2epye/44X6vtcNYb/wR3y3sUGhgHjgSYJC4+8FXxyD5LszNB3p0Z14n0gcb7jyPC3wVOihpySxzgQO+ykVGfQT4hTg+ZYXcqi8K1/TlW3tzREeEEw35jJx82fh/p6NDGVEsS6Idy3TWUSICkF9+382eVwwZfNN8bzhBhUUDb///6XzV/x+JZsbirwZfaamDIJLTtuvzNS7Jcfhb5sRcY3YwPNNn5+p8/5o6Zp/pYJD+vR1mBIAg4yVEa82YiYbuYR1Vb86Je51eeZvzBElDNJWzNSnOb4Cf3WqwjgOHIp8PS8IW7idTKAsCY9p3wmFnrynCkfU4rTcs7J7LUTZgqZ2UphIHHhnIroPqE5br4SNx+5LAWRb7sIlctRXadvf918QPJL45IkOmv/tKf2If+SXmf6e/xJu1Dzgmsee59GIEUO2hYACx573haNKq4C4p5HM25jdx1F5obL8I0RHL+R8lliuUSPG+62L82gluCd0GpFAnMKIxeYf/uoKH3MilwVCb4PoQMaem9Qq1P58va9Xg/kWyDcXV3kKiDUS1aaVoG9YplBsHhvrvY7+Xep1kCH3gpZzJpspDE4sBTi6lSA66ZMReSBxbqLNoKKjSauFH47DhXHeH2yAP4DAlIk82zx18tWQvcH02ijxrj+J5TPnqT/kqGmpdVydtr75ppnU0GwG7cViWXB6C2XUmTjUibf7Reqf/g6CUtQlcOEh3nuffOyixxdG1A1sKjEQ62/gzC2CAWK7MQgLMHj/S6SzBs01rUba6L6m4dl/mtP9K1EYFgr/LB9BnLh+JalKiqPqS8buQ/GlYH6ODBD3jt/uLhog00oy9YAOfa1mTjTzMn0v3aUq/VZrG0Qw5JJsDJSP/dz0E5PSAlAPsSr2NW4GaknUeHZtthWDL3Me9aJ9YuaPRtNc07Z1tCq7R4EofaGB3u1fun6VKW0dm6fDm121UI524yfUXI9re8VwSj71IG+M2lApkMTli/HTRI/UIXKKVqJ1SztnaI9IpyCDcpowv8D6YL8+YsI5bWNqJGZo4mu0b5WK0KSwll5BY1rZ+RmK9p2iqMLTUb/20/zT/e996H/r/A3+vOnXVyQz5lcVhqoLgNs4dG6mPTcHR6P37Tb3ADJ2bKia5oOBPykb+8gqJ5Tk6bMOul1boHwC8zAPydwxQvGee0qHHoCqb3XpWx0WFtumz0bbmmdACS4EVNTsAFEVAzGtxDDdc3fRVO8dvkKLqwkFLqWxBbRqqeynu9ASS0Esrl6muBiAdTneHLujDc3yu86xqe3mxOnSt4FJiHuyF8m+761rHv71/cpKGnrDE05/F13fqpqiNv1+d2p1APkYLCkDHVQawrp/MulwxzjyrO1QDY7xzHzuAS4j3WIAw4j22NuVJABgaM3Fs2bUZ9kfdjXkO+d4A5/ovn3ug9vaJkW6ReV9sCvxGXwTddnqno2Rk4UR6AtBdc19h+estmD076kRRZi98YFbGIxrSjdM/aOb2khIT/9bHCI9vZHkZ9BB3iNnS1wHClPwpulh2eeJbUZmH01KLEbjml2SK4S5fmj7Wtx+IshdT9qrQCOvpdI1Q98BbXSHu8oiA6V6FVkjL7f/PZrvYpXl/oRY4Ru9UuhBWtw3JGe/xHvBL84zsUNsCi52DYAGakBTVcaDNQH2RVgHYDyHuLr8i0c5Jjhu1RQQLjJ/2RJ5YcCyX77aSYoDCRN3CD5j6AV65qvBno3KAxv78X5NShL652a48JiMIh1aBeMyaaSM5nA2uBgcCdmeBYUvgDSFiszd/wv2vLhJTcXbtIJuYBjiyICqJQDX3XnIvZeUGdveZOw8ZfVUgD//IfdlX7pydvaxAUYdmrUb2LTIsM6Pc+92bXIlgPzdPLWrng1RETkLNYrm4AwLLHq/wNxgsyl/+DrlKCS8Ezl3mOBV12mLwe+8TVAwfY2WsRFboOIpy+gDpy5OCocMkrrwQYrDGorycXD3RbGmiY1L9thCRHAOh3/BM2ytyDo4oRoPvRzLHOwKp2sfKXI1S5/gH9+V3xOvGVFT9fE3qKboduJH/B8ebf4PhdmVWHlFgk8jWx204Kvs99GEhJyC/vGkV2pHG6cw41ZsLdD7AJlb/YF472h4i9LGxJuGlOlXN5xonDo1LNvJbRKa79kS9Ks2f9CwNNJa9LelLV1yTTtccLgAAAA", "chat": "data:image/webp;base64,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", "call": "data:image/webp;base64,UklGRkgIAABXRUJQVlA4IDwIAAAQKwCdASqAAIAAPjEUh0KiIQxd8nwQAYJYgDIVEfMN8N+SHPt8ReEuchNt6y/Dn8z7qvgT6sf0V/wPcH/S//hdT/zB/t5+y3vJemX0Ef5T/yOtj9B3y5/aC/Zf9h/aGvHz8fXXf6zhv2wt7wHBmX/st51vpr/x+4R+tnV4/bT2MP2uD6QSAuvEnoCnHp/Sv50KDhew57LGmE5sC/4Su2sA0Qjz9zfp+eNA/Pglk8Q/ojjtueclqUCp6+NiCCbKi9O3FydVe1zqrRdcTIqLS9HsCgZGH4MsmtZRMLLR604FJbhcI3Z0HdYJVBo7RTyPyGP71QghnT6QpcAzC5Sy35K2sQgbgDdECUE1OC+F/fPbGIRhfnNxzj93lAlJarQujCXjEl78QKjT1F6B5Qx5WLKqTiHdN2HfU4iOVd5CpArklaRQd0JNFmQp8eySvhbLGEhR/l4phE/3z3/imvVI3NFSQAD+/2OXvgXey0yEpJY3BeXJ/hJGpxwftghXKWvCpXjHF++N8KQqR9iYrlGoxZ895DxRtaNDpWOnipMnupU6cY1P/zT/u9QzM4O0Qgh///DuvcZcUVsQCYBAJJryBJJP1+PUf/rsNEbS4iT8BFanHBbt8nPnne/Is1mtQdES5MAIWJXrgNzUklJcpK1EvT1Z7QWtMnG/oGBlPexEor50xBazfewX/6HCy9JquVRtoKrz/na964TMkf5RA/AnVMRO/szyIfcn0X4NG5Kt1NDF8igW4/xyxHVmNqctiZoTLFLKaig3v+/0fPjyFDZYk02q4jYAXqlnSkM6E+2qHCLFxSbgQs1E/UdG6MkoXIQta0kCTwNt7nSISVyp7c/8hcPzamEcePRsjxWTMKmFpo+lnu9/e6y1GcfR1RuG3YxZVGbF+HP0jgkP/PKcHww8t9kqwY0w+uhvqzYXY+aria+wXYFcWGbiby6TKWSZFYzNpceP0Vj78qhIg6uv1WXYSd9h2mwMOpkBVwVnmu0MHMZpFRgEViAIAthdMgEQHFeJTGZD84neUDKtTbCR9RNW9Bco0Q1PFyyr1LcTpAGU2XjfnerjNkmXIQl+e6pXovQuEq+LQ6CAQ6MfDk8ulsbTCrh7UTcEewabDg+9Yr9nvWvU8MHXQfVuvXyd2c3NOz+wgzALKLB4nzeOfJF47yq9896KOPOkr5PG2r41MR8LCdTG6YrtAQ3yA9NMjFP54Pbu10cFzBbYTg0n/UrdAqq4g0pUeFYkkfMOid5Y8NJF3ozsrEKVSJFO7sGJUH1npp33J89BTRtmNgybtvdtwnM1QnIrs0MxunTmGgvg7q3Ii2D/uCbNuqbQhdLChqEOI8qGVaKJMazMuMQJ+fvkBu6djnpzZse3UCZwKmRDxBG3kUowpOwH5FWSAuKLdaGltK2C05I7asZM6kMAbS/RbsrKRm57nk4xLk0HqSkS6HBCgYHBcIfd1d//Cdg6M+KGMUMcLy4T8hx2948t47I8ccD1Xhf6qQmKJqdqHt6hv33t1d5Xk30nBCoTrLF2EX/Ugwd5oA2jzV/ObM9y2ii0cPeou08OfLWXlXC4KoABLloxXTCy+GbveJdes1b/+DdHCJRGqcDyUiTg74wFKEPK+VjeTRWKLfY4wIFH1Rzl7u4ycaHFQjK0CtxYlYCY7RaKCv9BapRkT5UJCf/um/nvm2rCXQnrMY/MvzXMuZkw0s/0079GdmpuevFI39VVr9yFkDzvi/yPY4xGi5H39Clu1wRi0zMON1p6EtPMW0Lmj1SyIB7eniStKecvwIwo8uVSB3D/p6/n1doaLhtqANyDtMo7Il9jaYSlbmTkNh7A0oyy7gErkCIZp/HI2dxTnFWauH0ukZoyo8A3XtMJusb/OsfXUQeTuMvmmiWg/FXcPI9b0qIgJY1MkVRazDIbqD91VTCWce3UruoMzelXFwQNY0cXKaXa+CA12IgXQw3BdKyFN8NmS4wmxLKRGetYRFI8H+WnSalkEiIAdRIFjFn3DvrEdr/JyFMcMZ06wTet2qnlv4vG44GGAbOIP9dU/TH/iuF7B7UhfjXXf3piBy6yIup0b7yR+QFqcvDhz2M10VhVitoinPQ+QARa9+wStvPCJ8FBKbvgDFanh3dpXeWaPogtSwi8+37k6dfgTmhzro8PmXxLbUddZlRP3m4Ps9UAfl7wkCVOlvsrrBAZl+N6O6rkOscdBhlUVBCFS988f5W4kcrEmPn9Lp9vc3vZH/DxmOCmSILUvgYHYHYcQSHyBqToVGslNZoGp+JNSMui2/Jh1gfvouDcDFvpGQpNv4uOApKSlALVjhuq+yC+u/86ID4pLXN71YOodXx43rtNo6odScI/qsFZA9eLA020200MIdmqg6k7do7Kfen71L9rBz6jxtF8VIIIQSICUS+Wsui3S+oeKPIdhYOA4m5NBrlx+MQEFIjB9Z/Kd5kRZz8V4bEweuVv76Bdioewu7k/yJmopMXwJG/4Gk5sCi4MU77zN0P7oIMTDKDiTZbahCy9OcaTevfkigK/ylCKRDA0cIR8+GTnbDVxyiqt1ws7HrAqb93SGUPUbul4JeB97V6MOfp3vL+E2CO+w9jLc+5RRHiacra6I/e0AggGXkWjWbpWxVHzNqurn+AWOXPep3wDdMOUjGv+nwnYd+nwbi/B3Yd1cANNKNZNtci2DsqXeLASkTffPtAIrrkGcd7XLo26G6klQGBhsAVgPRnZCIqfkp2oxfjVk8aYicn2cks3qIGRYVyApWm48ZtBxquTGnutmopOONlUomRoL0pKuI7Ng5kZIKJUEp+4vbZ9nTjcXDQAAA==", "live": "data:image/webp;base64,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"};
const k=":not(#_a#_b#_c#_d)";
const s=document.createElement("style");
s.textContent=
"#main .prof .btns"+k+"{justify-content:center!important;align-items:center!important;gap:18px!important}"+
"#main .prof #btnBerdua"+k+"{flex:0 0 auto!important;gap:18px!important}"+
"button[data-ikon]"+k+"{flex:0 0 52px!important;width:52px!important;height:52px!important;min-width:52px!important;padding:0!important;border:0!important;border-radius:14px!important;font-size:0!important;background:center/cover no-repeat!important}"+
Object.entries(IKON).map(([n,u])=>'button[data-ikon="'+n+'"]'+k+'{background-image:url("'+u+'")!important}').join("")+
"button[data-ikon].belum"+k+"{filter:grayscale(1) brightness(1.3)!important}";
document.head.appendChild(s);
function pasang(){
  document.querySelectorAll("#main .prof .btns button").forEach(b=>{
    const t=b.textContent.trim();
    const n=/^(Ikut|Mengikuti)$/.test(t)?"ikut":t==="Chat"?"chat":t.includes("Call")?"call":t.includes("Live")?"live":"";
    if(!n)return;
    b.dataset.ikon=n;
    b.classList.toggle("belum",t==="Ikut");
    b.setAttribute("aria-label",t);
  });
}
new MutationObserver(pasang).observe(document.getElementById("main"),{childList:true,subtree:true});
pasang();
})();

/* ===== SIARAN AWAM KOSONG ===== */
;(function(){
const s=document.createElement("style");
s.textContent=".post:not(#_a#_b#_c){background:transparent!important;border:0!important;box-shadow:none!important}";
document.head.appendChild(s);
})();

/* ===== WARNA MESEJ: taip sama dengan hantar ===== */
;(function(){
const k=":not(#_a#_b#_c#_d#_e#_f#_g#_h)";
const s=document.createElement("style");
s.textContent=
".bub.me"+k+",.bub.me *:not(button)"+k+"{color:#2ee6c8!important}"+
".bub[data-warna]"+k+"{background:var(--warna)!important;background-color:var(--warna)!important}"+
".bub[data-warna]"+k+",.bub[data-warna] *:not(button)"+k+"{color:var(--warna-tulis,#fff)!important;-webkit-text-fill-color:var(--warna-tulis,#fff)!important}"+
'.bub[data-warna="#111827"]'+k+',.bub[data-warna="#111827"] *:not(button)'+k+"{text-shadow:0 0 4px #fff!important}"+
".warnaBtn"+k+"{background:var(--warna-saya,#2ee6c8)!important;border:2px solid #fff!important}";
document.head.appendChild(s);
function tandaButang(){
  if(warnaSaya)document.documentElement.style.setProperty("--warna-saya",warnaSaya);
  else document.documentElement.style.removeProperty("--warna-saya");
}
warnaPesan=function(teks,bub){
  const m=(teks||"").match(/\n?\[\[WARNA:(#[0-9a-f]{6})\]\]/);
  if(!m)return teks||"";
  bub.dataset.warna=m[1];
  bub.style.setProperty("--warna",m[1]);
  bub.style.setProperty("--warna-tulis",["#facc15","#ffffff","#22c55e","#14b8a6","#f97316"].includes(m[1])?"#000":"#fff");
  return teks.replace(m[0],"");
};
const asal=pilihWarna;
pilihWarna=function(){
  asal();
  const kotak=[...document.querySelectorAll(".laguModal")].pop();
  [...kotak.querySelectorAll("button")].filter(b=>b.style.width==="44px").forEach((b,i)=>{
    b.style.setProperty("background",WARNA[i],"important");
    b.style.setProperty("border","2px solid #fff","important");
  });
};
setInterval(tandaButang,300);
tandaButang();
const st=document.createElement("style");document.head.appendChild(st);
function taip(){
  const w=warnaSaya;if(!w)return;
  const t=["#facc15","#ffffff","#22c55e","#14b8a6","#f97316"].includes(w)?"#000":"#fff";
  document.querySelectorAll('textarea[placeholder*="kepada semua"],textarea[placeholder*="Tulis mesej"],input[placeholder*="Tulis mesej"]').forEach(x=>{
    x.style.setProperty("background",w,"important");
    x.style.setProperty("color",t,"important");
    x.style.setProperty("-webkit-text-fill-color",t,"important");
    x.style.setProperty("caret-color",t,"important");
    x.style.setProperty("border-radius","14px","important");
    x.style.setProperty("padding","10px","important");
  });
  st.textContent='textarea[placeholder*="kepada semua"]::placeholder,textarea[placeholder*="Tulis mesej"]::placeholder,input[placeholder*="Tulis mesej"]::placeholder{color:'+t+'!important;-webkit-text-fill-color:'+t+'!important;opacity:.75!important}';
}
setInterval(taip,300);taip();
})();

/* ===== BUTANG SIARAN DI TENGAH ===== */
;(function(){
const s=document.createElement("style");
s.textContent=".post .acts{justify-content:center!important;flex-wrap:wrap!important}";
document.head.appendChild(s);
})();

/* ===== SUARA WALLPAPER VIDEO PROFIL ===== */
;(function(){
let bunyi=false;
setInterval(()=>{
  const p=document.querySelector("#main .prof"),v=p&&p.querySelector("video.wpVid");
  let b=document.getElementById("btnSuaraWp");
  if(!v){if(b)b.remove();return}
  if(!b){
    b=el("button","");b.id="btnSuaraWp";b.type="button";
    b.style.cssText="position:absolute;top:10px;right:12px;font-size:24px;padding:4px;z-index:2";
    b.onclick=()=>{
      bunyi=!bunyi;
      if(bunyi)hentiLaguSaja();
      const w=p.querySelector("video.wpVid");
      if(w){w.muted=!bunyi;w.play().catch(()=>{})}
      b.textContent=bunyi?"🔊":"🔇";
    };
    p.append(b);
  }
  v.muted=!bunyi;
  const t=bunyi?"🔊":"🔇";if(b.textContent!==t)b.textContent=t;
},500);
})();
/* ===== KOMEN DI TENGAH ===== */
;(function(){
const s=document.createElement("style");
s.textContent=".post .txt{text-align:center!important}.post audio.suara,.post .laguBar{display:block!important;margin-left:auto!important;margin-right:auto!important}";
document.head.appendChild(s);
})();

/* ===== LAGU PROFIL ===== */
;(function(){
async function simpan(lagu){
  if(!S.user||!mine())return needLogin();
  const data={...extra(mine())};
  if(lagu)data.lagu={name:lagu.name,url:lagu.url};else delete data.lagu;
  const bio=JSON.stringify(data);
  const{error}=await db.from("profiles").update({bio}).eq("id",S.user.id);
  if(error)return say(error.message);
  mine().bio=bio;
  hentiLaguSaja();
  say(lagu?"Lagu profil dipasang":"Lagu profil dibuang");
  render();
  pasang();
}
function pasang(){
  if(S.view.t!=="profile")return;
  const kotak=document.querySelector("#main .prof"),btns=kotak&&kotak.querySelector(".btns");
  if(!btns)return;
  const lagu=extra(S.profiles[S.view.id]||{}).lagu;
  if(lagu&&!kotak.querySelector(".laguProfil")){
    const b=el("button","laguBar laguProfil","🎵 "+lagu.name);
    b.type="button";
    b.dataset.laguUrl=lagu.url;
    b.style.cssText="display:block;margin:6px auto";
    b.onclick=e=>{e.stopPropagation();laguSentuh=true;mainLagu(lagu.url,b)};
    btns.before(b);
    laguObs.observe(b);
  }
  /* lagu dan suara video tak main serentak */
  const suara=document.getElementById("btnSuaraWp");
  if(suara&&suara.textContent==="🔊"&&laguAudio&&!laguAudio.paused)suara.click();
}
setInterval(pasang,500);

/* pilihan lagu dalam Ubah profil */
const hantar=$("saveProf");
if(hantar){
  const pilih=el("button","pick"),buang=el("button","pick","✕ Buang lagu");
  pilih.type=buang.type="button";
  pilih.onclick=()=>{hentiLaguSaja();pilihLagu(simpan)};
  buang.onclick=()=>simpan(null);
  hantar.before(pilih,buang);
  const kemas=()=>{
    const lagu=mine()&&extra(mine()).lagu;
    const teks=lagu?"🎵 Tukar lagu: "+lagu.name:"🎵 Pasang lagu profil";
    if(pilih.textContent!==teks)pilih.textContent=teks;
    buang.style.display=lagu?"":"none";
  };
  setInterval(kemas,500);
  kemas();
}

/* kekalkan lagu bila tekan Simpan dalam Ubah profil */
const butang=$("saveProf");
if(butang&&butang.onclick){
  const asal=butang.onclick;
  butang.onclick=async e=>{
    const lama=mine()&&mine().bio,ada=mine()&&extra(mine()).lagu;
    await asal.call(butang,e);
    if(!ada)return;
    const{error}=await db.from("profiles").update({bio:lama}).eq("id",S.user.id);
    if(error)return say(error.message);
    await load();
  };
}
})();
/* ===== 4 KAWASAN TAK IKUT TEMA (letak paling bawah JS) ===== */
;(function(){
const k=":not(#_a#_b#_c#_d#_e#_f)";
const putih="color:#fff!important;-webkit-text-fill-color:#fff!important;text-shadow:0 1px 6px rgba(0,0,0,.85)!important";
const kosong="background:transparent!important;border-color:transparent!important;box-shadow:none!important";
const s=document.createElement("style");
s.textContent=[
/* 1) Siaran awam: bucu bulat */
".post"+k+"{border-radius:22px!important;overflow:hidden!important}",
".post img.media"+k+",.post video"+k+"{border-radius:18px!important}",
/* 2) Menu: tiada kotak hitam, butang sekata */
"header"+k+",#topMenu"+k+",#topMenu button"+k+"{"+kosong+"}",
"#topMenu button"+k+"{width:150px!important;"+putih+"}",
/* 3) Profil: balik asal */
"#main .prof"+k+",#main .prof .profStats"+k+",#main .prof .profStats div"+k+",#main .prof .btns button:not([data-ikon])"+k+"{"+kosong+"}",
"#main .prof .profName"+k+",#main .prof .profUser"+k+",#main .prof .profBio"+k+",#main .prof .profStats *"+k+",#main .prof .laguProfil"+k+",#main .prof .btns button"+k+"{"+putih+"}",
/* 4) Tulisan Menu, Chat, Live Video: putih supaya nampak */
"#menuArrow"+k+",#main .tabs button"+k+"{"+putih+"}"
].join("");
document.head.appendChild(s);
})();

/* ===== TEMA: Asal / Hitam / Putih ===== */
;(function(){
const k=":not(#_a#_b#_c#_d#_e)";
const kotak=["#nav",".sendbar",".empty",".post",".bub",".user",".pill","select","#main .box","#postBox"];
const s=document.createElement("style");
document.head.appendChild(s);
function guna(n){
  const w={hitam:["#1c1c22","#fff"],putih:["#fff","#111"]}[n];
  s.textContent=w?
    kotak.map(q=>q+k).join(",")+"{background-color:"+w[0]+"!important}"+
    kotak.map(q=>q+k+","+q+" *"+k).join(",")+"{color:"+w[1]+"!important;-webkit-text-fill-color:"+w[1]+"!important;text-shadow:none!important}"
    +"#postBox"+k+"{border-radius:22px!important;padding:16px!important}#postBox textarea::placeholder{color:"+w[1]+"!important;-webkit-text-fill-color:"+w[1]+"!important;opacity:.6!important}"
    :"";
  try{localStorage.setItem("mychat_tema",n)}catch(e){}
}
let simpan="asal";
guna(simpan);
})();
/* ===== SEMUA BAHAGIAN: BUTANG SAJA IKUT TEMA ===== */
;(function(){
const k=":not(#_a#_b#_c#_d#_e#_f#_g#_h#_i#_j)";
const kawasan=["#topMenu","#wallM","#radioM","#liveM"];
const butang=kawasan.flatMap(q=>[q+" button",q+" button *",q+" input",q+" select"])
  .concat(["#main .tabs button","#main .tabs button *",".ytChip",".ytChip *","#ytWrap button","#ytWrap button *",
           "#liveM .liveTabs span","#liveM .liveCountries span","#liveM .empty"])
  .map(q=>q+k).join(",");
const luar=kawasan.map(q=>q+k+","+q+" .sheet"+k).join(",");
const s=document.createElement("style");
document.head.appendChild(s);
function pasang(){
  let n="asal";
  try{n=localStorage.getItem("mychat_tema")||"asal"}catch(e){}
  const w={hitam:["#1c1c22","#fff"],putih:["#fff","#111"]}[n];
  s.textContent=w?
    luar+"{background:transparent!important;background-color:transparent!important}"+
    butang+"{background-color:"+w[0]+"!important;color:"+w[1]+"!important;-webkit-text-fill-color:"+w[1]+"!important;text-shadow:none!important;border-radius:999px!important}"+
    "#wallM input[type=file]::file-selector-button{background-color:"+w[0]+"!important;color:"+w[1]+"!important;border:0!important;border-radius:999px!important;padding:6px 12px!important}"
    :"";
}
setInterval(pasang,300);
pasang();
})();
/* ===== YOUTUBE (KEMAS) ===== */
var ytPlayer=null,ytList=[],ytIdx=0,ytBerhenti=false,ytBox=null;
document.addEventListener("click",e=>{
  if(!e.target.closest("#ytBtn"))return;
  document.getElementById("topMenu")?.classList.add("sembunyi");
  S.view={t:"youtube"};S.hist=[];render();
});
function ytWrapBuat(){
  let e=$("ytWrap");if(e)return e;
  e=el("div","ytWrap");e.id="ytWrap";
  const holder=el("div","ytHolder");holder.id="ytHolder";
  holder.style.cssText="width:100%;height:100%";
  const bar=el("div","ytMiniBar");
  const tajuk=el("span","ytMiniTitle","YouTube");tajuk.id="ytMiniTitle";
  const main=el("button","","⏸"),next=el("button","","⏭"),tutup=el("button","","✕");
  main.onclick=()=>{if(!ytPlayer)return;
    if(ytPlayer.getPlayerState()===1){ytPlayer.pauseVideo();main.textContent="▶"}
    else{ytBerhenti=false;ytPlayer.playVideo();main.textContent="⏸"}};
  next.onclick=()=>ytMain(ytIdx+1);
  tutup.onclick=()=>{ytStop();e.remove();ytPlayer=null;render()};
  bar.append(el("span","ytSeret","✥"),tajuk,main,next,tutup);
  e.append(holder,bar);document.body.append(e);return e;
}
function ytBuatPlayer(){
  const holder=$("ytHolder");if(!holder||!ytList[ytIdx])return;
  holder.replaceChildren();
  const frame=el("div","");frame.id="ytFrame";
  frame.style.cssText="width:100%;height:100%";holder.append(frame);
  const buat=()=>{ytPlayer=new YT.Player("ytFrame",{width:"100%",height:"100%",
    videoId:ytList[ytIdx].id.videoId,playerVars:{playsinline:1,rel:0,autoplay:1},
    events:{onStateChange:n=>{if(n.data===YT.PlayerState.ENDED&&!ytBerhenti)ytMain(ytIdx+1)}}})};
  if(window.YT&&YT.Player)buat();
  else{window.onYouTubeIframeAPIReady=buat;
    const sc=document.createElement("script");
    sc.src="https://www.youtube.com/iframe_api";document.head.append(sc)}
}
function ytSusun(){
  const e=$("ytWrap");
  if(!e||e.classList.contains("mini")||!ytBox||!ytBox.isConnected)return;
  const a=ytBox.getBoundingClientRect();
  e.style.cssText="position:fixed;z-index:60;background:#000;border-radius:12px;overflow:hidden;transform:none;bottom:auto;left:"+a.left+"px;top:"+a.top+"px;width:"+a.width+"px;height:"+a.height+"px";
}
(function ulang(){ytSusun();requestAnimationFrame(ulang)})();
function ytKeKecil(){
  const e=$("ytWrap");if(!e||!ytList.length)return;
  e.classList.add("mini");
  if(e.parentNode!==document.body)document.body.append(e);
  e.style.cssText="position:fixed;z-index:9999;width:min(52vw,200px);left:50%;top:50%;transform:translate(-50%,-50%);bottom:auto;height:auto;background:#000;border-radius:14px;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.7)";
  const holder=$("ytHolder");
  if(holder)holder.style.cssText="width:100%;aspect-ratio:16/9";
}
function ytKeBesar(kotak){
  const e=ytWrapBuat();ytBox=kotak;e.classList.remove("mini");
  if(e.parentNode!==document.body)document.body.append(e);
  const holder=$("ytHolder");
  if(holder)holder.style.cssText="width:100%;height:100%";
  if(!ytPlayer)ytBuatPlayer();
  if(ytList[ytIdx])$("ytMiniTitle").textContent=ytList[ytIdx].snippet.title;
  ytSusun();
}
function ytMain(i){
  if(!ytList.length)return;ytBerhenti=false;
  ytIdx=(i+ytList.length)%ytList.length;
  const v=ytList[ytIdx],now=$("ytNow");
  if(now)now.replaceChildren(el("b","",v.snippet.title),el("small","",v.snippet.channelTitle));
  const tajuk=$("ytMiniTitle");if(tajuk)tajuk.textContent=v.snippet.title;
  if(ytPlayer&&ytPlayer.loadVideoById)ytPlayer.loadVideoById(v.id.videoId);
  else ytBuatPlayer();
}
function ytStop(){ytBerhenti=true;if(ytPlayer&&ytPlayer.stopVideo)ytPlayer.stopVideo()}
function ytDesk(e){
  const desk=el("div","ytDesk"),head=el("div","ytHead");
  const cari=document.createElement("input");
  cari.placeholder="Cari";cari.className="ytSearch";
  const go=el("button","ytGo","🔍");
  head.append(el("b","ytLogo","▶ YouTube"),cari,go);
  const chips=el("div","ytChips");
  const kotak=el("div","ytPlay");kotak.id="ytPlayBox";
  const now=el("div","ytNow");now.id="ytNow";
  const bar=el("div","ytBar");
  const next=el("button","ytChip","⏭ Seterusnya");next.onclick=()=>ytMain(ytIdx+1);
  const stop=el("button","ytChip","⏹ Berhenti");stop.onclick=ytStop;
  bar.append(next,stop);
  const grid=el("div","ytGrid3");
  async function cariVideo(q){
    if(!q)return;cari.value=q;
    grid.replaceChildren(el("div","empty","Mencari…"));
    try{
      const r=await fetch("https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=18&regionCode=MY&q="+encodeURIComponent(q)+"&key="+YT_KEY);
      const f=await r.json();grid.replaceChildren();
      if(f.error)return grid.append(el("div","empty",f.error.message));
      ytList=f.items||[];
      ytList.forEach((v,i)=>{
        const kad=el("button","ytCard3"),img=document.createElement("img");
        img.src=v.snippet.thumbnails.medium.url;
        kad.append(img,el("b","",v.snippet.title),el("small","",v.snippet.channelTitle));
        kad.onclick=()=>ytMain(i);grid.append(kad);
      });
      if(ytList.length&&!ytPlayer){ytIdx=0;
        now.replaceChildren(el("b","",ytList[0].snippet.title),el("small","",ytList[0].snippet.channelTitle));
        ytKeBesar(kotak)}
      if(!grid.children.length)grid.append(el("div","empty","Tiada video jumpa"));
    }catch(err){grid.replaceChildren(el("div","empty","YouTube gagal: "+err.message))}
  }
  ["Semua","Muzik","Campuran","Permainan","Berita","Sukan","Filem","Lagu Melayu","Kartun"].forEach((nama,i)=>{
    const chip=el("button","ytChip"+(i?"":" on"),nama);
    chip.onclick=()=>{chips.querySelectorAll(".ytChip").forEach(b=>b.classList.remove("on"));
      chip.classList.add("on");
      cariVideo(nama==="Semua"?"video popular malaysia":nama)};
    chips.append(chip);
  });
  go.onclick=()=>cariVideo(cari.value.trim());
  cari.onkeydown=ev=>{if(ev.key==="Enter")go.onclick()};
  desk.append(head,chips,kotak,now,bar,grid);e.append(desk);
  ytKeBesar(kotak);
  if(!ytList.length)cariVideo("lagu melayu popular");
}
/* ===== BARIS BALASAN: LOGO SAHAJA ===== */
;(function(){
const LOGO={"🖼 Gambar":"🖼️","🎥 Video":"🎥","🎵 Lagu":"🎵","Balas":"➤","Siar":"➤","Hantar":"➤"};
const s=document.createElement("style");
s.textContent=
".box .row{display:flex!important;flex-wrap:nowrap!important;justify-content:space-between!important;align-items:center!important;gap:4px!important}"+
".box .row>span{display:none!important}"+
".box .row>button{flex:0 0 40px!important;width:40px!important;height:40px!important;margin:0!important;padding:0!important;font-size:22px!important}";
document.head.appendChild(s);
function pasang(){
  document.querySelectorAll(".box .row>button").forEach(b=>{
    const t=b.textContent.trim();
    if(!LOGO[t])return;
    b.title=t;
    b.setAttribute("aria-label",t);
    b.textContent=LOGO[t];
  });
}
new MutationObserver(pasang).observe(document.body,{childList:true,subtree:true});
pasang();
})();
/* ===== LOCENG NOTIFIKASI + PUSH ===== */
;(function(){
let uid="",saluran=null,senarai=[],dikenal=null,sibuk=false,lagi=false,masa,bunyiCtx;
const kunciBaca=()=>"mychat_notif_"+uid;
const bacaPada=()=>{try{return +localStorage.getItem(kunciBaca())||Date.now()-864e5}catch(e){return Date.now()-864e5}};
const nama=id=>{const p=prof(id);return p.name||p.username};
const putih=x=>{x.style.setProperty("background","#fff","important");[x,...x.querySelectorAll("*")].forEach(y=>{y.style.setProperty("color","#111","important");y.style.setProperty("-webkit-text-fill-color","#111","important")})};

const loceng=el("button","","🔔 Notifikasi");loceng.id="btnNotif";
loceng.style.cssText="position:relative;border:0;display:none";
const kira=el("span","");
kira.style.cssText="position:absolute;top:0;right:0;min-width:18px;border-radius:9px;font-size:11px;font-weight:700;background:#fe2c55";
loceng.append(kira);$("topMenu").append(loceng);

document.addEventListener("pointerdown",()=>{
  try{bunyiCtx=bunyiCtx||new AudioContext();bunyiCtx.resume()}catch(e){}
},true);
function bunyi(){
  try{
    const o=bunyiCtx.createOscillator(),g=bunyiCtx.createGain();
    o.frequency.value=880;g.gain.value=0.15;o.connect(g);g.connect(bunyiCtx.destination);
    o.start();o.stop(bunyiCtx.currentTime+0.2);
  }catch(e){}
  if(navigator.vibrate)navigator.vibrate(150);
}

function lencana(){
  const n=senarai.filter(x=>x.at>bacaPada()).length;
  kira.textContent=n>99?"99+":n;
  kira.style.display=n?"":"none";
}

function banner(x){
  document.getElementById("notifBar")?.remove();
  const b=el("div","","🔔 "+nama(x.u)+" "+x.teks);b.id="notifBar";
  b.style.cssText="position:fixed;top:12px;left:12px;right:12px;z-index:2147483647;padding:14px;border-radius:16px";
  putih(b);
  b.onclick=()=>{b.remove();go(x.pergi)};
  document.body.append(b);bunyi();
  clearTimeout(masa);masa=setTimeout(()=>b.remove(),5000);
}

async function ambil(){
  if(!uid)return;
  if(sibuk){lagi=true;return}
  sibuk=true;
  const saya=uid;
  try{
    const{data:pos}=await db.from("posts").select("id").eq("user_id",saya).order("created_at",{ascending:false}).limit(100);
    const ids=(pos||[]).map(p=>p.id);
    const kosong=Promise.resolve({data:[]});
    const hasil=await Promise.all([
      db.from("messages").select("*").eq("receiver_id",saya).order("created_at",{ascending:false}).limit(30),
      ids.length?db.from("likes").select("*").in("post_id",ids).neq("user_id",saya):kosong,
      ids.length?db.from("posts").select("*").in("parent_id",ids).neq("user_id",saya).order("created_at",{ascending:false}).limit(30):kosong,
      db.from("follows").select("*").eq("following_id",saya),
      db.from("bilik").select("*").neq("user_id",saya).order("created_at",{ascending:false}).limit(10),
      ids.length?db.from("taik").select("*").in("post_id",ids.map(String)).neq("user_id",saya):kosong
    ]);
    if(saya!==uid)return;
    const[m,l,c,f,b,t]=hasil.map(r=>r.data||[]);
    const item=(k,u,teks,at,pergi)=>({k,u,teks,at:at?+new Date(at):0,pergi});
    senarai=[
      ...m.map(x=>item("M"+x.id,x.sender_id,"hantar mesej 💬",x.created_at,{t:"dm",id:x.sender_id})),
      ...l.map(x=>item("L"+x.post_id+x.user_id,x.user_id,"suka siaran awak ❤️",x.created_at,{t:"thread",id:x.post_id})),
      ...c.map(x=>item("C"+x.id,x.user_id,"komen siaran awak 📝",x.created_at,{t:"thread",id:x.parent_id})),
      ...f.map(x=>item("F"+x.follower_id,x.follower_id,"mula ikut awak ➕",x.created_at,{t:"profile",id:x.follower_id})),
      ...b.filter(x=>!String(x.content||"").includes("[[LIVE]]")).map(x=>item("B"+x.id,x.user_id,"hantar mesej di Bilik",x.created_at,{t:"home"})),
      ...t.map(x=>item("T"+x.post_id+x.user_id,x.user_id,"bagi 💩 kat siaran awak",x.created_at,{t:"thread",id:ids.find(i=>String(i)===String(x.post_id))}))
    ].sort((a,z)=>z.at-a.at);
    if(dikenal){
      const baru=senarai.find(x=>!dikenal.has(x.k)&&!(S.view.t===x.pergi.t&&["dm","bilik"].includes(x.pergi.t)&&S.view.id===x.pergi.id));
      if(baru)banner(baru);
    }else dikenal=new Set;
    senarai.forEach(x=>dikenal.add(x.k));
    lencana();
  }finally{
    sibuk=false;
    if(lagi){lagi=false;ambil()}
  }
}

const bolehPush="serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window;
async function daftarPush(){
  const reg=await navigator.serviceWorker.register("sw.js");
  await navigator.serviceWorker.ready;
  let sub=await reg.pushManager.getSubscription();
  if(!sub){
    const{data,error}=await db.functions.invoke("bright-service",{method:"GET"});
    if(error)throw error;
    const k=Uint8Array.from(atob(data.key.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0));
    sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:k});
  }
  const{error}=await db.rpc("simpan_push",{data:sub.toJSON()});
  if(error)throw error;
}
async function hidupkanPush(){
  if(!bolehPush||Notification.permission==="denied")return;
  const baru=Notification.permission!=="granted";
  try{
    if(baru&&await Notification.requestPermission()!=="granted")return;
    await daftarPush();
    if(baru)say("Notifikasi dihidupkan");
  }catch(e){say("Notifikasi gagal: "+e.message)}
}
async function matikanPush(){
  try{
    const reg=await navigator.serviceWorker.getRegistration();
    const sub=reg&&await reg.pushManager.getSubscription();
    if(sub)await sub.unsubscribe();
  }catch(e){}
}

loceng.onclick=()=>{
  hidupkanPush();
  const m=el("div","laguModal"),k=el("div","laguBox"),isi=el("div","laguList"),tutup=el("button","","Tutup");
  const lama=bacaPada();
  senarai.slice(0,60).forEach(x=>{
    const r=el("div","",(x.at>lama?"🔴 ":"")+nama(x.u)+" "+x.teks+(x.at?" · "+ago(x.at):""));
    r.style.cssText="padding:12px;margin-bottom:6px;border-radius:14px";
    r.onclick=()=>{m.remove();go(x.pergi)};
    isi.append(r);
  });
  if(!senarai.length)isi.append(el("div","","Belum ada notifikasi"));
  tutup.onclick=()=>m.remove();
  k.append(el("h2","","🔔 Notifikasi"),isi,tutup);m.append(k);document.body.append(m);
  try{localStorage.setItem(kunciBaca(),Date.now())}catch(e){}
  lencana();
};

function semak(){
  const baru=S.user?S.user.id:"";
  if(baru===uid)return;
  if(saluran)db.removeChannel(saluran);
  saluran=null;uid=baru;senarai=[];dikenal=null;
  loceng.style.display=uid?"":"none";
  if(!uid){if(bolehPush)matikanPush();return}
  if(bolehPush&&Notification.permission==="granted")daftarPush().catch(()=>{});
  saluran=db.channel("notif-"+uid);
  ["messages","likes","posts","follows","bilik","taik"].forEach(table=>
    saluran.on("postgres_changes",{event:"INSERT",schema:"public",table},()=>ambil()));
  saluran.subscribe();
  ambil();
}
setInterval(semak,1000);
setInterval(ambil,20000);
})();

/* ===== SKRIN LOG MASUK: PANTAI, TANPA KACA/GARISAN + NAIKKAN ☰ ===== */
;(function(){
const A="#authM".repeat(12);
const st=document.createElement("style");
st.textContent=
A+'{background:url("https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80") center/cover no-repeat!important}'+
[" .sheet"," .lgView"," .lgBtn"," .lgField"," input"," #lgEye"," .sheet::before"," .sheet::after"].map(q=>A+q).join(",")+
"{background:transparent!important;border:0!important;box-shadow:none!important;outline:0!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}"+
A+" .lgBtn{width:100%!important;height:auto!important;min-height:52px!important;font-size:17px!important;line-height:1.2!important;border-radius:999px!important;white-space:nowrap}"+
A+" .lgBtn.lgGreen{background:linear-gradient(180deg,#6dff3e,#15c800)!important}"+
A+" .lgBtn.lgGhost{background:rgba(255,255,255,.10)!important;border:2px solid rgba(255,255,255,.9)!important}"+
A+" .lgOr{justify-content:center!important}"+
A+" .sheet.loginCard{background:rgba(255,255,255,.14)!important;border:1px solid rgba(255,255,255,.55)!important;border-radius:30px!important}"+
A+" .lgField{background:rgba(255,255,255,.14)!important;border:2px solid rgba(255,255,255,.75)!important;border-radius:999px!important}"+
A+" .lgHeart{justify-content:center!important}"+A+" .lgHeart i,"+A+" .lgOr i{display:none!important}"+
A+" .sheet *{text-shadow:0 1px 4px rgba(0,0,0,.9)!important}"+
"#main .feedToggle:not(#_a#_b#_c#_d#_e#_f){position:relative!important;z-index:4!important;margin-top:-28px!important}";
document.head.appendChild(st);
})();
/* ===== BETULKAN BUTANG PLAY LAGU ===== */
(function(){
  let butangSemasa = null;

  document.addEventListener('click', function(e){
    const btn = e.target.closest('button,div,span');
    if(!btn) return;

    const teks = btn.textContent.trim();
    if(teks !== '▶' && teks !== '⏸' && teks !== '❚❚') return;

    /* Kalau lagu ni tengah main, tekan lagi = berhenti */
    if(butangSemasa === btn){
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();

      document.querySelectorAll('audio').forEach(a=>{
        a.pause();
        a.currentTime = 0;
      });

      btn.textContent = '▶';
      butangSemasa = null;
      return;
    }

    /* Reset semua butang lain jadi ▶ */
    document.querySelectorAll('button,div,span').forEach(b=>{
      if(b.textContent.trim() === '⏸' || b.textContent.trim() === '❚❚'){
        b.textContent = '▶';
      }
    });

    /* Butang yang ditekan tukar jadi pause */
    btn.textContent = '⏸';
    butangSemasa = btn;

  }, true); /* true = tangkap dulu sebelum kod lama */

  /* Bila lagu habis sendiri, ikon balik ▶ */
  document.addEventListener('ended', function(){
    if(butangSemasa){
      butangSemasa.textContent = '▶';
      butangSemasa = null;
    }
  }, true);
})();
/* TV FINAL 1 */
;(function(){
if(document.getElementById("tvFinal"))return;
const b=document.createElement("div");
b.id="tvFinal";
b.style.cssText="position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(92vw,360px);height:min(82dvh,600px);z-index:100050;display:none;flex-direction:column;color:#fff;background:rgba(15,15,35,.92);border:1px solid #fff8;border-radius:16px;overflow:hidden";
b.innerHTML='<div style="display:flex;align-items:center;gap:6px;padding:8px 10px;background:rgba(255,255,255,.12)"><b id="tfNama" style="flex:1;font-size:13px">▶ Astro Awani</b><button id="tfBesar">⛶</button><button id="tfTutup">✕</button></div><iframe id="tfVideo" style="width:100%;aspect-ratio:16/9;border:0;background:#000" allow="autoplay;encrypted-media;picture-in-picture" allowfullscreen></iframe><div id="tfList" style="flex:1;overflow-y:auto;padding:8px;display:grid;grid-template-columns:1fr 1fr;gap:6px;align-content:start"></div>';
document.body.appendChild(b);
window.__tf=b;
b.querySelector("#tfTutup").onclick=function(){
b.style.display="none";
b.querySelector("#tfVideo").src="";
};
b.querySelector("#tfBesar").onclick=function(){
if(document.fullscreenElement)document.exitFullscreen();
else if(b.requestFullscreen)b.requestFullscreen();
};
setInterval(function(){
if(document.getElementById("btnTV"))return;
const menu=document.getElementById("topMenu");
if(!menu)return;
const btn=document.createElement("button");
btn.id="btnTV";btn.textContent="📺 TV";
btn.onclick=function(){
menu.classList.add("sembunyi");
b.style.display="flex";
window.__tfMula?.();
};
const n=document.getElementById("btnNotif");
if(n&&n.parentNode===menu)n.after(btn);
else menu.appendChild(btn);
},500);
})();
/* TV FINAL 2 */
;(function(){
const b=window.__tf;if(!b)return;
const list=b.querySelector("#tfList");
const video=b.querySelector("#tfVideo");
const nama=b.querySelector("#tfNama");
function butang(teks,klik){
const btn=document.createElement("button");
btn.textContent=teks;
btn.style.cssText="padding:14px 4px;border-radius:10px;border:1px solid #fff8;background:rgba(255,255,255,.16);color:#fff;font-size:13px;font-weight:700";
btn.onclick=klik;
list.appendChild(btn);
}
function main(n,id){
nama.textContent="▶ "+n;
video.src="https://www.youtube.com/embed/live_stream?channel="+id+"&autoplay=1";
}
const EMPAT=[
["🔴 Astro Awani","UC5dYmq91e5_g54krpO06NJw"],
["🔴 Berita RTM","UCjUxj4cyy_F0tVCT8WfmdZQ"],
["🔴 Sinar Harian","UCw4qwolPV17VjsEXf3grVcA"],
["🔴 KiniTV","UC9ULnkwvyofZ_sWrzRpyvrg"]
];
EMPAT.forEach(function(c){
butang(c[0],function(){main(c[0].slice(2),c[1])});
});
window.__tfMula=()=>{if(!video.getAttribute("src"))main("Astro Awani",EMPAT[0][1])};
window.__tfButang=butang;
})();
/* TV FINAL 3 */
;(function(){
const butang=window.__tfButang;if(!butang)return;
const M=[
["TV1","tv1"],["TV2","tv2"],["TVS","tvs"],
["TV AlHijrah","tv-alhijrah"],["Sukan RTM","sukan-rtm"],
["TV Okey","tv-okey"],["Bernama","bernama"],
["USIM TV","usim-tv"],["MySport","mysport"],
["Siara TV","siara-tv"],["Selangor TV","selangor-tv"],
["TV IKIM","tv-ikim"],["Borneo TV","borneo-tv"]
];
M.forEach(function(c){
butang(c[0],function(){
window.open("https://mana2.my/channel/"+c[1],"_blank");
});
});
})();
/* TV FINAL 5 SERET TARIK */
;(function(){
const b=window.__tf;if(!b)return;
const kepala=b.firstElementChild;
kepala.style.touchAction="none";
kepala.style.cursor="move";
let seret=null;
kepala.addEventListener("pointerdown",function(e){
if(e.target.closest("button"))return;
const r=b.getBoundingClientRect();
b.style.transform="none";
b.style.left=r.left+"px";
b.style.top=r.top+"px";
seret={x:e.clientX-r.left,y:e.clientY-r.top};
kepala.setPointerCapture(e.pointerId);
});
kepala.addEventListener("pointermove",function(e){
if(!seret)return;
b.style.left=Math.max(0,Math.min(innerWidth-b.offsetWidth,e.clientX-seret.x))+"px";
b.style.top=Math.max(0,Math.min(innerHeight-b.offsetHeight,e.clientY-seret.y))+"px";
});
kepala.addEventListener("pointerup",function(){seret=null});
const bucu=document.createElement("div");
bucu.style.cssText="position:absolute;right:0;bottom:0;width:36px;height:36px;touch-action:none;border-right:4px solid #fff;border-bottom:4px solid #fff;border-bottom-right-radius:16px";
b.appendChild(bucu);
let tarik=null;
bucu.addEventListener("pointerdown",function(e){
e.preventDefault();e.stopPropagation();
const r=b.getBoundingClientRect();
b.style.transform="none";
b.style.left=r.left+"px";
b.style.top=r.top+"px";
tarik={x:e.clientX,y:e.clientY,w:r.width,h:r.height};
bucu.setPointerCapture(e.pointerId);
});
bucu.addEventListener("pointermove",function(e){
if(!tarik)return;
b.style.width=Math.max(220,Math.min(innerWidth-8,tarik.w+e.clientX-tarik.x))+"px";
b.style.height=Math.max(300,Math.min(innerHeight-8,tarik.h+e.clientY-tarik.y))+"px";
});
bucu.addEventListener("pointerup",function(){tarik=null});
})();
/* ===== MYSTORE: KALENDAR PENUH ===== */
;(function(){
const BULAN=["Januari","Februari","Mac","April","Mei","Jun","Julai","Ogos","September","Oktober","November","Disember"];
const HARI=["Ahad","Isnin","Selasa","Rabu","Khamis","Jumaat","Sabtu"];
/* cuti tarikh tetap sahaja (bulan-hari) */
const CUTI={"1-1":"Tahun Baru (sebahagian negeri)","5-1":"Hari Pekerja","8-31":"Hari Kebangsaan","9-16":"Hari Malaysia","12-25":"Hari Krismas"};

const k="#kal:not(#_a#_b#_c#_d#_e#_f)";
const st=document.createElement("style");
st.textContent=
`${k}{max-width:460px;margin:0 auto;color:#fff;text-shadow:0 1px 4px #000}
${k} .kepala{display:flex;gap:6px;align-items:center;margin-bottom:8px}
${k} .kepala select,${k} .kepala input{flex:1;min-width:0;padding:8px;border-radius:12px;background:rgba(0,0,0,.45)!important;color:#fff!important}
${k} option{color:#000!important;-webkit-text-fill-color:#000;text-shadow:none!important}
${k} button{padding:8px 12px;border-radius:12px;background:rgba(0,0,0,.35)!important}
${k} .grid7{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}
${k} .nama{text-align:center;font-size:12px;font-weight:700;padding:4px 0}
${k} .hari{position:relative;aspect-ratio:1;padding:0;font-size:16px;font-weight:700}
${k} .hari.luar{opacity:.35}
${k} .hari.cuti,${k} .hari.cuti *{color:#ff8080!important;-webkit-text-fill-color:#ff8080!important}
${k} .hari.kini{border:2px solid #facc15!important}
${k} .hari.pilih{background:#fe2c55!important}
${k} .hari.ada::after{content:"";position:absolute;bottom:4px;left:calc(50% - 3px);width:6px;height:6px;border-radius:50%;background:#2ee6c8}
${k} .panel{margin-top:12px;padding:12px;border-radius:16px;background:rgba(0,0,0,.45)!important}
${k} .baris{display:flex;gap:8px;align-items:center;margin-top:8px}
${k} .baris span,${k} .baris input{flex:1;min-width:0;word-break:break-word}
${k} .baris input{padding:10px;border-radius:12px;background:rgba(0,0,0,.4)!important}`;
document.head.appendChild(st);

const kunci=(y,m,d)=>y+"-"+(m+1)+"-"+d;
const stor=()=>"mychat_kalendar_"+(S.user?S.user.id:"tetamu");
const baca=()=>{try{return JSON.parse(localStorage.getItem(stor())||"{}")}catch(e){return{}}};
const tulis=data=>{try{localStorage.setItem(stor(),JSON.stringify(data));return true}catch(e){say("Nota tak dapat disimpan");return false}};

function kalendar(){
  const kini=new Date();
  let y=kini.getFullYear(),m=kini.getMonth(),pilih=new Date(y,m,kini.getDate());
  const akar=el("div");akar.id="kal";

  const kepala=el("div","kepala");
  const lepas=el("button","","‹"),depan=el("button","","›"),hariIni=el("button","","Hari ini");
  const sBulan=document.createElement("select"),iTahun=document.createElement("input");
  BULAN.forEach((n,i)=>{const o=el("option","",n);o.value=i;sBulan.append(o)});
  iTahun.type="number";iTahun.min=1900;iTahun.max=2100;
  lepas.setAttribute("aria-label","Bulan sebelum");depan.setAttribute("aria-label","Bulan depan");
  kepala.append(lepas,sBulan,iTahun,depan);

  const grid=el("div","grid7"),panel=el("div","panel");
  hariIni.style.cssText="display:block;margin:8px auto 0";
  akar.append(kepala,grid,hariIni,panel);

  function lukis(){
    const data=baca();
    sBulan.value=m;iTahun.value=y;
    grid.replaceChildren(...HARI.map(h=>el("div","nama",h.slice(0,3))));
    const mula=new Date(y,m,1).getDay();
    for(let i=0;i<42;i++){
      const t=new Date(y,m,1-mula+i);
      const b=el("button","hari",String(t.getDate()));b.type="button";
      const c=CUTI[(t.getMonth()+1)+"-"+t.getDate()];
      if(t.getMonth()!==m)b.classList.add("luar");
      if(c)b.classList.add("cuti");
      if(t.toDateString()===new Date().toDateString())b.classList.add("kini");
      if(t.toDateString()===pilih.toDateString())b.classList.add("pilih");
      if((data[kunci(t.getFullYear(),t.getMonth(),t.getDate())]||[]).length)b.classList.add("ada");
      b.onclick=()=>{pilih=t;y=t.getFullYear();m=t.getMonth();lukis()};
      grid.append(b);
    }
    lukisPanel();
  }

  function lukisPanel(){
    const data=baca(),kk=kunci(pilih.getFullYear(),pilih.getMonth(),pilih.getDate());
    const nota=data[kk]||[];
    panel.replaceChildren(el("b","",HARI[pilih.getDay()]+", "+pilih.getDate()+" "+BULAN[pilih.getMonth()]+" "+pilih.getFullYear()));
    try{
      panel.append(el("div","","🌙 "+new Intl.DateTimeFormat("ms-MY-u-ca-islamic-umalqura",{day:"numeric",month:"long",year:"numeric"}).format(pilih)+" (anggaran)"));
    }catch(e){}
    const c=CUTI[(pilih.getMonth()+1)+"-"+pilih.getDate()];
    if(c)panel.append(el("div","","🎉 "+c));
    nota.forEach((teks,i)=>{
      const r=el("div","baris"),x=el("button","","🗑");
      x.setAttribute("aria-label","Padam nota");
      x.onclick=()=>{
        if(!confirm("Padam nota ini?"))return;
        nota.splice(i,1);
        if(nota.length)data[kk]=nota;else delete data[kk];
        if(tulis(data))lukis();
      };
      r.append(el("span","","📌 "+teks),x);panel.append(r);
    });
    if(!nota.length)panel.append(el("div","","Belum ada nota untuk hari ini."));
    const r=el("div","baris"),inp=document.createElement("input"),tambah=el("button","","➕");
    inp.placeholder="Tulis nota atau janji temu";inp.maxLength=100;
    tambah.setAttribute("aria-label","Tambah nota");
    tambah.onclick=()=>{
      const v=inp.value.trim();if(!v)return;
      data[kk]=[...nota,v];
      if(tulis(data))lukis();
    };
    inp.onkeydown=e=>{if(e.key==="Enter")tambah.onclick()};
    r.append(inp,tambah);panel.append(r);
  }

  const alih=n=>{const t=new Date(y,m+n,1);y=t.getFullYear();m=t.getMonth();lukis()};
  lepas.onclick=()=>alih(-1);depan.onclick=()=>alih(1);
  sBulan.onchange=()=>{m=+sBulan.value;lukis()};
  iTahun.onchange=()=>{const v=+iTahun.value;if(v>=1900&&v<=2100)y=v;lukis()};
  hariIni.onclick=()=>{const t=new Date();y=t.getFullYear();m=t.getMonth();pilih=new Date(y,m,t.getDate());lukis()};
  lukis();
  return akar;
}

/* letak butang Kalendar dalam menu MyStore */
function pasang(){
  if(document.getElementById("btnKalendar"))return;
  const solat=[...document.querySelectorAll("#main button.box")].find(b=>b.textContent.includes("Waktu Solat"));
  if(!solat)return;
  const b=el("button","box","📅 Kalendar");b.id="btnKalendar";
  b.style.cssText=solat.style.cssText;
  b.onclick=()=>{
    const kotak=solat.parentElement.parentElement,asal=[...kotak.childNodes];
    const balik=el("button","back","← Kembali");
    balik.onclick=()=>kotak.replaceChildren(...asal);
    kotak.replaceChildren(balik,el("h2","","📅 Kalendar"),kalendar());
  };
  solat.after(b);
}
new MutationObserver(pasang).observe(document.getElementById("main"),{childList:true,subtree:true});
pasang();
})();
/* ===== IKON BAHARU (lukisan sendiri), kedudukan macam gambar asal ===== */
;(function(){
const svg=(a,b,isi)=>'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient></defs>'+isi+'</svg>')+'")';
const gambar=svg("#38e1ff","#3566ff",'<rect x="2" y="4" width="28" height="24" rx="7" fill="url(#g)"/><circle cx="11" cy="12" r="3" fill="#ffe45c"/><path d="M5 25l8-9 5 5 4-4 6 8z" fill="#fff"/>');
const video=svg("#ff8a4c","#ff2d6f",'<rect x="2" y="6" width="20" height="20" rx="6" fill="url(#g)"/><path d="M23 13l7-5v16l-7-5z" fill="url(#g)"/><path d="M9 11l8 5-8 5z" fill="#fff"/>');
const lagu=svg("#c56bff","#6a3dff",'<circle cx="16" cy="16" r="14" fill="url(#g)"/><path d="M13 21V10l10-2v11" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/><circle cx="10.5" cy="21.5" r="3" fill="#fff"/><circle cx="20.5" cy="19.5" r="3" fill="#fff"/>');
const hantar=svg("#3df5a6","#00a8c6",'<path d="M3 5l27 11L3 27l4-11z" fill="url(#g)" stroke="url(#g)" stroke-width="2" stroke-linejoin="round"/><path d="M8 16h11" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>');

const k=':not(#_a#_b#_c#_d#_e#_f#_g#_h#_i#_j#_k#_l#_m#_n)';
const q=n=>'.box .row>button[aria-label="'+n+'"]'+k;
const senarai=[["🖼 Gambar",gambar],["🎥 Video",video],["🎵 Lagu",lagu],["Balas",hantar],["Siar",hantar],["Hantar",hantar]];
const s=document.createElement("style");
s.textContent=
'.box .row'+k+'{display:flex!important;flex-wrap:nowrap!important;justify-content:flex-start!important;align-items:center!important;gap:6px!important}'+
senarai.map(([n,u])=>
  q(n)+"{display:flex!important;align-items:center!important;justify-content:center!important;flex:0 0 40px!important;width:40px!important;height:40px!important;min-height:0!important;margin:0!important;padding:0!important;font-size:0!important;background:transparent!important;border:0!important;box-shadow:none!important}"+
  q(n)+'::before{content:"";display:block;width:30px;height:30px;background:'+u+' center/contain no-repeat;-webkit-mask:none;mask:none;filter:drop-shadow(0 1px 3px rgba(0,0,0,.6))}'
).join("")+
["Balas","Siar","Hantar"].map(q).join(",")+"{margin-left:auto!important}";
const kk=":not("+"#_z".repeat(20)+")";
s.textContent+=
'#postBox .row'+kk+'{display:grid!important;grid-template-columns:repeat(3,1fr)!important;justify-items:center!important;row-gap:20px!important;padding:16px 0!important}'+
'#postBox .row>button'+kk+'{margin:0!important}'+
'#postBox .row>button[aria-label="Siar"]'+kk+'{grid-column:2!important;grid-row:2!important}';
document.head.appendChild(s);
})();
/* ===== STATUS ONLINE / OFFLINE SEBENAR ===== */
;(function(){
let ch=null,uid="",aktif=new Set(),sedia=false;
const s=document.createElement("style");
s.textContent="#main .prof .online::before,#main .prof .online::after{display:none!important}";
document.head.appendChild(s);
function lukis(){
  const e=document.querySelector("#main .prof .online");
  if(!e||S.view.t!=="profile")return;
  const on=sedia&&aktif.has(S.view.id);
  const teks=!sedia?"● Menyemak…":on?"● Online":"● Offline";
  const warna=on?"#4ade80":"#d1d5db";
  if(e.textContent!==teks)e.textContent=teks;
  e.style.setProperty("color",warna,"important");
  e.style.setProperty("-webkit-text-fill-color",warna,"important");
}
function sambung(){
  const baru=S.user?S.user.id:"";
  if(baru===uid)return;
  if(ch)db.removeChannel(ch);
  ch=null;uid=baru;sedia=false;aktif=new Set();
  if(!uid)return;
  const c=ch=db.channel("online-users",{config:{presence:{key:uid}}});
  c.on("presence",{event:"sync"},()=>{
    if(c!==ch)return;
    aktif=new Set(Object.keys(c.presenceState()));sedia=true;lukis();
  }).subscribe(st=>{
    if(c!==ch)return;
    if(st==="SUBSCRIBED")c.track({masa:Date.now()});
    else sedia=false;
  });
}
setInterval(()=>{sambung();lukis()},500);
})();
/* ===== 7 IKON CHAT SERAGAM (Bilik, mesej, dan halaman depan) ===== */
;(function(){
const svg=(a,b,isi)=>'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient></defs>'+isi+'</svg>')+'")';
const I=[
svg("#38e1ff","#3566ff",'<rect x="2" y="4" width="28" height="24" rx="7" fill="url(#g)"/><circle cx="11" cy="12" r="3" fill="#ffe45c"/><path d="M5 25l8-9 5 5 4-4 6 8z" fill="#fff"/>'),
svg("#ff8a4c","#ff2d6f",'<rect x="2" y="6" width="20" height="20" rx="6" fill="url(#g)"/><path d="M23 13l7-5v16l-7-5z" fill="url(#g)"/><path d="M9 11l8 5-8 5z" fill="#fff"/>'),
svg("#c56bff","#6a3dff",'<circle cx="16" cy="16" r="14" fill="url(#g)"/><path d="M13 21V10l10-2v11" fill="none" stroke="#fff" stroke-width="2.4"/><circle cx="10.5" cy="21.5" r="3" fill="#fff"/><circle cx="20.5" cy="19.5" r="3" fill="#fff"/>'),
svg("#ffd34c","#ff6a2d",'<circle cx="16" cy="16" r="14" fill="url(#g)"/><rect x="12.5" y="6" width="7" height="13" rx="3.5" fill="#fff"/><path d="M9 15a7 7 0 0014 0M16 22v4" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>'),
svg("#ff5c7a","#d61f69",'<circle cx="16" cy="16" r="14" fill="url(#g)"/><rect x="7" y="11" width="12" height="10" rx="3" fill="#fff"/><path d="M20 15l6-4v10l-6-4z" fill="#fff"/>'),
svg("#2ee6c8","#3566ff",'<path d="M16 2a14 14 0 100 28c4 0 2-4 3-6s11 1 11-8S23 2 16 2z" fill="url(#g)"/><circle cx="9" cy="13" r="2.5" fill="#fff"/><circle cx="15" cy="8" r="2.5" fill="#ffe45c"/><circle cx="22" cy="11" r="2.5" fill="#ff8ab0"/><circle cx="10" cy="21" r="2.5" fill="#fff"/>'),
svg("#3df5a6","#00a8c6",'<path d="M3 5l27 11L3 27l4-11z" fill="url(#g)" stroke="url(#g)" stroke-width="2" stroke-linejoin="round"/><path d="M8 16h11" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>')];
const k=":not("+"#_q".repeat(24)+")";
const R=".box .row>";
const pilih=[
[R+'button[aria-label="🖼 Gambar"]'],[R+'button[aria-label="🎥 Video"]'],[R+'button[aria-label="🎵 Lagu"]'],
["#btnVoiceRec"],["#btnVideoRec"],[R+".warnaBtn"],
['button[aria-label="Balas"]','button[aria-label="Siar"]','button[aria-label="Hantar"]'].map(x=>R+x)];
const s=document.createElement("style");
s.textContent=pilih.map((senarai,i)=>{
  const semua=[...senarai,"#rm .alat>button:nth-child("+(i+1)+")"];
  return semua.map(q=>q+k).join(",")+"{display:flex!important;align-items:center!important;justify-content:center!important;flex:0 0 38px!important;width:38px!important;height:38px!important;margin:0!important;padding:0!important;font-size:0!important;background:transparent!important;border:0!important;box-shadow:none!important}"+
  semua.map(q=>q+k+"::before").join(",")+'{content:"";display:block;width:30px;height:30px;background:'+I[i]+' center/contain no-repeat!important;-webkit-mask:none;mask:none;filter:drop-shadow(0 1px 3px rgba(0,0,0,.6))}';
}).join("")+
"#btnVoiceRec.rec"+k+"::before{width:20px;height:20px;border-radius:4px;background:#ff2d55!important}";
document.head.appendChild(s);
})();

/* ===== MENU BAWAH: 5 BUTANG 3D ===== */
;(function(){
const svg=(vb,isi)=>"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+vb+'">'+isi+'</svg>');
const garis=isi=>svg("0 0 32 32",'<g fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">'+isi+'</g>');
const IKON={
home:svg("0 0 32 32",'<path d="M16 2.5L4 12v15q0 2.5 2.5 2.5h19q2.5 0 2.5-2.5V12z" fill="#fff"/><path d="M16 19v5" stroke="#111" stroke-width="2.6" stroke-linecap="round"/>'),
search:garis('<path d="M6 11h20l1.5 17h-23z"/><path d="M11 13V9a5 5 0 0110 0v4"/>'),
bilik:garis('<path d="M5 6h22v17H17l-6 6v-6H5z"/><path d="M11 12h10M11 17h6"/>'),
profile:garis('<circle cx="16" cy="10" r="6"/><path d="M5 28c0-13 22-13 22 0z"/>')};
const PLUS=svg("0 0 56 36",'<rect x="1" y="2" width="44" height="32" rx="10" fill="#25f4ee"/><rect x="11" y="2" width="44" height="32" rx="10" fill="#fe2c55"/><rect x="6" y="2" width="44" height="32" rx="9" fill="#fff"/><path d="M28 10v16M20 18h16" stroke="#111" stroke-width="3.6" stroke-linecap="round"/>');
const N="#nav:not("+"#_n".repeat(24)+")";
const s=document.createElement("style");
document.head.appendChild(s);
let kini="";
function pasang(){
  let n="asal";
  try{n=localStorage.getItem("mychat_tema")||"asal"}catch(e){}
  if(n===kini)return;
  kini=n;
  const [latar,warna]={hitam:["#1c1c22","#fff"],putih:["#fff","#111"]}[n]||["rgba(10,10,30,.45)","#fff"];
  const teks="color:"+warna+"!important;-webkit-text-fill-color:"+warna+"!important;text-shadow:none!important";
  s.textContent=
  N+"{background:"+latar+"!important;border:1.5px solid rgba(255,255,255,.35)!important;border-radius:30px!important;position:fixed!important;left:var(--nav-kiri,50%)!important;right:auto!important;bottom:calc(8px + env(safe-area-inset-bottom,0px))!important;transform:translateX(-50%)!important;width:var(--nav-lebar,calc(100% - 24px))!important;max-width:none!important;height:auto!important;margin:0!important;z-index:50!important;padding:5px 6px!important;box-sizing:border-box!important;display:flex!important;justify-content:space-around!important;align-items:center!important}"+
  N+" [data-t]{display:flex!important;flex-direction:column!important;align-items:center!important;font-size:0!important;background:transparent!important;border:0!important;padding:0!important;margin:0!important;line-height:1.1!important}"+
  N+" [data-t] span{font-size:13px!important;"+teks+"}"+
  Object.entries(IKON).map(([t,u])=>N+' [data-t="'+t+'"]::before{content:"";display:block;width:30px;height:30px;background:url("'+u+'") center/contain no-repeat}').join("")+
  N+" #plus,"+N+" #plus *{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important}"+
  N+' #plus{width:56px!important;height:36px!important;min-width:56px!important;margin:0!important;transform:none!important;position:static!important;padding:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;background:url("'+PLUS+'") center/contain no-repeat!important}';
}
/* lebar bar ikut kotak di atas */
function samakan(){
  const isi=document.querySelector("#rm")||document.getElementById("main"),nav=document.getElementById("nav");
  const r=isi.getBoundingClientRect();
  if(!nav||!r.width)return;
  const g=getComputedStyle(isi),kiri=r.left+parseFloat(g.paddingLeft),lebar=r.width-parseFloat(g.paddingLeft)-parseFloat(g.paddingRight);
  nav.style.setProperty("--nav-kiri",(kiri+lebar/2)+"px");
  nav.style.setProperty("--nav-lebar",lebar+"px");
}
pasang();
setInterval(()=>{pasang();samakan()},300);
addEventListener("resize",samakan);
})();

/* ===== BILIK: VIDEO LIVE SAHAJA (chat ada di halaman depan) ===== */
;(function(){
const s=document.createElement("style");
s.textContent="#main #bilikBox,#main #bilikBox+*,#main #btnWpChat,#main #tabBilik{display:none!important}";
document.head.appendChild(s);
})();

/* ===== IKON VIDEO LIVE + TONTON (gaya ikon chat) ===== */
;(function(){
const svg=(a,b,isi)=>'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient></defs><circle cx="16" cy="16" r="15" fill="url(#g)"/>'+isi+'</svg>')+'")';
const I={btnMeet:svg("#ff5c7a","#d61f69",'<rect x="7" y="11" width="12" height="10" rx="3" fill="#fff"/><path d="M20 15l6-4v10l-6-4z" fill="#fff"/>'),
btnTonton:svg("#38e1ff","#3566ff",'<path d="M5 16q11-13 22 0q-11 13-22 0z" fill="#fff"/><circle cx="16" cy="16" r="4" fill="#3566ff"/>')};
const k=":not("+"#_v".repeat(24)+")";
const s=document.createElement("style");
s.textContent=Object.entries(I).map(([id,u])=>"#"+id+k+"{display:inline-flex;flex-direction:column;align-items:center;gap:6px;min-width:110px;background:transparent!important;border:0!important;box-shadow:none!important}"+
"#"+id+k+'::before{content:"";width:52px;height:52px;background:'+u+' center/contain no-repeat;filter:drop-shadow(0 2px 4px rgba(0,0,0,.6))}').join("")+
"#main #btnMeet"+k+",#main #btnTonton"+k+"{font-size:14px!important;font-weight:700!important;vertical-align:top}";
document.head.appendChild(s);
})();

/* ===== BUTANG START LIVE: TULISAN PUTIH ===== */
;(function(){
const k=":not("+"#_w".repeat(24)+")";
const s=document.createElement("style");
s.textContent="#liveRandom"+k+",#liveRandom *"+k+",#liveStart"+k+"{color:#fff!important;-webkit-text-fill-color:#fff!important;text-shadow:0 1px 6px rgba(0,0,0,.85)!important;opacity:1!important;filter:none!important;font-weight:700!important}";
document.head.appendChild(s);
})();

/* ===== SENARAI MENU DI TENGAH SKRIN ===== */
;(function(){
const q="#topMenu:not(.sembunyi):not("+"#_m".repeat(24)+")";
const s=document.createElement("style");
s.textContent=q+"{position:fixed!important;left:50%!important;top:50%!important;right:auto!important;bottom:auto!important;transform:translate(-50%,-50%)!important;display:flex!important;flex-direction:column!important;align-items:center!important;gap:10px!important;width:max-content!important;max-width:90vw!important;max-height:75vh!important;overflow-y:auto!important;margin:0!important;z-index:100040!important}";
document.head.appendChild(s);
})();

/* ===== SOROK MENU BAWAH BILA TV DIBUKA ===== */
;(function(){
const s=document.createElement("style");
s.textContent='body:has(#tvFinal[style*="display: flex"]) #nav{visibility:hidden!important}';
document.head.appendChild(s);
})();

/* ===== KEMASAN: fail, menu, kesan tekan ===== */
;(function(){
const s=document.createElement("style");
const x=":not("+"#_k".repeat(24)+")";
s.textContent=
"input[type=file]"+x+"{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;width:130px!important;overflow:hidden!important}"+
"input[type=file]"+x+"::file-selector-button{color:#fff!important;-webkit-text-fill-color:#fff!important;background:rgba(255,255,255,.15)!important;border:1px solid rgba(255,255,255,.5)!important;border-radius:999px!important;padding:6px 14px!important}"+
["#main","#nav","header .logo","#menuArrow","#btnApk"].map(q=>"body:has(#topMenu:not(.sembunyi)) "+q+x).join(",")+"{visibility:hidden!important}"+
"*,*::before,*::after{-webkit-tap-highlight-color:transparent!important}"+
"button:focus,button:active,a:focus,a:active,div:focus,div:active,img:focus,video:focus{outline:none!important}";
document.head.appendChild(s);
})();