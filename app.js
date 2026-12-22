
/* ===== PASANG UI LIVE SENDIRI (buang yang lama, pasang yang betul) ===== */
(function(){
document.querySelectorAll('[id="liveM"],[id="callScreen"]').forEach(e=>e.remove());
const d=document.createElement('div');
d.innerHTML=`<div class="modal" id="liveM"><div class="sheet liveSheet">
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
<button id="callSend">➤</button></div></div>`;
while(d.firstChild)document.body.appendChild(d.firstChild);
})();
const db=supabase.createClient("https://nbjjrytdljdisikbuvsp.supabase.co","sb_publishable_LHty9lf29ec5E1c0Cd4TqA_5IlrNQeZ");
const YT_KEY='AIzaSyAPZ9fjV4TROL956XcsWVJEsDGWoPzyCYU';
const $=id=>document.getElementById(id);
const S={user:null,profiles:{},posts:[],likes:[],follows:[],msgs:[],hist:[],view:{t:'home'},mode:'foryou',q:''};
let tm;
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
function say(t){const e=$('toast');e.textContent=t;e.classList.add('show');clearTimeout(tm);tm=setTimeout(()=>e.classList.remove('show'),2500)}
const ago=d=>{const s=(Date.now()-new Date(d))/1000;return s<60?'baru':s<3600?Math.floor(s/60)+'m':s<86400?Math.floor(s/3600)+'j':Math.floor(s/86400)+'h'};
const prof=id=>S.profiles[id]||{username:'pengguna',name:'',bio:'',avatar_url:''};
const mine=()=>S.user?S.profiles[S.user.id]:null;
const isFollowing=id=>S.user&&S.follows.some(f=>f.follower_id===S.user.id&&f.following_id===id);
const openM=id=>$(id).classList.add('show');
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('.modal').classList.remove('show'));
const needLogin=()=>{say('Log masuk dahulu');openM('authM')};
function go(v){S.hist.push(S.view);S.view=v;render()}
function back(){S.view=S.hist.pop()||{t:'home'};render()}
function extra(u){try{const x=JSON.parse(u.bio||'');return x&&typeof x==='object'?x:{bio:u.bio||''}}catch(e){return{bio:u.bio||''}}}
function avatar(u,big){const i=document.createElement('img');i.className='av'+(big?' big':'');i.src=u.avatar_url||'https://api.dicebear.com/9.x/initials/svg?seed='+encodeURIComponent(u.username||'M');return i}
document.querySelectorAll('#nav [data-t]').forEach(b=>b.onclick=()=>{const t=b.dataset.t;
if(['profile','activity','chat'].includes(t)){if(!S.user)return needLogin();S.view=t==='profile'?{t:'profile',id:S.user.id}:{t}}else S.view={t};
S.hist=[];render()});
async function refreshUser(){const{data}=await db.auth.getSession();S.user=data.session?data.session.user:null;
$('me').textContent=S.user?'Log keluar':'Log masuk';await load();
if(S.user&&!mine()){await db.from('profiles').insert({id:S.user.id,username:S.user.email.split('@')[0]+'_'+Math.random().toString(36).slice(2,6)});await load()}}
async function auth(kind){$('authErr').textContent='Tunggu…';
const email=$('em').value.trim(),password=$('pw').value;
let r=kind==='login'?await db.auth.signInWithPassword({email,password}):await db.auth.signUp({email,password});
if(r.error)return $('authErr').textContent=lgMsg(r.error.message);
if(!r.data.session){r=await db.auth.signInWithPassword({email,password});if(r.error)return $('authErr').textContent=lgMsg(r.error.message)}
S.user=r.data.user;$('me').textContent='Log keluar';$('authM').classList.remove('show');say('Berjaya log masuk');await load();
if(!mine())refreshUser()}
if($('login'))$('login').onclick=()=>auth('login');if($('signup'))$('signup').onclick=()=>auth('signup');
function hentiBunyi(){try{if(laguAudio)laguAudio.pause()}catch(e){}try{radioAudio.pause();radioAudio.removeAttribute('src');radioAudio.load()}catch(e){}try{ytStop()}catch(e){}document.querySelectorAll('audio,video').forEach(m=>{try{m.pause()}catch(e){}})}
if($('me'))$('me').onclick=async()=>{hentiBunyi();if(!S.user)return openM('authM');try{await endCall()}catch(e){}await db.auth.signOut();S.user=null;$('me').textContent='Log masuk';S.hist=[];S.view={t:'home'};applyWall('');say('Telah log keluar');render()};

/* ===== SKRIN LOGIN BARU (guna auth() asal di atas) ===== */
function lgMsg(m){const B={'Invalid login credentials':'Emel atau kata laluan salah','Email not confirmed':'Sahkan emel anda dahulu, semak peti masuk','User already registered':'Emel ini sudah didaftar, cuba log masuk','Password should be at least 6 characters':'Kata laluan minimum 6 aksara'};return B[m]||m}
(function(){
const A=$('authM');if(!A)return;
const hl=document.querySelector('header .logo img');if(hl&&$('lgLogo'))$('lgLogo').src=hl.src;
let mode='login',keep=false;
const xb=A.querySelector('.lgX');if(xb)xb.remove(); /* wajib log masuk: tiada butang tutup */
const view=id=>A.querySelectorAll('.lgView').forEach(v=>v.classList.toggle('on',v.id===id));
const note=(t,ok)=>{$('authErr').textContent=t||'';$('authErr').classList.toggle('ok',!!ok)};
function setMode(m){mode=m;note('');
$('login').style.display=m==='login'?'':'none';$('signup').style.display=m==='signup'?'':'none';
$('lgForgot').style.display=m==='login'?'':'none';
$('pw').autocomplete=m==='login'?'current-password':'new-password';
$('lgSw').innerHTML=m==='login'?'Belum ada akaun? <a href="#" data-mode="signup">Daftar sekarang</a>':'Sudah ada akaun? <a href="#" data-mode="login">Log masuk</a>'}
A.addEventListener('click',e=>{
const g=e.target.closest('[data-lg]'),m=e.target.closest('[data-mode]');
if(g){e.preventDefault();const t=g.dataset.lg;if(t==='welcome')view('lgWelcome');else{setMode(t);view('lgForm')}}
if(m){e.preventDefault();setMode(m.dataset.mode)}});
A.addEventListener('keydown',e=>{if(e.key!=='Enter')return;
if(e.target.closest('#lgForm')){e.preventDefault();$(mode).click()}
else if(e.target.closest('#lgReset')){e.preventDefault();$('lgSaveNew').click()}});
$('lgEye').onclick=()=>{const p=$('pw'),h=p.type==='password';p.type=h?'text':'password';$('lgEye').textContent=h?'🙈':'👁️'};
new MutationObserver(()=>{
if(A.classList.contains('show')){if(keep)keep=false;else{setMode('login');view('lgWelcome')}}
else $('pw').value=''}).observe(A,{attributes:true,attributeFilter:['class']});
$('lgForgot').onclick=async e=>{e.preventDefault();
const email=$('em').value.trim();
if(!email)return note('Taip emel dulu, kemudian tekan Lupa kata laluan');
note('Tunggu…',1);
const{error}=await db.auth.resetPasswordForEmail(email,{redirectTo:location.href.split('#')[0]});
note(error?lgMsg(error.message):'Pautan set semula dihantar ke emel anda',!error)};
$('lgGoogle').onclick=async()=>{
const{error}=await db.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.href.split('#')[0]}});
if(error)note(lgMsg(error.message))};
db.auth.onAuthStateChange(ev=>{if(ev==='PASSWORD_RECOVERY'){keep=true;openM('authM');view('lgReset')}else if(ev==='SIGNED_OUT')openM('authM')});
$('lgSaveNew').onclick=async()=>{
const p=$('lgNewPw').value,out=$('lgResetErr');
if(p.length<6)return out.textContent='Kata laluan minimum 6 aksara';
out.textContent='Tunggu…';
const{error}=await db.auth.updateUser({password:p});
if(error)return out.textContent=lgMsg(error.message);
$('lgNewPw').value='';out.textContent='';A.classList.remove('show');say('Kata laluan dikemas kini');refreshUser()};
/* Buka terus skrin login kalau belum log masuk (wajib log masuk, tiada butang tutup) */
const pulang=/access_token|type=recovery|[?&]code=/.test(location.hash+location.search);
let tersimpan=false;try{tersimpan=Object.keys(localStorage).some(k=>/^sb-.*-auth-token$/.test(k))}catch(e){}
if(!tersimpan&&!pulang)openM('authM');
db.auth.getSession().then(({data})=>{if(!data.session&&!pulang&&!A.classList.contains('show'))openM('authM')});
setMode('login');
})();

async function load(){const req=[db.from('profiles').select('*'),db.from('posts').select('*').order('created_at',{ascending:false}).limit(500),db.from('likes').select('*'),db.from('follows').select('*')];
if(S.user)req.push(db.from('messages').select('*').order('created_at',{ascending:true}).limit(1000));
const[p,po,l,f,ms]=await Promise.all(req);
if(po.error){$('main').replaceChildren(el('div','empty',po.error.message));return}
S.profiles={};(p.data||[]).forEach(x=>S.profiles[x.id]=x);
S.posts=po.data||[];S.likes=l.data||[];S.follows=f.data||[];S.msgs=ms&&ms.data?ms.data:[];
if(S.user&&mine()){applyWall(mine().wallpaper_url||'');const xx=extra(mine());if(xx.location||xx.dob||xx.bio){mine().bio='{}';db.from('profiles').update({bio:'{}'}).eq('id',S.user.id).then(()=>{})}}render()}
function live(){const a=document.activeElement;if(a&&['TEXTAREA','INPUT'].includes(a.tagName)&&a.value)return;load()}
db.channel('live1').on('postgres_changes',{event:'*',schema:'public',table:'posts'},live)
.on('postgres_changes',{event:'*',schema:'public',table:'likes'},live)
.on('postgres_changes',{event:'*',schema:'public',table:'follows'},live)
.on('postgres_changes',{event:'*',schema:'public',table:'profiles'},live).subscribe();
setInterval(()=>{if(['chat','dm'].includes(S.view.t))live()},4000);
const B2C={};
async function b2Call(body){const{data,error}=await db.functions.invoke('b2-upload',{body});if(error)throw error;return data}
async function b2Url(v){if(!v||!v.startsWith('b2:'))return v;const k=v.slice(3);if(!B2C[k])B2C[k]=(await b2Call({action:'get',key:k})).url;return B2C[k]}

async function uploadBesar(file,nama){
const mula=await b2Call({action:'multi-start',filename:nama});
const key=mula.key,uploadId=mula.uploadId,saiz=10*1024*1024,parts=[];
const jumlah=Math.ceil(file.size/saiz);
for(let i=0;i<jumlah;i++){
say('Upload Backblaze… bahagian '+(i+1)+'/'+jumlah);
const p=await b2Call({action:'multi-part',key,uploadId,partNumber:i+1});
const r=await fetch(p.url,{method:'PUT',body:file.slice(i*saiz,(i+1)*saiz)});
if(!r.ok)throw new Error('Bahagian '+(i+1)+' tolak '+r.status);
const etag=r.headers.get('etag')||r.headers.get('ETag');
if(!etag)throw new Error('ETag tak nampak, CORS');
parts.push({partNumber:i+1,etag});}
await b2Call({action:'multi-complete',key,uploadId,parts});
return 'b2:'+key}

async function uploadFile(file){if(file.size>500*1024*1024){say('Fail lebih 500MB');return null}
for(let cuba=1;cuba<=3;cuba++){try{say('Upload Backblaze… cuba '+cuba);
const namaSelamat=Date.now()+'_'+file.name.replace(/[^a-zA-Z0-9._-]/g,'_');
if(file.size>20*1024*1024)return await uploadBesar(file,namaSelamat);
const{data:d,error:fe}=await db.functions.invoke('b2-upload',{body:file,headers:{'x-filename':namaSelamat}});
if(fe){let m=fe.message;try{const j=await fe.context.json();if(j.error)m=j.error}catch(_){}throw new Error(m)}if(!d||!d.key)throw new Error((d&&d.error)||'B2 tak bagi key');return 'b2:'+d.key}catch(e){if(cuba<3)await new Promise(r=>setTimeout(r,1200));else window._b2err=e.message||'Failed to fetch'}}
try{say('B2 gagal: '+window._b2err);await new Promise(r=>setTimeout(r,4000));say('Cuba Supabase…');const ext=(file.name.split('.').pop()||'bin').toLowerCase(),path=S.user.id+'/'+Date.now()+'.'+ext;
const{error}=await db.storage.from('media').upload(path,file);if(error)throw error;
return db.storage.from('media').getPublicUrl(path).data.publicUrl}catch(e){say('Upload gagal dua-dua: '+(e.message||e));return null}}

const LAGU=[1,2,3,4,5,6,7,8,9,10].map(i=>({name:['Chill Vibes','Happy Day','Night Drive','Love Song','Party Beat','Sad Piano','Rock Energy','Morning','Dream','Dance'][i-1]+' - MyChat',url:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-'+i+'.mp3'}));
let laguAudio=null,laguBtn=null;
function mainLagu(url,btn){if(laguAudio&&laguBtn===btn&&!laguAudio.paused){laguAudio.pause();btn.textContent=btn.textContent.replace('⏸','🎵');return}
 if(laguAudio)laguAudio.pause();if(laguBtn)laguBtn.textContent=laguBtn.textContent.replace('⏸','🎵');
 b2Url(url).then(u=>{laguAudio=new Audio(u);laguAudio.loop=true;laguBtn=btn;laguAudio.play();btn.textContent=btn.textContent.replace('🎵','⏸')}).catch(()=>say('Lagu tak boleh main'))}

let laguSentuh=false;document.addEventListener('pointerdown',()=>{laguSentuh=true;document.querySelectorAll('video.media').forEach(v=>{if(!v.paused)v.muted=false})},{once:true});
const laguObs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>0.6){if(laguSentuh&&S.user&&!$('authM').classList.contains('show')&&laguBtn!==e.target)mainLagu(e.target.dataset.laguUrl,e.target)}else if(laguBtn===e.target&&laguAudio&&!laguAudio.paused){laguAudio.pause();e.target.textContent=e.target.textContent.replace('⏸','🎵');laguBtn=null}})},{threshold:[0,0.6,1]});
function pilihLagu(onPick){const lama=document.getElementById('laguModal');if(lama)lama.remove();
 const m=el('div','laguModal');m.id='laguModal';const box=el('div','laguBox');
 box.append(el('h2','','🎵 Pilih Lagu'));
 const cari=document.createElement('input');cari.placeholder='Cari lagu…';cari.className='laguCari';box.append(cari);
 const list=el('div','laguList');box.append(list);
 function baris(x){const r=el('div','laguRow'),play=el('button','laguPlay','▶'),nm=el('div','laguName',x.name),use=el('button','cta sm','Guna');
  if(x.img){const im=document.createElement('img');im.src=x.img;im.style.cssText='width:44px;height:44px;border-radius:10px;object-fit:cover';r.append(im)}
  play.onclick=()=>mainLagu(x.url,play);use.onclick=()=>{if(laguAudio)laguAudio.pause();onPick(x);m.remove()};
  r.append(play,nm,use);list.append(r)}
 function lukis(q=''){list.replaceChildren();LAGU.filter(x=>x.name.toLowerCase().includes(q.toLowerCase())).forEach(baris)}
 let timer=null;
 async function cariLagu(q){if(q.trim().length<2){lukis(q);return}
  list.replaceChildren(el('div','laguName','Mencari lagu…'));
  try{const r=await fetch('https://itunes.apple.com/search?term='+encodeURIComponent(q)+'&media=music&entity=song&limit=25');
   const j=await r.json();list.replaceChildren();
   const hasil=(j.results||[]).filter(x=>x.previewUrl);
   if(!hasil.length)return list.append(el('div','laguName','Tak jumpa lagu tu'));
   hasil.forEach(x=>baris({name:x.trackName+' - '+x.artistName,url:x.previewUrl,img:x.artworkUrl100}));
  }catch(e){list.replaceChildren(el('div','laguName','Search gagal, cuba lagi'))}}
 lukis();cari.placeholder='Cari lagu sebenar… contoh Bruno Mars';
 cari.oninput=()=>{clearTimeout(timer);timer=setTimeout(()=>cariLagu(cari.value),600)};
 const up=document.createElement('input');up.type='file';up.accept='audio/*';up.style.display='none';
 const upBtn=el('button','pick','⬆ Upload lagu sendiri MP3');upBtn.onclick=()=>up.click();
 up.onchange=async()=>{if(!up.files[0])return;upBtn.textContent='Upload lagu…';const u=await uploadFile(up.files[0]);
  if(u){onPick({name:up.files[0].name.replace(/\.[^.]+$/,''),url:u});m.remove()}else upBtn.textContent='⬆ Upload lagu sendiri MP3'};
 const tutup=el('button','pick','Tutup');tutup.onclick=()=>{if(laguAudio)laguAudio.pause();m.remove()};
 box.append(up,upBtn,tutup);m.append(box);m.onclick=e=>{if(e.target===m)m.remove()};document.body.append(m)}
const stLagu=document.createElement('style');stLagu.textContent=`.box .row{flex-wrap:nowrap;gap:6px}.box .row button{white-space:nowrap;padding:7px 9px;font-size:12px;flex:0 1 auto;min-width:0}.box .row .cta{margin-left:auto;padding:7px 14px}video.prev,video.media{pointer-events:auto!important}.laguModal{position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:9999;display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box}.laguBox{background:rgba(20,20,30,.95);backdrop-filter:blur(16px);color:#fff;width:100%;max-width:520px;height:min(92dvh,760px);overflow:hidden;border-radius:22px;padding:16px;box-sizing:border-box;display:flex;flex-direction:column;gap:10px}.laguCari{padding:12px;border-radius:14px;border:0;font-size:16px}.laguList{flex:1;overflow-y:auto;min-height:0}.laguRow{display:flex;align-items:center;gap:10px;padding:10px;background:rgba(255,255,255,.08);border-radius:16px;margin-bottom:8px}.laguName{flex:1;font-size:14px}.laguPlay{width:42px;height:42px;border-radius:50%;border:0;background:#fe2c55;color:#fff;font-size:16px}.laguBar{margin-top:8px;background:rgba(0,0,0,.35);color:#fff;border:0;border-radius:999px;padding:8px 12px;font-size:13px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.laguPilih{font-size:13px;color:#fff;background:rgba(254,44,85,.85);border-radius:999px;padding:8px 12px;margin-top:8px;display:block;text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}`;
document.head.append(stLagu);

async function sendPost(content,parent,file,lagu){let media_url='',media_type='';
if(file){say('Upload…');media_url=await uploadFile(file);if(!media_url)return false;media_type=file.type.startsWith('video')?'video':'image'}
let isi=content.trim()||' ';if(lagu)isi+='\n[[LAGU:'+encodeURIComponent(lagu.name)+'|'+encodeURIComponent(lagu.url)+']]';const{error}=await db.from('posts').insert({user_id:S.user.id,content:isi,parent_id:parent||null,media_url,media_type});
if(error){say(error.message);return false}return true}
async function toggleLike(id){if(!S.user)return needLogin();const liked=S.likes.some(x=>x.post_id===id&&x.user_id===S.user.id);
const r=liked?await db.from('likes').delete().eq('post_id',id).eq('user_id',S.user.id):await db.from('likes').insert({post_id:id,user_id:S.user.id});
r.error?say(r.error.message):load()}
async function toggleFollow(id){if(!S.user)return needLogin();
const r=isFollowing(id)?await db.from('follows').delete().eq('follower_id',S.user.id).eq('following_id',id):await db.from('follows').insert({follower_id:S.user.id,following_id:id});
r.error?say(r.error.message):load()}
async function removePost(id){if(!confirm('Padam siaran ini?'))return;const{error}=await db.from('posts').delete().eq('id',id);
if(error)return say(error.message);if(S.view.t==='thread'&&S.view.id===id)back();else load();say('Dipadam')}

const vidObs=new IntersectionObserver(es=>{es.forEach(e=>{const m=e.target;if(e.isIntersecting&&e.intersectionRatio>0.6){if(S.user&&!$('authM').classList.contains('show')){document.querySelectorAll('video.media').forEach(v=>{if(v!==m)v.pause()});m.muted=!laguSentuh;m.play().catch(()=>{m.muted=true;m.play().catch(()=>{})})}}else m.pause()})},{threshold:[0,0.6,1]});
function balutVideo(m,auto){const w=el('div');w.style.cssText='position:relative;display:block';m.muted=true;m.addEventListener('click',()=>{laguSentuh=true;if(m.paused){m.muted=false;m.play().catch(()=>{})}else if(m.muted)m.muted=false;else m.pause()});w.append(m);if(auto){m.loop=true;setTimeout(()=>vidObs.observe(m),50)}return w}
function composer(ph,parent,onDone){const b=el('div','box'),t=document.createElement('textarea');t.placeholder=ph;t.maxLength=500;
let chosen=null,chosenLagu=null;const prev=el('div'),row=el('div','row'),n=el('span','','0/500'),btn=el('button','cta',parent?'Balas':'Siar');btn.disabled=true;
function pick(label,accept){const f=document.createElement('input');f.type='file';f.accept=accept;f.style.display='none';
const p=el('button','pick',label);p.onclick=()=>{if(!S.user)return needLogin();f.click()};
f.onchange=()=>{if(!f.files[0])return;chosen=f.files[0];prev.replaceChildren(el('div','','✓ '+chosen.name.slice(0,28)));
const m=document.createElement(chosen.type.startsWith('video')?'video':'img');m.className='prev';m.src=URL.createObjectURL(chosen);if(m.tagName==='VIDEO'){m.controls=true;m.playsInline=true;m.preload='metadata'}prev.append(m.tagName==='VIDEO'?balutVideo(m):m);btn.disabled=false};
b.append(f);return p}
t.oninput=()=>{n.textContent=t.value.length+'/500';btn.disabled=!t.value.trim()&&!chosen&&!chosenLagu};
btn.onclick=async()=>{if(!S.user)return needLogin();btn.disabled=true;btn.textContent='Tunggu…';
if(await sendPost(t.value,parent,chosen,chosenLagu)){t.value='';chosen=null;chosenLagu=null;prev.replaceChildren();n.textContent='0/500';if(onDone)onDone();load()}
btn.textContent=parent?'Balas':'Siar';btn.disabled=false};
const laguB=el('button','pick','🎵 Lagu');laguB.onclick=()=>{if(!S.user)return needLogin();pilihLagu(x=>{chosenLagu=x;btn.disabled=false;let s=b.querySelector('.laguPilih');if(!s){s=el('div','laguPilih');b.append(s)}s.textContent='🎵 '+x.name+'  ✕';s.onclick=()=>{chosenLagu=null;s.remove()}})};row.append(pick('🖼 Gambar','image/*'),pick('🎥 Video','video/*'),laguB,n,btn);b.append(t,prev,row);return b}
function card(p,sub){const c=el('div','post'+(sub?' sub':'')),a=prof(p.user_id),who=el('div','who'),nm=el('b','',a.name||a.username);
nm.onclick=e=>{e.stopPropagation();go({t:'profile',id:p.user_id})};
who.append(avatar(a),nm,el('span','','@'+a.username+' · '+ago(p.created_at)));c.append(who);
let isiP=p.content,laguP=null;const mm=isiP.match(/\[\[LAGU:([^|]+)\|([^\]]+)\]\]/);if(mm){laguP={name:decodeURIComponent(mm[1]),url:decodeURIComponent(mm[2])};isiP=isiP.replace(mm[0],'').trim()}if(isiP.trim())c.append(el('div','txt',isiP));
if(p.media_url){const m=document.createElement(p.media_type==='video'?'video':'img');if(p.media_type==='video'){m.controls=true;m.playsInline=true;m.preload='metadata'}
m.className='media';b2Url(p.media_url).then(u=>{m.src=u;if(p.media_type==='video')m.load()}).catch(()=>{if(!p.media_url.startsWith('b2:'))m.src=p.media_url});m.onclick=e=>e.stopPropagation();c.append(p.media_type==='video'?balutVideo(m,true):m)}
if(laguP){const lb2=el('button','laguBar','🎵 '+laguP.name);lb2.dataset.laguUrl=laguP.url;lb2.onclick=e=>{e.stopPropagation();laguSentuh=true;mainLagu(laguP.url,lb2)};c.append(lb2);setTimeout(()=>laguObs.observe(lb2),50)}const acts=el('div','acts'),cnt=S.likes.filter(x=>x.post_id===p.id).length,liked=S.user&&S.likes.some(x=>x.post_id===p.id&&x.user_id===S.user.id);
const lb=el('button',liked?'on':'',(liked?'♥ ':'♡ ')+cnt);lb.onclick=e=>{e.stopPropagation();toggleLike(p.id)};acts.append(lb);
if(!sub)acts.append(el('button','','💬 '+S.posts.filter(x=>x.parent_id===p.id).length));
const sv=el('button','','🔖 Simpan');sv.onclick=e=>{e.stopPropagation();let a=[];try{a=JSON.parse(localStorage.getItem('mychat_saves')||'[]')}catch(_){}a=a.includes(p.id)?a.filter(x=>x!==p.id):[p.id,...a];localStorage.setItem('mychat_saves',JSON.stringify(a));say(a.includes(p.id)?'Disimpan dalam profil':'Dibuang dari simpanan')};acts.append(sv);
if(S.user&&S.user.id===p.user_id){const d=el('button','','Padam');d.onclick=e=>{e.stopPropagation();removePost(p.id)};acts.append(d)}
c.append(acts);if(!sub)c.onclick=()=>go({t:'thread',id:p.id});return c}
function userRow(u){const r=el('div','user'),l=el('div','l'),d=el('div');
d.append(el('b','',u.name||u.username),el('small','','@'+u.username));l.append(avatar(u),d);
l.onclick=()=>go({t:'profile',id:u.id});r.append(l);
if(!S.user||S.user.id!==u.id){const f=isFollowing(u.id),b=el('button',f?'pill':'cta sm',f?'Mengikuti':'Ikut');b.onclick=()=>toggleFollow(u.id);r.append(b)}return r}
const empty=t=>el('div','empty',t);
function render(){if(S.view.t!=='youtube')ytKeKecil();const m=$('main');m.replaceChildren();
document.querySelectorAll('#nav [data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===S.view.t));
const v=S.view;({home:()=>home(m),thread:()=>thread(m,v.id),search:()=>search(m),youtube:()=>ytDesk(m),activity:()=>activity(m),chat:()=>chat(m),dm:()=>dm(m,v.id),profile:()=>profile(m,v.id)}[v.t]||(()=>home(m)))()}
function home(m){const tabs=el('div','tabs');
[['foryou','Untuk Anda'],['following','Mengikuti']].forEach(([k,l])=>{const b=el('button',S.mode===k?'on':'',l);b.onclick=()=>{S.mode=k;render()};tabs.append(b)});
S.mode='foryou';
const ft=el('button','feedToggle','▼ ▲');
ft.onclick=()=>{S.feedShow=S.feedShow===false;render()};m.append(ft);
if(S.feedShow===false)return;
let list=S.posts.filter(x=>!x.parent_id);
if(S.mode==='following'){if(!S.user)return m.append(empty('Log masuk dahulu'));list=list.filter(x=>x.user_id===S.user.id||isFollowing(x.user_id))}
if(!list.length)return m.append(empty('Belum ada siaran'));list.forEach(p=>m.append(card(p,false)))}
function thread(m,id){const bk=el('button','back','← Kembali');bk.onclick=back;m.append(bk);
const p=S.posts.find(x=>x.id===id);if(!p)return m.append(empty('Siaran dipadam'));
m.append(card(p,true),composer('Tulis balasan…',p.id));
S.posts.filter(x=>x.parent_id===p.id).reverse().forEach(r=>m.append(card(r,false)))}
function ytDesk(m){
const yb=el('div','ytDesk');
const yhead=el('div','ytHead'),ylogo=el('b','ytLogo','▶ YouTube'),yi=document.createElement('input');
yi.placeholder='Cari';yi.className='ytSearch';const ybtn=el('button','ytGo','🔍');
yhead.append(ylogo,yi,ybtn);
const ychips=el('div','ytChips');
const yplay=el('div','ytPlay');yplay.id='ytPlayBox';
const ynow=el('div','ytNow');ynow.id='ytNow';
const ybar=el('div','ytBar');
const bNext=el('button','ytChip','⏭ Seterusnya');bNext.onclick=()=>ytMain(ytIdx+1);
const bStop=el('button','ytChip','⏹ Berhenti');bStop.onclick=ytStop;
ybar.append(bNext,bStop);
const yres=el('div','ytGrid3');
async function ytCari(q){if(!q)return;yi.value=q;
yres.replaceChildren(el('div','empty','Mencari…'));
try{const r=await fetch('https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=18&regionCode=MY&q='+encodeURIComponent(q)+'&key='+YT_KEY);
const d=await r.json();yres.replaceChildren();
if(d.error)return yres.append(el('div','empty',d.error.message));
ytList=d.items||[];ytList.forEach((v,idx)=>{const c=el('button','ytCard3'),im=document.createElement('img');
im.src=v.snippet.thumbnails.medium.url;
c.append(im,el('b','',v.snippet.title),el('small','',v.snippet.channelTitle));
c.onclick=()=>ytMain(idx);yres.append(c)});
if(ytList.length&&!ytPlayer){ytIdx=0;const v=ytList[0];ynow.replaceChildren(el('b','',v.snippet.title),el('small','',v.snippet.channelTitle));ytKeBesar(yplay)}
if(!yres.children.length)yres.append(el('div','empty','Tiada video jumpa'))}
catch(e){yres.replaceChildren(el('div','empty','YouTube gagal: '+e.message))}}
['Semua','Muzik','Campuran','Permainan','Berita','Sukan','Filem','Lagu Melayu','Kartun'].forEach((n,idx)=>{
const ch=el('button','ytChip'+(idx?'':' on'),n);
ch.onclick=()=>{ychips.querySelectorAll('.ytChip').forEach(x=>x.classList.remove('on'));ch.classList.add('on');
ytCari(n==='Semua'?'video popular malaysia':n)};ychips.append(ch)});
ybtn.onclick=()=>ytCari(yi.value.trim());
yi.onkeydown=e=>{if(e.key==='Enter')ybtn.onclick()};
yb.append(yhead,ychips,yplay,ynow,ybar,yres);m.append(yb);ytKeBesar(yplay);if(!ytList.length)ytCari('lagu melayu popular')}
function search(m){
const b=el('div','box'),i=document.createElement('input');i.placeholder='Cari nama pengguna';i.value=S.q;b.append(i);m.append(b);
const res=el('div');m.append(res);const fill=()=>{res.replaceChildren();const q=S.q.toLowerCase();
const list=Object.values(S.profiles).filter(u=>!q||u.username.toLowerCase().includes(q)||(u.name||'').toLowerCase().includes(q));
if(!list.length)res.append(empty('Tiada hasil'));list.forEach(u=>res.append(userRow(u)))};
i.oninput=()=>{S.q=i.value;fill()};fill()}
function activity(m){const items=[],me=S.user.id;
S.likes.forEach(l=>{const p=S.posts.find(x=>x.id===l.post_id);if(p&&p.user_id===me&&l.user_id!==me)items.push({at:l.created_at,u:l.user_id,txt:'menyukai siaran anda',snip:p.content,go:{t:'thread',id:p.id}})});
S.posts.forEach(r=>{const p=r.parent_id&&S.posts.find(x=>x.id===r.parent_id);if(p&&p.user_id===me&&r.user_id!==me)items.push({at:r.created_at,u:r.user_id,txt:'membalas siaran anda',snip:r.content,go:{t:'thread',id:p.id}})});
S.follows.forEach(f=>{if(f.following_id===me)items.push({at:f.created_at,u:f.follower_id,txt:'mula mengikuti anda',go:{t:'profile',id:f.follower_id}})});
items.sort((a,b)=>new Date(b.at)-new Date(a.at));if(!items.length)return m.append(empty('Belum ada aktiviti'));
items.forEach(it=>{const a=el('div','act','@'+prof(it.u).username+' '+it.txt+' · '+ago(it.at));
if(it.snip)a.append(el('small','',it.snip.slice(0,100)));a.onclick=()=>go(it.go);m.append(a)})}
function chat(m){m.append(el('div','box','Pilih orang untuk chat'));
const others=Object.values(S.profiles).filter(u=>u.id!==S.user.id);if(!others.length)return m.append(empty('Belum ada orang lain'));
others.forEach(u=>{const r=userRow(u),last=[...S.msgs].reverse().find(x=>x.sender_id===u.id||x.receiver_id===u.id);
if(last)r.querySelector('small').textContent=last.content.slice(0,40);
const b=el('button','cta sm','Chat');b.onclick=()=>go({t:'dm',id:u.id});r.append(b);m.append(r)})}
function dm(m,id){const u=prof(id),bk=el('button','back','← @'+u.username);bk.onclick=back;m.append(bk);
const box=el('div','chatbox');
S.msgs.filter(x=>(x.sender_id===S.user.id&&x.receiver_id===id)||(x.sender_id===id&&x.receiver_id===S.user.id)).forEach(x=>{
const b=el('div','bub'+(x.sender_id===S.user.id?' me':''),x.content);b.append(el('small','',ago(x.created_at)));box.append(b)});
m.append(box);const bar=el('div','sendbar'),i=document.createElement('input');i.placeholder='Tulis mesej…';
const btn=el('button','cta','Hantar'),send=async()=>{const text=i.value.trim();if(!text)return;btn.disabled=true;
const{error}=await db.from('messages').insert({sender_id:S.user.id,receiver_id:id,content:text});
btn.disabled=false;if(error)return say(error.message);i.value='';load()};
btn.onclick=send;i.onkeydown=e=>{if(e.key==='Enter')send()};bar.append(i,btn);m.append(bar)}
function profile(m,id){
const u=S.profiles[id];if(!u)return m.append(empty('Profil tidak dijumpai'));
const x=extra(u),h=el('div','prof');
if(u.profile_wallpaper_url){h.style.backgroundSize='cover';h.style.backgroundPosition='center';b2Url(u.profile_wallpaper_url).then(uu=>h.style.backgroundImage='linear-gradient(rgba(10,10,30,.35),rgba(10,10,30,.35)),url("'+uu+'")').catch(()=>{})}
const avw=el('div','avWrap');avw.append(avatar(u,true));
h.append(avw,el('div','online','● Online'),el('div','profName',u.name||u.username),el('div','profUser','@'+u.username));
const myPosts=S.posts.filter(p=>p.user_id===id&&!p.parent_id);
const btns=el('div','btns');
if(S.user&&S.user.id===id){const e=el('button','pill','✎ Ubah profil');
e.onclick=()=>{$('eUser').value=u.username;$('eName').value=u.name||'';$('editErr').textContent='';openM('editM')};
const pl=el('button','avPlus','+');pl.onclick=()=>e.click();avw.append(pl);
const k=el('button','pill','⇪ Kongsi profil');k.onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(location.href);say('Link profil disalin')};btns.append(e,k)}
else{const f=isFollowing(id),b=el('button',f?'pill':'cta sm',f?'Mengikuti':'Ikut');b.onclick=()=>toggleFollow(id);btns.append(b);
if(S.user){const c=el('button','pill','Chat');c.onclick=()=>go({t:'dm',id});btns.append(c)}}
h.append(btns);
const suka=S.likes.filter(l=>myPosts.some(p=>p.id===l.post_id)).length;
const stats=el('div','profStats');
[[S.follows.filter(f=>f.follower_id===id).length,'Mengikuti'],[S.follows.filter(f=>f.following_id===id).length,'Pengikut'],[suka,'Suka']].forEach(([n,l])=>{const d=el('div');d.append(el('b','',String(n)),el('span','',l));stats.append(d)});
h.append(stats);
m.append(h);
let saved=[];try{saved=JSON.parse(localStorage.getItem('mychat_saves')||'[]')}catch(_){}
const sets={siaran:myPosts,simpan:S.posts.filter(p=>saved.includes(p.id)),like:S.posts.filter(p=>S.user&&S.likes.some(l=>l.post_id===p.id&&l.user_id===S.user.id)),private:[]};
const tabs=el('div','profTabs'),grid=el('div','profGrid');
function lukisGrid(k){tabs.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));grid.replaceChildren();
const list=sets[k];if(k==='private')return grid.append(empty('🔒 Private kosong'));
if(!list.length)return grid.append(empty(k==='simpan'?'Belum ada simpanan. Tekan 🔖 Simpan dekat post.':k==='like'?'Belum ada Like':'Belum ada siaran'));
list.forEach(p=>{const gi=el('div','gi');gi.onclick=()=>go({t:'thread',id:p.id});
if(p.media_url){const mm=document.createElement(p.media_type==='video'?'video':'img');mm.muted=true;mm.playsInline=true;b2Url(p.media_url).then(uu=>mm.src=uu).catch(()=>{});gi.append(mm,el('span','',p.media_type==='video'?'▶':'🖼'))}
else gi.append(el('span','',(p.content||'').slice(0,40)));
grid.append(gi)})}
[['siaran','▦ Siaran'],['simpan','🔖 Simpan'],['like','♡ Like'],['private','🔒 Private']].forEach(([k,l])=>{const b=el('button','',l);b.dataset.k=k;b.onclick=()=>lukisGrid(k);tabs.append(b)});
m.append(tabs,grid);lukisGrid('siaran')}
if($('saveProf'))$('saveProf').onclick=async()=>{const username=$('eUser').value.trim().toLowerCase();
if(!/^[a-z0-9_.]{3,20}$/.test(username))return $('editErr').textContent='Nama pengguna: 3-20 huruf kecil, nombor, _ atau .';
$('editErr').textContent='Menyimpan…';
const upd={id:S.user.id,username,name:$('eName').value.trim(),
bio:'{}'};
const file=$('eAvatar').files[0];
if(file){try{const bmp=await createImageBitmap(file),c=document.createElement('canvas'),s=Math.min(400/bmp.width,400/bmp.height,1);
c.width=bmp.width*s;c.height=bmp.height*s;c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);
upd.avatar_url=c.toDataURL('image/jpeg',0.8)}catch(e){return $('editErr').textContent='Gambar tak boleh baca'}}
if(window.pickedPWall)upd.profile_wallpaper_url=window.pickedPWall;
const wfile=$('eWall').files[0];
if(wfile&&!window.pickedPWall){try{$('editErr').textContent='Menyimpan wallpaper profil…';const bmp=await createImageBitmap(wfile),c=document.createElement('canvas'),s=Math.min(900/bmp.width,900/bmp.height,1);c.width=bmp.width*s;c.height=bmp.height*s;c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);upd.profile_wallpaper_url=c.toDataURL('image/jpeg',0.75)}catch(e){return $('editErr').textContent='Wallpaper profil gagal baca gambar'}}
const{error}=await db.from('profiles').upsert(upd,{onConflict:'id'});
if(error)return $('editErr').textContent=error.code==='23505'?'Nama pengguna sudah digunakan':error.message;
$('eAvatar').value='';$('eWall').value='';window.pickedPWall='';$('editM').classList.remove('show');say('Profil disimpan');load()};
if($('plus'))$('plus').onclick=()=>{if(!S.user)return needLogin();const box=$('postBox');
box.replaceChildren(el('h2','','Siaran baharu'));
const c=composer('Apa yang sedang berlaku?',null,()=>$('postM').classList.remove('show'));
const x=el('button','ghost','Batal');x.onclick=()=>$('postM').classList.remove('show');
box.append(c,x);openM('postM')};
const WALLS=['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=80','https://images.unsplash.com/photo-1519046904884-53103b34b206?w=900&q=80','https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=900&q=80','https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=900&q=80','https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900&q=80','https://images.unsplash.com/photo-1519681393784-d120267933ba?w=900&q=80'];
async function applyWall(url){const u=await b2Url(url||'').catch(()=> '');document.body.style.backgroundImage=u?'linear-gradient(rgba(10,10,30,.35),rgba(10,10,30,.35)),url("'+u+'")':''}
async function setWall(url){if(!S.user)return needLogin();applyWall(url);$('wallM').classList.remove('show');
const{error}=await db.from('profiles').update({wallpaper_url:url||''}).eq('id',S.user.id);
if(error)return say(error.message);if(mine())mine().wallpaper_url=url||'';say('Wallpaper disimpan')}
WALLS.push('https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=900&q=80','https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=900&q=80','https://images.unsplash.com/photo-1514565131-fce0801e5785?w=900&q=80','https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=900&q=80','https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=900&q=80','https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=900&q=80','https://images.unsplash.com/photo-1493514789931-586cb221d7a7?w=900&q=80','https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80','https://images.unsplash.com/photo-1538370965046-79c0d6907d47?w=900&q=80');
WALLS.forEach(u=>{const i=document.createElement('img');i.src=u;i.onclick=()=>setWall(u);if($('walls'))$('walls').append(i);
const j=document.createElement('img');j.src=u;j.onclick=()=>{window.pickedPWall=u;if($('eWall'))$('eWall').value='';
document.querySelectorAll('#pwalls img').forEach(x=>x.style.outline='');j.style.outline='3px solid #e021c8';
$('editErr').textContent='Wallpaper profil dipilih. Tekan Simpan.'};if($('pwalls'))$('pwalls').append(j)});
if($('wallBtn'))$('wallBtn').onclick=()=>S.user?openM('wallM'):needLogin();
if($('wallUse'))$('wallUse').onclick=()=>{const u=$('wallLink').value.trim();if(u)setWall(u)};
if($('wallReset'))$('wallReset').onclick=()=>setWall('');
if($('wallFile'))$('wallFile').onchange=async()=>{const f=$('wallFile').files[0];if(!f||!S.user)return needLogin();
say('Upload wallpaper…');const url=await uploadFile(f);if(url)setWall(url)};
const RADIOS=[
{name:'Sinar FM',q:'sinar',logo:'https://i.ibb.co/PGJ5mbjc/Sinar-FM.png',url:'https://stream.rcs.revma.com/azatk0tbv4uvv'},
{name:'Suria FM',q:'suria',logo:'https://i.ibb.co/vFDYQyD/Suria-FM.png',url:''},
{name:'Era FM',q:'era',logo:'https://i.ibb.co/4Zjg6HVp/Era-FM.png',url:''},
{name:'Hot FM',q:'hot',logo:'https://i.ibb.co/1YSgVKgQ/Hot-FM.png',url:''},
{name:'Klasik Nasional',q:'klasik',logo:'https://i.ibb.co/7tkMbQDX/Klasik-Nasional.png',url:''},
{name:'Nasional FM',q:'nasional',logo:'https://i.ibb.co/HT22Mbdy/Nasional-FM-ganti-KLfm.png',url:'https://playerservices.streamtheworld.com/api/livestream-redirect/NASIONAL_FM.mp3'}];
const radioAudio=new Audio();radioAudio.preload='none';
async function radioUrl(r){if(r.url)return r.url;
for(const host of['de1','de2','nl1','at1']){try{
const res=await fetch('https://'+host+'.api.radio-browser.info/json/stations/search?name='+r.q+'&country=Malaysia&hidebroken=true&order=clickcount&reverse=true&limit=30');
const hit=(await res.json()).find(x=>x.name.toLowerCase().includes(r.q)&&(x.url_resolved||x.url));
if(hit)return r.url=hit.url_resolved||hit.url}catch(e){}}return ''}
RADIOS.forEach(r=>{const b=document.createElement('button');b.innerHTML='<img src="'+r.logo+'" alt="">'+r.name;
b.onclick=async()=>{document.querySelectorAll('.radios button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
$('radioNow').textContent='Cari siaran '+r.name+'…';const u=await radioUrl(r);
if(!u)return $('radioNow').textContent=r.name+' tak jumpa siaran';radioAudio.src=u;
try{await radioAudio.play();$('radioNow').textContent='▶ '+r.name}catch(e){$('radioNow').textContent=r.name+' tak boleh main'}};
$('radios').append(b)});
if($('radioBtn'))$('radioBtn').onclick=()=>openM('radioM');
if($('radioStop'))$('radioStop').onclick=()=>{radioAudio.pause();radioAudio.removeAttribute('src');radioAudio.load();$('radioNow').textContent='Berhenti'};
let anonId='awam-'+Math.random().toString(36).slice(2,10);
const myId=()=>S.user?S.user.id:anonId;
const myName=()=>S.user?(prof(S.user.id).name||prof(S.user.id).username):'Awam';

/* ===== LIVE (dari code asal, kemas + awam boleh tengok) ===== */
let cPeer=null,cStream=null,cRoom='',cChan=null,cHost=false,myLive=null,curLive=null,cBusy=false,myPeerId='',cViewer='',cCall=null,sesi=0,wl=null;const blocked=new Set();
const PEER_OPT={config:{iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:global.stun.twilio.com:3478'},
{urls:['turn:openrelay.metered.ca:80','turn:openrelay.metered.ca:443','turn:openrelay.metered.ca:443?transport=tcp'],username:'openrelayproject',credential:'openrelayproject'}]}};
async function wakeOn(){try{if(!navigator.wakeLock||wl)return;wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null})}catch(e){wl=null}}
function wakeOff(){try{if(wl)wl.release()}catch(e){}wl=null}
document.addEventListener('visibilitychange',()=>{const cs=$('callScreen');if(document.visibilityState==='visible'&&cs&&cs.classList.contains('show'))wakeOn()});
function openCall(name,stream,muted){
const v=$('callVideo');$('callName').textContent=name;
v.muted=muted;v.playsInline=true;v.autoplay=true;
if(v.srcObject!==stream)v.srcObject=stream;
$('callScreen').classList.add('show');wakeOn();
v.onloadedmetadata=()=>v.play().catch(()=>{});
v.play().catch(()=>{if(!stream)return;say('Tekan skrin untuk mula');$('callScreen').addEventListener('click',()=>v.play().catch(()=>{}),{once:true})})}
function addSmall(stream,name){
const d=el('div','callSmall'),v=document.createElement('video');
v.autoplay=true;v.playsInline=true;v.muted=true;v.srcObject=stream;
d.append(v,el('span','',name));$('callTop').append(d);v.play().catch(()=>{})}
function addMsg(name,text){
const d=el('div','callMsg');d.textContent=name+': '+text;
$('callMsgs').append(d);$('callMsgs').scrollTop=99999}
async function loadLives(){
const{data,error}=await db.from('lives').select('*').eq('is_live',true).gt('created_at',new Date(Date.now()-90000).toISOString()).order('created_at',{ascending:false});
const box=$('liveList');box.replaceChildren();
if(error){box.append(el('div','empty',error.message));return}
let list=[...new Map((data||[]).map(l=>[l.user_id,l])).values()];
if(window.liveCountry)list=list.filter(l=>{try{return (JSON.parse(prof(l.user_id).bio||'{}').location||'').toLowerCase().includes(window.liveCountry)}catch(e){return false}});
if(window.liveTab==='Recommend')list=[...list].sort(()=>Math.random()-.5);
if(!list.length){box.append(el('div','empty',window.liveCountry?'Belum ada orang live dari negara ni':'Belum ada orang live'));return}
list.forEach(l=>{
const u=prof(l.user_id),b=el('button','liveBox');
if(u.avatar_url)b.style.backgroundImage='linear-gradient(rgba(0,0,0,.15),rgba(0,0,0,.55)),url("'+u.avatar_url+'")';
b.append(el('span','liveFlag','🇲🇾'),el('span','liveTag','🔴 LIVE'),el('span','roomTag','👁 Video Room'),el('b','',u.name||u.username),el('small','','@'+u.username));
b.onclick=()=>joinLive(l);box.append(b)})}
document.querySelectorAll('.liveCountries span').forEach(s=>{s.style.cursor='pointer';s.onclick=()=>{
const n=s.textContent.replace(/[^A-Za-z ]/g,'').trim().toLowerCase();
window.liveCountry=window.liveCountry===n?'':n;
document.querySelectorAll('.liveCountries span').forEach(x=>x.style.outline='');
if(window.liveCountry)s.style.outline='2px solid #e021c8';loadLives()}});
document.querySelectorAll('.liveTabs span').forEach(s=>{s.style.cursor='pointer';s.onclick=()=>{
window.liveTab=s.textContent.trim();
document.querySelectorAll('.liveTabs span').forEach(x=>x.classList.toggle('on',x===s));loadLives()}});
function lepasTetamu(){
cBusy=false;cViewer='';const c=cCall;cCall=null;if(c){try{c.close()}catch(e){}}
if(cHost&&cStream&&$('callScreen')&&$('callScreen').classList.contains('show')){$('callTop').replaceChildren();openCall('🔴 Live kau',cStream,true)}}
function listenRoom(){
if(cChan)db.removeChannel(cChan);
const s=sesi;
cChan=db.channel('room-'+cRoom)
.on('broadcast',{event:'msg'},({payload})=>addMsg(payload.name,payload.text))
.on('broadcast',{event:'busy'},async({payload})=>{
if(s!==sesi||cHost||payload.to!==myPeerId||$('callVideo').srcObject)return;
say('Live tu dah cukup 2 orang, cari lain');
const lama=curLive;await endCall();curLive=lama;randomLive()})
.on('broadcast',{event:'leave'},({payload})=>{
if(s!==sesi||!cHost||payload.id!==cViewer)return;lepasTetamu()})
.on('broadcast',{event:'end'},()=>{
if(s!==sesi||cHost)return;say('Live telah tamat');endCall()})
.on('broadcast',{event:'watch'},({payload})=>{
if(s!==sesi||!cHost||!cPeer||!cStream)return;
if(cBusy&&cViewer===payload.id)return;
if(cBusy&&cCall&&cCall.peerConnection&&['closed','failed','disconnected'].includes(cCall.peerConnection.iceConnectionState))lepasTetamu();
if(cBusy){cChan.send({type:'broadcast',event:'busy',payload:{to:payload.id}});return}
cBusy=true;cViewer=payload.id;
const call=cPeer.call(payload.id,cStream);cCall=call;
call.on('stream',st=>{openCall('🔴 '+(payload.name||'Tetamu'),st,false);
if(!$('callTop').children.length)addSmall(cStream,'Kau')});
call.on('close',()=>{if(cCall===call)lepasTetamu()});
call.on('error',()=>{if(cCall===call)lepasTetamu()})})
.subscribe()}
async function startLive(){
if(!S.user)return needLogin();
try{cStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user'},audio:true})}
catch(e){return say('Kamera/mik tak dibenarkan')}
const s=++sesi;let sudah=false;
cHost=true;cViewer='';cCall=null;cRoom='mychat-'+S.user.id.slice(0,8)+'-'+Date.now();
cPeer=new Peer(cRoom,PEER_OPT);
cPeer.on('open',async()=>{if(sudah||s!==sesi)return;sudah=true;
await db.from('lives').update({is_live:false}).eq('user_id',S.user.id);
const{data,error}=await db.from('lives').insert({user_id:S.user.id,title:'Live '+(mine()?.username||''),room:cRoom,is_live:true}).select().single();
if(error)return say(error.message);
myLive=data.id;clearInterval(window._liveBeat);window._liveBeat=setInterval(()=>{if(myLive)db.from('lives').update({created_at:new Date().toISOString()}).eq('id',myLive)},20000);$('liveM').classList.remove('show');
$('callTop').replaceChildren();$('callMsgs').replaceChildren();
openCall('🔴 Live kau',cStream,true);listenRoom()});
cPeer.on('call',call=>{call.answer(cStream);
if(!call.metadata?.watch)call.on('stream',s=>addSmall(s,call.metadata?.name||'Tetamu'))});
cPeer.on('disconnected',()=>{if(cPeer&&!cPeer.destroyed&&s===sesi)cPeer.reconnect()});
cPeer.on('error',e=>say('Live: '+e.type))}
async function joinLive(l){
curLive=l;cHost=false;cRoom=l.room;cBusy=false;cViewer='';cCall=null;myPeerId='';
const s=++sesi;
cPeer=new Peer(PEER_OPT);
let siap=false,mula=false;
const mulaMinta=id=>{if(mula||s!==sesi)return;mula=true;
let n=0;const minta=()=>{if(s!==sesi||$('callVideo').srcObject||n++>20)return;
cChan.send({type:'broadcast',event:'watch',payload:{id,name:myName()}});
setTimeout(minta,1500)};setTimeout(minta,300);
try{const probe=cPeer.connect(l.room);probe.on('open',()=>{try{probe.close()}catch(e){}})}catch(e){}};
cPeer.on('open',id=>{myPeerId=id;if(siap)mulaMinta(id)});
cPeer.on('disconnected',()=>{if(cPeer&&!cPeer.destroyed&&s===sesi)cPeer.reconnect()});
cPeer.on('error',async e=>{if(s!==sesi)return;
if(e.type==='peer-unavailable'){await db.from('lives').update({is_live:false}).eq('id',l.id);
say('Orang tu dah tak live, cari lain');await endCall();curLive=l;randomLive();return}
say('Live: '+e.type)});
let ms=null;
try{ms=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user'},audio:true})}
catch(e){ms=null;say('Kamera tak dibenarkan, tengok saja')}
if(s!==sesi){if(ms)ms.getTracks().forEach(t=>t.stop());return}
cStream=ms;
$('liveM').classList.remove('show');
$('callTop').replaceChildren();$('callMsgs').replaceChildren();
openCall('Sambung live…',null,false);
if(cStream)addSmall(cStream,'Kau');
listenRoom();
cPeer.on('call',call=>{if(s!==sesi)return;call.answer(cStream||new MediaStream());
call.on('stream',st=>openCall('🔴 '+l.title,st,false));
call.on('close',()=>{if(s!==sesi)return;say('Live telah tamat');endCall()})});
siap=true;if(cPeer.open&&cPeer.id)mulaMinta(cPeer.id);
setTimeout(()=>{if(s!==sesi||$('callVideo').srcObject||cHost)return;
say('Tak dapat sambung, cuba lagi atau cari lain');endCall()},25000)}
async function endCall(){
sesi++;
const wasHost=cHost,ch=cChan,pid=myPeerId;
if(ch){try{await Promise.race([ch.send({type:'broadcast',event:wasHost?'end':'leave',payload:{id:pid}}),new Promise(r=>setTimeout(r,400))])}catch(e){}}
clearInterval(window._liveBeat);if(wasHost&&myLive)await db.from('lives').update({is_live:false}).eq('id',myLive);
myLive=null;cHost=false;cBusy=false;cViewer='';cCall=null;myPeerId='';
if(cStream)cStream.getTracks().forEach(t=>t.stop());
if(cPeer)cPeer.destroy();
if(cChan)db.removeChannel(cChan);
cPeer=cStream=cChan=null;$('callVideo').srcObject=null;
$('callScreen').classList.remove('show');wakeOff()}

async function randomLive(){
const{data,error}=await db.from('lives').select('*').eq('is_live',true).gt('created_at',new Date(Date.now()-90000).toISOString()).order('created_at',{ascending:false});
if(error)return say(error.message);
const pool=(data||[]).filter(l=>!blocked.has(l.user_id)&&(!S.user||l.user_id!==S.user.id)&&(!curLive||l.id!==curLive.id));
if(!pool.length){
if(curLive)return say('Tiada orang lain live sekarang');
say('Belum ada orang, kau mula dulu');return startLive()}
joinLive(pool[Math.floor(Math.random()*pool.length)])}
async function nextLive(){
const lama=curLive;await endCall();curLive=lama;randomLive()}
if($('liveRandom'))$('liveRandom').onclick=()=>{curLive=null,cBusy=false,myPeerId='';randomLive()};
if($('callNext'))$('callNext').onclick=nextLive;
if($('callBlock'))$('callBlock').onclick=async()=>{
if(curLive)blocked.add(curLive.user_id);
say('Dah block, tukar orang');nextLive()};
if($('liveBtn'))$('liveBtn').onclick=()=>{openM('liveM');$('liveStart').style.display=S.user?'':'none';loadLives()};
if($('liveStart'))$('liveStart').onclick=startLive;
if($('callEnd'))$('callEnd').onclick=async()=>{await endCall();say('⏹ Live telah ditamatkan')};
if($('callMic'))$('callMic').onclick=()=>{
if(!cStream)return;const t=cStream.getAudioTracks()[0];
t.enabled=!t.enabled;$('callMic').textContent=t.enabled?'🎤':'🔇'};
if($('callCam'))$('callCam').onclick=()=>{
if(!cStream)return;const t=cStream.getVideoTracks()[0];
t.enabled=!t.enabled;$('callCam').textContent=t.enabled?'🎥':'🚫'};
function sendCallMsg(){
const text=$('callInput').value.trim();if(!text||!cChan)return;
addMsg(myName(),text);$('callInput').value='';
cChan.send({type:'broadcast',event:'msg',payload:{name:myName(),text}})}
if($('callSend'))$('callSend').onclick=sendCallMsg;
if($('callInput'))$('callInput').onkeydown=e=>{if(e.key==='Enter')sendCallMsg()};
refreshUser();

/* ===== YOUTUBE BESAR, KELUAR HOME KECIL BAWAH ANAK PANAH, PLAY TERUS ===== */
let ytPlayer=null,ytList=[],ytIdx=0,ytBerhenti=false,ytBox=null;
document.addEventListener('click',e=>{if(e.target.closest('#ytBtn')){const tm=document.getElementById('topMenu');if(tm)tm.classList.add('sembunyi');S.view={t:'youtube'};S.hist=[];render()}});
function ytWrapBuat(){
let w=$('ytWrap');if(w)return w;
w=el('div','ytWrap');w.id='ytWrap';
const holder=el('div','ytHolder');holder.id='ytHolder';holder.style.cssText='width:100%;height:100%';
const bar=el('div','ytMiniBar'),tt=el('span','ytMiniTitle','YouTube');tt.id='ytMiniTitle';
const bPause=el('button','','⏸'),bNext=el('button','','⏭'),bOff=el('button','','✕');
bPause.onclick=()=>{if(!ytPlayer)return;if(ytPlayer.getPlayerState()===1){ytPlayer.pauseVideo();bPause.textContent='▶'}else{ytBerhenti=false;ytPlayer.playVideo();bPause.textContent='⏸'}};
bNext.onclick=()=>ytMain(ytIdx+1);
bOff.onclick=()=>{ytStop();w.remove();ytPlayer=null;render()};
const seret=el('span','ytSeret','✥');bar.append(seret,tt,bPause,bNext,bOff);
w.append(holder,bar);document.body.append(w);return w}
function ytBuatPlayer(){
const holder=$('ytHolder');if(!holder||!ytList[ytIdx])return;
holder.replaceChildren();const fr=el('div','');fr.id='ytFrame';fr.style.cssText='width:100%;height:100%';holder.append(fr);
const buat=()=>{ytPlayer=new YT.Player('ytFrame',{width:'100%',height:'100%',
videoId:ytList[ytIdx].id.videoId,playerVars:{playsinline:1,rel:0,autoplay:1},
events:{onStateChange:e=>{if(e.data===YT.PlayerState.ENDED&&!ytBerhenti)ytMain(ytIdx+1)}}})};
if(window.YT&&YT.Player)buat();
else{window.onYouTubeIframeAPIReady=buat;
const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';document.head.append(s)}}
function ytSusun(){
const w=$('ytWrap');if(!w)return;
const box=w.classList.contains('mini')?null:ytBox;
if(box&&box.isConnected){const r=box.getBoundingClientRect();
w.style.position='fixed';w.style.left=r.left+'px';w.style.top=r.top+'px';
w.style.width=r.width+'px';w.style.transform='none';w.style.bottom='auto';
w.style.height=w.classList.contains('mini')?'auto':r.height+'px'}}
(function ytLoop(){ytSusun();requestAnimationFrame(ytLoop)})();
function ytKeKecil(){
const w=$('ytWrap');if(!w||!ytList.length)return;
w.classList.add('mini');
if(w.parentNode!==document.body)document.body.append(w);
w.style.cssText='position:fixed;z-index:9999;width:min(52vw,200px);left:50%;transform:translateX(-50%);top:64px;bottom:auto;height:auto;background:#000;border-radius:14px;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.7)';
const hd=$('ytHolder');if(hd)hd.style.cssText='width:100%;aspect-ratio:16/9';ytSusun()}
function ytKeBesar(yplay){
const w=ytWrapBuat();ytBox=yplay;w.classList.remove('mini');
if(w.parentNode!==document.body)document.body.append(w);
w.style.cssText='position:fixed;z-index:60;background:#000;border-radius:12px;overflow:hidden';
const hd=$('ytHolder');if(hd)hd.style.cssText='width:100%;height:100%';if(!ytPlayer)ytBuatPlayer();
const v=ytList[ytIdx];if(v)$('ytMiniTitle').textContent=v.snippet.title;
ytSusun()}
function ytMain(idx){
if(!ytList.length)return;ytBerhenti=false;
ytIdx=(idx+ytList.length)%ytList.length;
const v=ytList[ytIdx];
const yn=$('ytNow');if(yn)yn.replaceChildren(el('b','',v.snippet.title),el('small','',v.snippet.channelTitle));
const tt=$('ytMiniTitle');if(tt)tt.textContent=v.snippet.title;
if(ytPlayer&&ytPlayer.loadVideoById)ytPlayer.loadVideoById(v.id.videoId);else ytBuatPlayer()}
function ytStop(){ytBerhenti=true;if(ytPlayer&&ytPlayer.stopVideo)ytPlayer.stopVideo()}


/* ===== JS ASAL 2 ===== */

(function(){
  const names=['Live','YouTube','Radio','Wallpaper','Log keluar','Log masuk'];
  function buangKotak(){
    document.querySelectorAll('button,a,div').forEach(e=>{
      const t=(e.textContent||'').trim().replace(/\s+/g,' ');
      if(names.some(n=>t===n||t.endsWith(' '+n)) && e.children.length<=3){
        e.classList.add('noKotak');
        const p=e.parentElement;
        if(p && (p.textContent||'').trim().replace(/\s+/g,' ')===t) p.classList.add('noKotak');
      }
    });
  }
  function buangLama(){
    document.querySelectorAll('button,div').forEach(e=>{
      const t=(e.textContent||'').trim();
      if((t==='▼ ▲'||t==='▼▲') && e.children.length<3 && e.id!=='menuArrow' && !e.classList.contains('feedToggle')) e.remove();
    });
  }
  buangKotak(); buangLama();
  new MutationObserver(()=>{buangKotak();buangLama();}).observe(document.body,{childList:true,subtree:true});

  const btn=document.getElementById('menuArrow');
  const archerSVG=`<svg viewBox="0 0 48 36" aria-label="Orang memanah"><circle cx="14" cy="6" r="4" fill="rgba(190,230,255,.35)" stroke="#fff" stroke-width="1.6"/><path d="M14 10 L13 21 M13 21 L7 32 M13 21 L20 32 M14 13 L30 16" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path class="tanganTarik" d="M14 13 L22 17" fill="none" stroke="#5fd0ff" stroke-width="2.4" stroke-linecap="round"/><path d="M32 3 Q41 18 32 33" fill="none" stroke="#38b6ff" stroke-width="2.6" stroke-linecap="round"/><path d="M32 3 L24 18 L32 33" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="1.2"/><g class="panahTerbang"><line x1="17" y1="18" x2="37" y2="18" stroke="#fff" stroke-width="1.8"/><polygon points="37,15 43,18 37,21" fill="#38b6ff"/><path d="M17 18 L13 15 M17 18 L13 21" stroke="#38b6ff" stroke-width="1.6"/></g></svg>`;
  const hourglassSVG=`<svg viewBox="0 0 26 34" aria-label="Jam pasir"><path d="M4 2h18M4 32h18" stroke="rgba(220,245,255,.95)" stroke-width="3" stroke-linecap="round"/><path d="M6 3c0 7 7 8 7 14 0-6 7-7 7-14M6 31c0-7 7-8 7-14 0 6 7 7 7 14" fill="rgba(190,230,255,.18)" stroke="rgba(235,250,255,.95)" stroke-width="1.6"/><polygon class="pasirAtas" points="8,5 18,5 13,15" fill="#38b6ff"/><line class="aliran" x1="13" y1="16" x2="13" y2="27" stroke="#5fd0ff" stroke-width="1.8"/><polygon class="pasirBawah" points="7,30 19,30 13,20" fill="#38b6ff"/></svg>`;
  let duaLogo=document.getElementById('duaLogo');
  if(!duaLogo){
    duaLogo=document.createElement('div');duaLogo.id='duaLogo';
    const tm=document.getElementById('topMenu');
    if(tm) tm.parentNode.insertBefore(duaLogo,tm);
  }
  if(btn){
    duaLogo.appendChild(btn);
    btn.removeAttribute('onclick');
    btn.innerHTML=archerSVG;
    let showAtas=!document.getElementById('topMenu')?.classList.contains('sembunyi');
    btn.classList.toggle('hide',!showAtas);
    btn.onclick=()=>{
      showAtas=!showAtas;
      document.getElementById('topMenu')?.classList.toggle('sembunyi',!showAtas);
      btn.classList.toggle('hide',!showAtas);
    };
  }
  let bawahTerbalik=false,bawahBaruTekan=false;
  document.addEventListener('click',e=>{
    if(e.target.closest('.feedToggle')){bawahTerbalik=!bawahTerbalik;bawahBaruTekan=true;}
  },true);
  function pasangBawah(){
    const semua=[...document.querySelectorAll('.feedToggle')];
    if(!semua.length) return;
    const ft=semua[semua.length-1];
    semua.forEach(e=>{if(e!==ft)e.remove()});
    if(ft.parentNode!==duaLogo) duaLogo.appendChild(ft);
    if(ft.dataset.jamPasir) return;
    ft.dataset.jamPasir='1';
    ft.innerHTML=hourglassSVG;
    if(bawahBaruTekan){
      ft.classList.add(bawahTerbalik?'tekan':'tekanBalik');
      bawahBaruTekan=false;
    }else if(bawahTerbalik){
      ft.querySelector('svg').style.transform='rotate(180deg)';
    }
  }
  pasangBawah();
  function letakYtBawah(){
    document.getElementById('ytHomeBox')?.remove();
    const w=document.getElementById('ytWrap');
    if(!w) return;
    const bar=w.querySelector('.ytMiniBar');
    if(!bar) return;
    if(!bar.querySelector('.ytSeret')){
      const h=document.createElement('span');h.className='ytSeret';h.textContent='✥';
      bar.prepend(h);
    }
    let lapis=w.querySelector('.ytSeretVideo');
    if(!lapis){lapis=document.createElement('div');lapis.className='ytSeretVideo';w.appendChild(lapis);}
    if(w.dataset.drag) return;
    w.dataset.drag='1';
    function pasangSeret(el,tekanLama){
      el.addEventListener('pointerdown',e=>{
        if(e.target.closest && e.target.closest('button')) return;
        if(!w.classList.contains('mini')) return;
        const r=w.getBoundingClientRect();
        const dx=e.clientX-r.left, dy=e.clientY-r.top;
        let aktif=!tekanLama, mula=Date.now();
        const timer=tekanLama?setTimeout(()=>{aktif=true;if(navigator.vibrate)navigator.vibrate(30);},350):null;
        try{el.setPointerCapture(e.pointerId);}catch(_){}
        function gerak(ev){
          if(!aktif) return;
          w.style.transform='none';w.style.bottom='auto';
          const x=Math.max(0,Math.min(innerWidth-w.offsetWidth,ev.clientX-dx));
          const y=Math.max(0,Math.min(innerHeight-w.offsetHeight,ev.clientY-dy));
          w.style.setProperty('left',x+'px','important');w.style.setProperty('top',y+'px','important');w.style.setProperty('transform','none','important');w.style.setProperty('bottom','auto','important');
        }
        function lepas(){
          if(timer)clearTimeout(timer);
          el.removeEventListener('pointermove',gerak);
          el.removeEventListener('pointerup',lepas);
          el.removeEventListener('pointercancel',lepas);
          if(tekanLama && !aktif && Date.now()-mula<350){
            const b=bar.querySelectorAll('button')[0]; if(b)b.click();
          }
        }
        el.addEventListener('pointermove',gerak);
        el.addEventListener('pointerup',lepas);
        el.addEventListener('pointercancel',lepas);
        e.preventDefault();
      });
    }
    pasangSeret(bar,false);
    pasangSeret(lapis,true);
  }
  letakYtBawah();
  new MutationObserver(()=>{pasangBawah();letakYtBawah();}).observe(document.body,{childList:true,subtree:true});
})();
setInterval(()=>{const b=document.getElementById('btnApk');if(b)b.style.display=S.user?'none':''},500);
