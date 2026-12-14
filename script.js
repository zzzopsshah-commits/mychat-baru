/* ===== MYCHAT - JS BERSIH PENUH (ganti semua JS lama) ===== */
/* Dah buang: 2x Kecilkan Panel 34%, 2x Papan Video lama, Chat Awam lama, Wallpaper duplicate, Chat Room localStorage lama */
/* Kekal: YouTube, Radio, Auth, Profil, Live Kamera, Firebase Feed+Chat, Video Fullscreen TikTok, Chat Room v2, Wallpaper Ikan + Besarkan */

/* ---------- WALLPAPER + LOGO ---------- */
const WALL_URL='https://i.ibb.co/PZ9HQ412/wallpaper.jpg';
const LOGO_URL='https://i.ibb.co/JWRb0t1Z/logo.png';
if(WALL_URL) document.documentElement.style.setProperty('--wall','url("'+WALL_URL+'")');
if(LOGO_URL){document.querySelectorAll('img.logo-img,img.alogo,img.pf-logo').forEach(i=>{i.src=LOGO_URL});const ic=document.createElement('link');ic.rel='icon';ic.href=LOGO_URL;document.head.appendChild(ic);}

/* ---------- HLS UNTUK RADIO ---------- */
const hlsTag=document.createElement('script');hlsTag.src='https://cdnjs.cloudflare.com/ajax/libs/hls.js/1.5.8/hls.min.js';document.head.appendChild(hlsTag);
const RLOGO={'Sinar FM':'data:image/png;base64,[STRIPPED]','Suria FM':'data:image/png;base64,[STRIPPED]','Era FM':'data:image/png;base64,[STRIPPED]','Hot FM':'data:image/png;base64,[STRIPPED]','Klasik Nasional':'data:image/png;base64,[STRIPPED]','KLfm':'data:image/png;base64,[STRIPPED]'};

/* ---------- APP MYCHAT ASAL (feed local, kawan, notif, premium, settings) ---------- */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const KEY='mychat4',V=['home','friends','chat','notif','premium','settings','help','radio'];
const seed=()=>({theme:'',premium:0,follow:{},friends:{},saved:{},posts:[],notifs:[],chats:{}});
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}S=S||seed();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({...S,posts:S.posts.map(p=>({...p,media:typeof p.media==='object'?null:p.media}))}))}catch(e){}};
let view='home',q='',chat=null,menuId=null,cmtId=null,nid=100;
const toast=m=>{const t=$('#toast');if(!t)return;t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),1800)};
const main=$('main'),comp=$('.composer');if(!main||!comp)return;$$('article.post',main).forEach(a=>a.remove());
const feed=document.createElement('div');feed.style.cssText='display:flex;flex-direction:column;gap:16px';const panel=feed.cloneNode();main.append(feed,panel);
const scene={lake:'<div class="scene" role="img" aria-label="Rumah kayu di tepi tasik"><div class="mtn"></div><div class="house"></div><div class="flowers"></div></div>',city:'<div class="scene s2" role="img" aria-label="Bandar waktu senja"><div class="skyline"><i style="height:50px"></i><i style="height:90px"></i><i style="height:95px"></i><i style="height:60px"></i></div></div>'};
const media=m=>!m?'':typeof m==='string'?scene[m]:m.t==='v'?`<div class="scene"><video src="${m.src}" controls></video></div>`:`<div class="scene"><img src="${m.src}" alt="Foto"></div>`;
function postHTML(p){return `<article class="glass post" data-id="${p.id}"><header><div class="avatar sm">${p.av}</div><div><div class="who">${esc(p.name)}${p.ver?' <span style="color:#2f7bff">✔</span>':''}</div><div class="when">${p.when} • 🌐</div></div><button class="more" data-a="more" aria-label="Pilihan">•••</button></header>${menuId===p.id?`<div class="glass menu"><button data-a="save">${S.saved[p.id]?'🔖 Buang simpanan':'🔖 Simpan'}</button><button data-a="copy">🔗 Salin pautan</button>${p.mine?'<button data-a="del">🗑️ Padam</button>':''}</div>`:''}<p class="msg">${esc(p.msg).replace(/\n/g,'<br>')}</p>${media(p.media)}<div class="stats">👍❤️ <b>${p.likes}</b><span class="r">${p.comments.length} Komen · ${p.shares} Kongsi ↗</span></div>${cmtId===p.id?`<div class="cm">${p.comments.map(c=>`<p><b>${esc(c.n)}</b> ${esc(c.t)}</p>`).join('')}<div class="send"><input class="cin" placeholder="Tulis komen..."><button class="btn" data-a="cadd">Hantar</button></div></div>`:''}<div class="react"><button data-a="like" class="${p.l?'on':''}">👍 Suka</button><button data-a="dis" class="${p.d?'on':''}">👎 Tak Suka</button><button data-a="cm">💬 Komen</button><button data-a="share">↗ Kongsi</button></div></article>`}
function drawFeed(){const k=q.toLowerCase(),l=S.posts.filter(p=>!k||(p.msg+p.name).toLowerCase().includes(k));feed.innerHTML=(k?`<div class="glass dot">Hasil carian: <b>${esc(q)}</b> <button class="lnk" data-a="clr">Kosongkan</button></div>`:'')+(l.length?l.map(postHTML).join(''):(k?'<div class="glass empty">Tiada hantaran dijumpai. Cuba kata kunci lain.</div>':'<div class="glass empty">Belum ada hantaran.<br>Jadilah yang pertama berkongsi sesuatu!</div>'))}
const unreadChat=()=>Object.values(S.chats).reduce((a,c)=>a+c.u,0),unreadN=()=>S.notifs.filter(n=>!n.r).length;
function badges(){const b=$$('nav.side .b'),c=unreadChat(),n=unreadN();if(b[0]){b[0].textContent=c;b[0].hidden=!c}if(b[1]){b[1].textContent=n;b[1].hidden=!n}const h=$('header .badge');if(h){h.textContent=n;h.hidden=!n}const pb=$('.premium .btn');if(pb)pb.textContent=S.premium?'Premium Aktif ✓':'Upgrade Sekarang ›'}
function panelHTML(){
if(view==='radio'){const R=[['Sinar FM','96.7 FM (KL)'],['Suria FM','105.3 FM (KL)'],['Era FM','103.3 FM (KL)'],['Hot FM','97.6 FM (KL)'],['Klasik Nasional','Klasik Nasional (RTM)'],['KLfm','97.2 MHz (RTM KL FM)']];return `<div class="glass pn"><h3>📻 Radio</h3><p style="margin-bottom:12px">Tekan PLAY untuk dengar terus di sini.</p><div class="rgrid">${R.map(r=>`<div class="rcard rs" data-s="${r[0]}"><img class="rl" src="${RLOGO[r[0]]}" alt="${r[0]}"><div><b>${r[0]}</b><small style="display:block">${r[1]}</small></div><button class="btn rplay" data-s="${r[0]}">PLAY</button><small class="rst"></small></div>`).join('')}</div></div>`}
if(view==='friends'&&!Object.keys(S.chats).length)return `<div class="glass pn"><h3>👥 Kawan</h3><div class="empty">Belum ada rakan.<br>Rakan yang anda tambah akan muncul di sini.</div></div>`;
if(view==='friends')return `<div class="glass pn"><h3>👥 Kawan</h3>${Object.keys(S.chats).map(n=>`<div class="li"><div class="avatar sm">${S.chats[n].av}</div><div class="grow"><b>${n}</b></div><button class="btn alt" data-a="msg" data-n="${n}">Mesej</button><button class="btn" data-a="fr" data-n="${n}">${S.friends[n]?'Kawan ✓':'Tambah'}</button></div>`).join('')}</div>`;
if(view==='chat'&&chat){const c=S.chats[chat];return `<div class="glass pn"><button class="lnk" data-a="back">‹ Semua chat</button><h3>${c.av} ${chat}</h3><div class="msgs">${c.msgs.length?c.msgs.map(m=>`<div class="bub ${m.f?'me':''}">${esc(m.t)}</div>`).join(''):'<div class="empty">Mulakan perbualan 👋</div>'}</div><div class="send"><input id="ci" placeholder="Tulis mesej..."><button class="btn" data-a="send">Hantar</button></div></div>`}
if(view==='chat'&&!Object.keys(S.chats).length)return `<div class="glass pn"><h3>💬 Chat</h3><div class="empty">Belum ada perbualan.<br>Mulakan chat dengan rakan anda.</div></div>`;
if(view==='chat')return `<div class="glass pn"><h3>💬 Chat</h3>${Object.keys(S.chats).map(n=>{const c=S.chats[n],m=c.msgs[c.msgs.length-1];return `<div class="li" data-a="msg" data-n="${n}" style="cursor:pointer"><div class="avatar sm">${c.av}</div><div class="grow"><b>${n}</b><small>${m?esc(m.t):'Belum ada mesej'}</small></div>${c.u?`<span class="unread">${c.u}</span>`:''}</div>`}).join('')}</div>`;
if(view==='notif')return `<div class="glass pn"><h3>🔔 Notifikasi</h3>${S.notifs.length?'<button class="lnk" data-a="readall">Tandakan semua dibaca</button>':''}${S.notifs.map(n=>`<div class="dot ${n.r?'':'n'}">${esc(n.t)}</div>`).join('')||'<div class="empty">Tiada notifikasi.</div>'}</div>`;
if(view==='premium')return `<div class="glass pn" style="text-align:center"><div style="font-size:64px">💎</div><h3>MyChat Premium</h3><p>Lencana premium, tema eksklusif dan storan lebih besar.</p><p style="margin:14px 0"><b>RM9.90</b> / bulan</p><button class="btn" data-a="prem">${S.premium?'Batalkan langganan':'Upgrade Sekarang'}</button><p class="empty">${S.premium?'Premium aktif ✓ (demo)':'Ini hanya demo, tiada bayaran sebenar.'}</p></div>`;
if(view==='settings')return `<div class="glass pn"><h3>⚙️ Tetapan</h3><p style="margin-bottom:10px">Tema paparan</p><div class="send"><button class="btn ${S.theme===''?'':'alt'}" data-a="th" data-v="">Auto</button><button class="btn ${S.theme==='light'?'':'alt'}" data-a="th" data-v="light">Cerah</button><button class="btn ${S.theme==='dark'?'':'alt'}" data-a="th" data-v="dark">Gelap</button></div><p style="margin:18px 0 10px">Data</p><button class="btn alt" data-a="reset">Set semula semua data</button></div>`;
if(view==='help')return `<div class="glass pn"><h3>❓ Bantuan</h3><details><summary>Bagaimana nak buat hantaran?</summary><p>Tulis di kotak atas, kemudian tekan Enter atau Kata-kata.</p></details><details><summary>Bagaimana nak hantar foto?</summary><p>Tekan Foto, pilih gambar, dan ia terus dikongsi.</p></details><details><summary>Di mana data disimpan?</summary><p>Teks hantaran disimpan dalam pelayar anda sahaja.</p></details></div>`;
if(view==='profile'){const m=S.posts.filter(p=>p.mine).length;return `<div class="glass pn" style="text-align:center"><div class="avatar" style="margin:0 auto 10px">😎</div><h3>Saya ${S.premium?'⭐':''}</h3><p>${m} hantaran · ${Object.keys(S.friends).length} kawan · ${Object.keys(S.follow).length} diikuti</p></div>`}
if(view==='out')return `<div class="glass pn" style="text-align:center"><h3>Anda telah keluar</h3><p style="margin-bottom:14px">Jumpa lagi di MyChat!</p><button class="btn" data-a="login">Log masuk semula</button></div>`;return ''}
function draw(){const h=view==='home';$$('nav.side a').forEach((a,i)=>a.classList.toggle('on',V[i]===view));$$('.bottom a').forEach((a,i)=>a.classList.toggle('on',['home','friends','chat','profile'][i]===view));comp.style.display=feed.style.display=h?'':'none';panel.style.display=h?'none':'';badges();h?drawFeed():panel.innerHTML=panelHTML();save()}
const go=v=>{view=v;chat=null;document.body.classList.remove('menu-open');draw();scrollTo(0,0)};
$$('nav.side a').forEach((a,i)=>a.addEventListener('click',e=>{e.preventDefault();go(V[i])}));
$$('.bottom a').forEach((a,i)=>a.addEventListener('click',e=>{e.preventDefault();go(['home','friends','chat','profile'][i])}));
const lo=$('.logout');if(lo)lo.onclick=()=>go('out');const pb=$('.premium .btn');if(pb)pb.onclick=()=>go('premium');
const hb=$('header .icon-btn');if(hb)hb.onclick=()=>go('notif');const hb2=$$('header .icon-btn')[1];if(hb2)hb2.onclick=()=>document.body.classList.toggle('menu-open');
const pl=$('.bottom .plus');if(pl)pl.onclick=()=>{go('home');const c=$('#cmp');c&&c.focus()};
const si=$('.search input');if(si)si.oninput=e=>{q=e.target.value;if(view!=='home')go('home');else draw()};
$$('.user').forEach(u=>{const n=$('b',u).textContent.replace(/ 🔥/,'').trim();u.dataset.n=n;u.classList.toggle('f',!!S.follow[n]);u.onclick=()=>{S.follow[n]=!S.follow[n];if(!S.follow[n])delete S.follow[n];u.classList.toggle('f',!!S.follow[n]);toast(S.follow[n]?'Anda mengikuti '+n:'Berhenti mengikuti '+n);save()}});
$$('.trend').forEach(t=>t.onclick=()=>{q=$('b',t).textContent;const inp=$('.search input');if(inp)inp.value=q;go('home')});
function publish(media){const inp=$('#cmp');const t=inp.value.trim();if(!t&&!media){inp.focus();return toast('Tulis sesuatu dahulu')}S.posts.unshift({id:++nid+Date.now(),name:'Saya',av:'😎',when:'Baru sahaja',msg:t,media:media||null,likes:0,dis:0,shares:0,comments:[],mine:1});inp.value='';q='';const si2=$('.search input');if(si2)si2.value='';go('home');toast('Hantaran dikongsi!')}
const acts=$$('.actions button'),pick=(acc,t)=>{const i=document.createElement('input');i.type='file';i.accept=acc;i.onchange=()=>{const f=i.files[0];if(f)publish({t,src:URL.createObjectURL(f)})};i.click()};
if(acts[0])acts[0].onclick=()=>pick('image/*','i');if(acts[1])acts[1].onclick=()=>pick('video/*','v');if(acts[2])acts[2].onclick=()=>publish();
const em=['😊','😂','😍','👍','🔥','🎉'];let ei=0;const sm=$('.smile');if(sm){sm.style.cursor='pointer';sm.onclick=()=>{const c=$('#cmp');c.value+=em[ei++%em.length];c.focus()}};
feed.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const pe=b.closest('.post'),p=pe&&S.posts.find(x=>x.id==pe.dataset.id),a=b.dataset.a;if(!p&&a!=='clr')return;
if(a==='clr'){q='';const si3=$('.search input');if(si3)si3.value=''}
if(a==='more')menuId=menuId===p.id?null:p.id;
if(a==='save'){S.saved[p.id]=!S.saved[p.id];menuId=null;toast(S.saved[p.id]?'Disimpan':'Simpanan dibuang')}
if(a==='copy'){try{navigator.clipboard.writeText(location.href)}catch(x){}menuId=null;toast('Pautan disalin')}
if(a==='del'){S.posts=S.posts.filter(x=>x!==p);menuId=null;toast('Hantaran dipadam')}
if(a==='like'){p.l=!p.l;p.likes+=p.l?1:-1;if(p.l&&p.d){p.d=0;p.dis--}}
if(a==='dis'){p.d=!p.d;p.dis+=p.d?1:-1;if(p.d&&p.l){p.l=0;p.likes--}}
if(a==='cm')cmtId=cmtId===p.id?null:p.id;
if(a==='share'){p.shares++;try{navigator.clipboard.writeText(location.href)}catch(x){}toast('Dikongsi & pautan disalin')}
if(a==='cadd'){const i=$('.cin',pe),t=i.value.trim();if(!t)return;p.comments.push({n:'Saya',t});}
draw();if(a==='cadd'||a==='cm'){const i=$('.cin',$(`[data-id="${p.id}"]`));i&&i.focus()}});
const replies=['Betul tu! 😄','Haha okay, nanti kita jumpa.','Menarik! Cerita lagi.','Setuju 👍','Boleh je, bila?'];
function send(){const i=$('#ci'),t=i.value.trim();if(!t)return;const n=chat;S.chats[n].msgs.push({f:1,t});draw();$('#ci').focus();setTimeout(()=>{S.chats[n].msgs.push({f:0,t:replies[Math.random()*replies.length|0]});if(view==='chat'&&chat===n){draw();const c2=$('#ci');c2&&c2.focus()}else{S.chats[n].u++;draw();toast('Mesej baru daripada '+n)}},1000)}
panel.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,n=b.dataset.n;
if(a==='msg'){view='chat';chat=n;S.chats[n].u=0}
if(a==='back')chat=null;if(a==='send')return send();
if(a==='fr'){S.friends[n]?delete S.friends[n]:S.friends[n]=1;toast(S.friends[n]?n+' kini kawan anda':'Dibuang daripada kawan')}
if(a==='readall')S.notifs.forEach(x=>x.r=1);
if(a==='prem'){S.premium=S.premium?0:1;toast(S.premium?'Premium diaktifkan!':'Langganan dibatalkan')}
if(a==='th'){S.theme=b.dataset.v;document.documentElement.dataset.theme=S.theme}
if(a==='reset'){try{localStorage.removeItem(KEY)}catch(x){}S=seed();document.documentElement.dataset.theme='';toast('Data disetkan semula')}
if(a==='login'){view='home'}draw()});
addEventListener('keydown',e=>{if(e.key!=='Enter')return;const t=e.target;if(t.id==='cmp')publish();else if(t.id==='ci')send();else if(t.classList.contains('cin')){const btn=$('[data-a=cadd]',t.closest('.post'));btn&&btn.click()}});
if(S.theme)document.documentElement.dataset.theme=S.theme;draw();})();

/* ---------- RADIO (stream) ---------- */
(()=>{const au=document.getElementById('rp'),main=document.querySelector('main');if(!au||!main)return;
const URL_RADIO={'Sinar FM':'https://stream.rcs.revma.com/azatk0tbv4uvv','Suria FM':'','Era FM':'','Hot FM':'','Klasik Nasional':'','KLfm':''};
const ST={'Sinar FM':{q:'sinar',re:/\bsinar\b/i},'Suria FM':{q:'suria',re:/\bsuria\b/i},'Era FM':{q:'era',re:/\bera\b/i},'Hot FM':{q:'hot',re:/\bhot\b/i},'Klasik Nasional':{q:'klasik',re:/klasik/i},'KLfm':{q:'kl',re:/\bkl\s?fm\b/i}};
const MIR=['all','de1','nl1','at1'],KEY='mychat_streams';let cur=null,busy=null,hls=null;const msg={};
const own=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}};
const setOwn=(n,u)=>{const o=own();o[n]=u;try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
const say=m=>{const t=document.getElementById('toast');if(!t)return;t.textContent=m;t.classList.add('on');clearTimeout(say.h);say.h=setTimeout(()=>t.classList.remove('on'),2200)};
const late=ms=>new Promise((_,no)=>setTimeout(()=>no(new Error('lambat')),ms));
function upd(){document.querySelectorAll('.rs').forEach(li=>{const n=li.dataset.s,b=li.querySelector('.rplay'),s=li.querySelector('.rst');if(!b||!s)return;const on=cur===n&&!au.paused,bt=busy===n?'…':on?'STOP':'PLAY',dis=!!busy&&busy!==n;let cls='rst',html='';if(msg[n])html=msg[n];else if(on){cls='rst live';html='🔴 Siaran langsung'}if(b.textContent!==bt)b.textContent=bt;if(b.disabled!==dis)b.disabled=dis;if(s.className!==cls)s.className=cls;if(s.dataset.h!==html){s.dataset.h=html;s.innerHTML=html}})}
function stop(){au.onplaying=au.onerror=null;if(hls){hls.destroy();hls=null}au.pause();au.removeAttribute('src');au.load()}
function viaAudio(u){return new Promise((ok,no)=>{au.onplaying=ok;au.onerror=()=>no(new Error('ralat'));au.src=u;au.play().catch(()=>{})})}
function viaHls(u){return new Promise((ok,no)=>{if(!(window.Hls&&Hls.isSupported()))return no(new Error('tiada hls'));hls=new Hls();au.onplaying=ok;hls.on(Hls.Events.ERROR,(e,d)=>d.fatal&&no(new Error('hls')));hls.loadSource(u);hls.attachMedia(au);au.play().catch(()=>{})})}
async function tryUrl(u){stop();if(/\.m3u(\?|$)/i.test(u)){const t=await Promise.race([fetch(u).then(r=>r.text()),late(8000)]);const l=t.split(/\r?\n/).map(x=>x.trim()).find(x=>x&&x[0]!=='#');if(!l)throw new Error('m3u kosong');return tryUrl(new URL(l,u).href)}if(/\.m3u8(\?|$)/i.test(u)){await Promise.race([viaHls(u),late(9000)]);return}try{await Promise.race([viaAudio(u),late(8000)]);return}catch(e){}stop();await Promise.race([viaHls(u),late(9000)]);}
async function lookup(n){const S=ST[n];let list=[];for(const m of MIR){try{const r=await fetch('https://'+m+'.api.radio-browser.info/json/stations/search?name='+encodeURIComponent(S.q)+'&countrycode=MY&hidebroken=true&order=votes&reverse=true&limit=40');if(!r.ok)continue;list=await r.json();break}catch(e){}}return [...new Set(list.filter(x=>S.re.test(x.name)).map(x=>x.url_resolved||x.url).filter(u=>u&&u.startsWith('https://')))].slice(0,6);}
function done(n){au.onplaying=null;au.onerror=()=>{const c=cur;cur=null;if(c){msg[c]='Siaran terputus. Tekan Main untuk cuba semula.';upd()}};cur=n;busy=null;delete msg[n];upd();say('Memainkan '+n);try{if('mediaSession' in navigator)navigator.mediaSession.metadata=new MediaMetadata({title:n,artist:'MyChat Radio',artwork:[{src:RLOGO[n],sizes:'128x128',type:'image/png'}]})}catch(e){}}
async function play(n){if(busy)return;if(cur===n&&!au.paused){stop();cur=null;upd();return}busy=n;delete msg[n];upd();const o=own()[n],c=(URL_RADIO[n]||'').trim();const cand=[...new Set([...(c.startsWith('https://')?[c]:[]),...(o?[o]:[])])];for(const u of cand){try{await tryUrl(u);return done(n)}catch(e){}}say('Mencari strim '+n+'…');for(const u of await lookup(n)){try{await tryUrl(u);return done(n)}catch(e){}}stop();busy=null;cur=null;msg[n]='Strim tidak dapat dimainkan sekarang. <button class="lnk rset" data-s="'+n+'">Tampal pautan strim</button>';upd();}
document.addEventListener('click',e=>{const p=e.target.closest('.rplay');if(p){play(p.dataset.s);return}const s=e.target.closest('.rset');if(s){const n=s.dataset.s,u=prompt('Tampal pautan strim https:// untuk '+n+':');if(u&&u.trim().startsWith('https://')){setOwn(n,u.trim());play(n)}}});
au.addEventListener('pause',upd);au.addEventListener('playing',upd);new MutationObserver(upd).observe(main,{childList:true,subtree:true});})();

/* ---------- YOUTUBE (kad + skrin penuh) ---------- */
(()=>{if(document.getElementById("yt-card"))return;const main=document.querySelector("main"),comp=document.querySelector("main .composer");if(!main||!comp)return;
const st=document.createElement("style");st.textContent=`.yt-card{padding:14px;color:var(--text)}.yt-head b{font-size:16px}.yt-head span{display:block;font-size:12px;opacity:.7}.yt-search{display:flex;gap:8px;margin:10px 0}.yt-search input{flex:1;min-width:0;padding:9px 12px;border-radius:20px;border:1.5px solid var(--edge);background:var(--glass2);color:var(--text);font-size:14px;outline:0}.yt-search button,.yt-sharebtn{padding:9px 16px;border:0;border-radius:20px;background:linear-gradient(90deg,var(--accent2),var(--accent));color:#fff;font-weight:700;cursor:pointer}.yt-list{display:flex;gap:10px;overflow-x:auto;padding-bottom:6px}.yt-post{position:relative;padding-top:56.25%;margin-top:8px}.yt-post iframe{position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:10px}#pgYT{display:none;position:fixed;inset:0;z-index:9998;overflow-y:auto;color:#fff;padding:0 12px 28px;background:linear-gradient(rgba(5,15,60,.6),rgba(5,15,60,.78)),var(--wall) center/cover no-repeat,#071538}#pgYT.show{display:block}.yt-top{position:sticky;top:0;z-index:3;display:flex;gap:10px;align-items:center;margin:0 -12px;padding:calc(10px + env(safe-area-inset-top,0px)) 12px 10px;background:rgba(7,21,56,.88)}.yt-ib{width:44px;height:44px;border-radius:50%;border:2px solid #6fa8ff;background:#0a2a8a;color:#fff;font-size:26px;cursor:pointer}.yt-sf{flex:1;display:flex;min-width:0;border:1.5px solid rgba(255,255,255,.5);border-radius:24px;overflow:hidden;background:rgba(255,255,255,.12)}.yt-sf input{flex:1;min-width:0;border:0;background:none;outline:0;color:#fff;padding:0 14px;height:42px;font-size:16px}.yt-sf button{border:0;background:rgba(255,255,255,.18);color:#fff;width:52px;font-size:18px;cursor:pointer}.yt-chips{display:flex;gap:8px;overflow-x:auto;padding:10px 0}.yt-chips button{flex:none;border:1.5px solid rgba(255,255,255,.5);background:rgba(255,255,255,.12);color:#fff;border-radius:18px;padding:7px 14px;font-size:14px;font-weight:600;cursor:pointer}.yt-watch{max-width:960px;margin:0 auto 14px}.yt-watch[hidden]{display:none}.yt-player{aspect-ratio:16/9;background:#000;border-radius:12px;overflow:hidden}.yt-player iframe{width:100%;height:100%;border:0;display:block}.yt-info h2{font-size:18px;line-height:1.3;margin:10px 0 2px}.yt-info small{opacity:.8;font-size:14px}.yt-acts{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:10px}.yt-acts button{border:0;border-radius:20px;padding:9px 16px;font-weight:700;color:#fff;cursor:pointer;background:linear-gradient(90deg,var(--accent2),var(--accent))}.yt-acts a{color:#fff;font-weight:600;font-size:14px}.yt-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px}.yt-v{cursor:pointer}.yt-th{aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:#000}.yt-th img{width:100%;height:100%;object-fit:cover;display:block}.yt-vt{padding:8px 2px}.yt-vt b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:15px;line-height:1.3}.yt-vt small{display:block;opacity:.75;font-size:13px;margin-top:3px}.yt-note{text-align:center;opacity:.85;font-size:14px;padding:14px 8px}`;
document.head.appendChild(st);
const card=document.createElement("section");card.className="glass yt-card";card.id="yt-card";card.innerHTML=`<div class="yt-head"><b>▶️ YouTube</b><span>Tonton video YouTube kegemaran anda di sini.</span></div><div class="yt-search"><input id="yt-input" type="text" placeholder="Cari video atau tampal pautan YouTube..."><button type="button" id="yt-go">Cari</button></div><button type="button" id="yt-open" class="yt-sharebtn">▶️ Buka YouTube Home</button>`;comp.after(card);
const ov=document.createElement("div");ov.id="pgYT";ov.setAttribute("aria-hidden","true");ov.innerHTML=`<div class="yt-top"><button type="button" id="ytBack" class="yt-ib" aria-label="Kembali">‹</button><form id="ytForm" class="yt-sf"><input id="ytQ" type="search" placeholder="Cari di YouTube..."><button type="submit">🔍</button></form></div><div id="ytChips" class="yt-chips"></div><div id="ytWatch" class="yt-watch" hidden><div class="yt-player"><iframe id="ytFrame" allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div><div class="yt-info"><h2 id="ytTitle"></h2><small id="ytChan"></small><div class="yt-acts"><button type="button" id="ytShare">Kongsi ke MyChat</button><a id="ytOpen" target="_blank" rel="noopener">Buka di YouTube</a></div></div></div><div id="ytGrid" class="yt-grid"></div><p id="ytNote" class="yt-note"></p>`;document.body.appendChild(ov);
const lo=document.querySelector("nav.side .logout");if(lo){const a=document.createElement("a");a.href="#";a.setAttribute("data-open-yt","");a.innerHTML='<span class="i">▶️</span>YouTube';lo.before(a)}
const sync=()=>{card.style.display=comp.style.display==="none"?"none":""};new MutationObserver(sync).observe(comp,{attributes:true,attributeFilter:["style"]});sync();
window.MyChatShareYT=id=>{const c=document.getElementById("cmp");if(!c)return;c.value="https://youtu.be/"+id;c.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:true}));};
const ytIdIn=t=>{const m=t.match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/);return m?m[1]:null};
function embedLinks(){document.querySelectorAll("main .post").forEach(a=>{if(a.querySelector(".yt-post"))return;const m=a.querySelector(".msg");if(!m)return;const id=ytIdIn(m.textContent);if(!id)return;const d=document.createElement("div");d.className="yt-post";d.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+id+'" allowfullscreen></iframe>';m.after(d);if(/^\s*https?:\/\/\S+\s*$/.test(m.textContent))m.style.display="none";});}
new MutationObserver(embedLinks).observe(main,{childList:true,subtree:true});embedLinks();
/* >>> ISI API KEY YOUTUBE KAU DI SINI (ganti yang lama) <<< */
const YT_API_KEY="AIzaSyBLPUcW-858LcsxgkkA3i5wB8aOmoORUFs";
(()=>{const $=id=>document.getElementById(id);const FALLBACK=["dQw4w9WgXcQ","9bZkp7q19f0","kJQP7kiw5Fk","JGwWNGJdvx8","RgKAFK5djSk","fJ9rUzIMcZQ","60ItHLz5WEA","OPf0YbXqDm0","jNQXAC9IVRw","YQHsXMglC9A"];const CHIPS=[["Home",""],["🔴 Live","__live"],["Lagu Melayu","lagu melayu"],["Muzik","muzik terbaru"],["Berita","berita Malaysia"],["Permainan","gameplay"],["Resepi","resepi masakan"],["Podcast","podcast Melayu"]];let list=[],cur=null,homeLoaded=false;
const dec=s=>{const t=document.createElement("textarea");t.innerHTML=s;return t.value};const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));const ytId=t=>{const m=t.match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/);return m?m[1]:null};const note=t=>{$("ytNote").textContent=t||""};
function card2(v,i){return '<div class="yt-v" data-i="'+i+'"><div class="yt-th"><img loading="lazy" src="https://i.ytimg.com/vi/'+v.id+'/mqdefault.jpg"></div><div class="yt-vt"><b>'+esc(v.title)+'</b><small>'+esc(v.chan||"")+'</small></div></div>'}
function render(items,n){list=items;$("ytGrid").innerHTML=items.map(card2).join("");note(n)}
async function oembed(id){try{const r=await fetch("https://www.youtube.com/oembed?format=json&url="+encodeURIComponent("https://www.youtube.com/watch?v="+id));if(!r.ok)throw 0;const d=await r.json();return{id:id,title:d.title,chan:d.author_name}}catch(e){return{id:id,title:"Video YouTube",chan:""}}}
async function api(path){const r=await fetch("https://www.googleapis.com/youtube/v3/"+path+"&key="+YT_API_KEY);if(!r.ok)throw new Error("api");return r.json()}
async function loadHome(){$("ytGrid").innerHTML="";note("Memuatkan…");if(YT_API_KEY){try{const d=await api("videos?part=snippet&chart=mostPopular&regionCode=MY&maxResults=24");render(d.items.map(i=>({id:i.id,title:dec(i.snippet.title),chan:dec(i.snippet.channelTitle)})));homeLoaded=true;return}catch(e){}}const v=await Promise.all(FALLBACK.map(oembed));render(v,"Senarai contoh. Letak API key untuk Home sebenar.");homeLoaded=true}
async function search(q){const isLive=q==="__live";const id=isLive?null:ytId(q);if(id){play(await oembed(id));return}if(!YT_API_KEY){note("Carian perlu API key.");return}$("ytGrid").innerHTML="";note(isLive?"Mencari siaran LIVE…":"Mencari…");try{const extra=isLive?"&eventType=live&order=viewCount":"&q="+encodeURIComponent(q);const d=await api("search?part=snippet&type=video&maxResults=24&regionCode=MY&safeSearch=moderate"+extra);render(d.items.map(i=>({id:i.id.videoId,title:dec(i.snippet.title),chan:dec(i.snippet.channelTitle)})),d.items.length?"":"Tiada siaran LIVE dijumpai.")}catch(e){note("Carian gagal. Semak API key.")}}
function play(v){cur=v;$("ytFrame").src="https://www.youtube-nocookie.com/embed/"+v.id+"?autoplay=1&rel=0&playsinline=1";$("ytTitle").textContent=v.title;$("ytChan").textContent=v.chan||"";$("ytOpen").href="https://www.youtube.com/watch?v="+v.id;$("ytWatch").hidden=false;$("pgYT").scrollTop=0}
function stop(){$("ytFrame").src="";$("ytWatch").hidden=true;cur=null}
function open(q){const p=$("pgYT");p.classList.add("show");p.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";$("ytQ").value=q==="__live"?"":(q||"");if(q){search(q);if(ytId(q)&&!homeLoaded)loadHome()}else if(!homeLoaded)loadHome()}
function close(){stop();const p=$("pgYT");p.classList.remove("show");p.setAttribute("aria-hidden","true");document.body.style.overflow=""}
$("ytChips").innerHTML=CHIPS.map(c=>'<button type="button" data-q="'+esc(c[1])+'">'+c[0]+'</button>').join("");$("ytChips").onclick=e=>{const b=e.target.closest("button");if(!b)return;stop();$("ytQ").value=b.dataset.q==="__live"?"":b.dataset.q;if(b.dataset.q)search(b.dataset.q);else loadHome()};
$("ytGrid").onclick=e=>{const c=e.target.closest(".yt-v");if(c)play(list[+c.dataset.i])};$("ytBack").onclick=()=>{if(cur)stop();else close()};$("ytForm").onsubmit=e=>{e.preventDefault();const q=$("ytQ").value.trim();stop();if(q)search(q);else loadHome();$("ytQ").blur()};
$("ytShare").onclick=()=>{if(!cur)return;const id=cur.id;close();if(typeof window.MyChatShareYT==="function")window.MyChatShareYT(id)};
$("yt-go").onclick=()=>open($("yt-input").value.trim());$("yt-input").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();open($("yt-input").value.trim())}});$("yt-open").onclick=()=>open("");document.addEventListener("click",e=>{if(e.target.closest("[data-open-yt]")){e.preventDefault();e.stopPropagation();open("")}},true);})();})();

/* ---------- AUTH (log masuk - local) ---------- */
(()=>{const $=i=>document.getElementById(i),auth=$("auth");if(!auth)return;let mode="login",view="welcome",mem=[];const SES="mychat_session";
const users=()=>{try{return JSON.parse(localStorage.getItem("mychat_users")||"[]")}catch(e){return mem}};const saveU=u=>{mem=u;try{localStorage.setItem("mychat_users",JSON.stringify(u))}catch(e){}};const okEmail=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const show=(id,on)=>{const el=$(id);if(el)el.classList.toggle("ahide",!on)};
function say(t,ok){const m=$("aMsg");if(!m)return;m.textContent=t||"";m.className=t?(ok?"ok":"err"):""}
function render(){const f=view==="form",su=mode==="signup";show("aWelcome",!f);show("aFormWrap",f);show("aBack",f);show("aFName",su);show("aExtra",!su);const s=$("aSubmit");if(s)s.textContent=su?"SIGN UP":"SIGN IN";const p=$("aPass");if(p)p.autocomplete=su?"new-password":"current-password";const al=$("aAlt");if(al&&al.firstChild)al.firstChild.textContent=su?"Sudah ada akaun? ":"Belum ada akaun? ";const tg=$("aToggle");if(tg)tg.textContent=su?"Log masuk":"Daftar sekarang";say("")}
function showAuth(){try{localStorage.removeItem(SES)}catch(e){}view="welcome";mode="login";const p=$("aPass");if(p)p.value="";auth.style.display="";document.body.style.overflow="hidden";render()}
function enter(u){try{localStorage.setItem(SES,u.email)}catch(e){}auth.style.display="none";document.body.style.overflow="";const h=document.querySelector("nav.side a");if(h)h.click();scrollTo(0,0)}
const aIn=$("aIn"),aUp=$("aUp"),aTg=$("aToggle"),aBk=$("aBack"),aEye=$("aEye"),aForm=$("aForm"),aFg=$("aForgot"),aG=$("aGoogle");
if(aIn)aIn.onclick=()=>{mode="login";view="form";render()};if(aUp)aUp.onclick=()=>{mode="signup";view="form";render()};if(aTg)aTg.onclick=()=>{mode=mode==="login"?"signup":"login";render()};if(aBk)aBk.onclick=()=>{view="welcome";render()};
if(aEye)aEye.onclick=()=>{const p=$("aPass"),h=p.type==="password";p.type=h?"text":"password";const sl=$("aSlash");if(sl)sl.style.display=h?"none":"";aEye.setAttribute("aria-label",h?"Sembunyi kata laluan":"Tunjuk kata laluan")};
if(aForm)aForm.onsubmit=e=>{e.preventDefault();const name=$("aName").value.trim(),email=$("aEmail").value.trim().toLowerCase(),pass=$("aPass").value,all=users();if(mode==="signup"&&!name)return say("Masukkan nama anda.");if(!okEmail(email))return say("Masukkan emel yang sah.");if(mode==="signup"){if(pass.length<6)return say("Kata laluan minimum 6 aksara.");if(all.some(x=>x.email===email))return say("Emel ini sudah didaftarkan.");const u={name,email,pass};all.push(u);saveU(all);return enter(u)}if(!pass)return say("Masukkan kata laluan.");const u=all.find(x=>x.email===email);if(!u)return say("Akaun tidak dijumpai. Daftar dahulu.");if(u.pass!==pass)return say("Kata laluan salah.");enter(u)};
if(aFg)aFg.onclick=()=>{const email=$("aEmail").value.trim().toLowerCase();if(!okEmail(email))return say("Taip emel dahulu, kemudian tekan semula.");if(!users().some(x=>x.email===email))return say("Emel ini belum didaftarkan.");say("Pautan set semula dihantar (demo).",true)};
if(aG)aG.onclick=()=>enter({name:"Pengguna Google",email:"google.user@gmail.com"});
document.addEventListener("click",e=>{if(e.target.closest(".logout,[data-a=login]"))showAuth()},true);
let has=false;try{has=!!localStorage.getItem(SES)}catch(e){}if(has){auth.style.display="none"}else{document.body.style.overflow="hidden"}render();})();

/* ---------- PROFIL SAYA ---------- */
(()=>{const root=document.getElementById('pgProfil');if(!root)return;const $=id=>document.getElementById(id);const MAX=5*1024*1024,st={avatar:null,bg:null,privasi:'Awam'};const defAva=$('pfAva').innerHTML;
function toast(m){const t=$('pfToast');if(!t)return;t.textContent=m;t.classList.add('show');clearTimeout(toast.i);toast.i=setTimeout(()=>t.classList.remove('show'),2500)}
function bukaProfil(){root.classList.add('show');root.setAttribute('aria-hidden','false');root.scrollTop=0}function tutupProfil(){root.classList.remove('show');root.setAttribute('aria-hidden','true')}
window.MyChatProfil={buka:bukaProfil,tutup:tutupProfil};const bk=$('pfBack');if(bk)bk.onclick=tutupProfil;
document.addEventListener('click',e=>{if(e.target.closest('[data-open-profil]')){e.preventDefault();e.stopPropagation();bukaProfil()}},true);
function readImg(f,cb){if(!f)return;if(!['image/jpeg','image/png'].includes(f.type))return toast('Hanya JPG atau PNG dibenarkan.');if(f.size>MAX)return toast('Saiz fail melebihi 5MB.');const r=new FileReader();r.onload=()=>cb(r.result);r.readAsDataURL(f)}
const bA=$('pfBtnAva'),fA=$('pfFileAva');if(bA&&fA){bA.onclick=()=>fA.click();fA.onchange=e=>readImg(e.target.files[0],u=>{st.avatar=u;$('pfAva').innerHTML='<img src="'+u+'" alt="Gambar profil">';})}
const openBg=()=>{const f=$('pfFileBg');f&&f.click()};const bB=$('pfBtnBg'),dr=$('pfDrop');if(bB)bB.onclick=openBg;if(dr){dr.onclick=openBg;dr.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openBg()}};dr.ondragover=e=>e.preventDefault();dr.ondrop=e=>{e.preventDefault();readImg(e.dataTransfer.files[0],setBg)}}
const fB=$('pfFileBg');if(fB)fB.onchange=e=>readImg(e.target.files[0],setBg);
function setBg(u){st.bg=u;const d=$('pfDrop');d.querySelectorAll('img').forEach(i=>i.remove());d.insertAdjacentHTML('afterbegin','<img src="'+u+'" alt="Gambar latar">');const tx=$('pfDropTxt');if(tx)tx.style.display='none'}
const seg=$('pfSeg');if(seg)seg.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;st.privasi=b.dataset.v;seg.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))});
function chk(i,e,ok){$(i).classList.toggle('invalid',!ok);$(e).style.display=ok?'none':'block';return ok}
function validate(){const a=chk('pfNama','pfErrNama',$('pfNama').value.trim().length>0);const b=chk('pfUser','pfErrUser',/^[a-z0-9_.]{3,20}$/.test($('pfUser').value.trim()));const w=$('pfWeb').value.trim();const c=chk('pfWeb','pfErrWeb',!w||/^https?:\/\/.+\..+/.test(w));return a&&b&&c}
const sv=$('pfSave');if(sv)sv.onclick=()=>{if(!validate())return toast('Sila semak ruangan yang bertanda.');const j=document.querySelector('input[name=pfJantina]:checked');const data={namaPenuh:$('pfNama').value.trim(),namaPengguna:$('pfUser').value.trim(),biografi:$('pfBio').value.trim(),jantina:j?j.value:'',tarikhLahir:$('pfLahir').value,lokasi:$('pfLokasi').value.trim(),minat:$('pfMinat').value.trim(),mediaSosial:$('pfSosial').value.trim(),lamanWeb:$('pfWeb').value.trim(),petikan:$('pfKata').value.trim(),profil:st.privasi,siapaLihat:$('pfLihat').value,siapaMesej:$('pfMesej').value,gambarProfil:st.avatar,gambarLatar:st.bg};console.log('Data profil:',data);toast('Profil berjaya disimpan.')};
const rs=$('pfReset');if(rs)rs.onclick=()=>{$('pfForm').reset();st.avatar=null;st.bg=null;st.privasi='Awam';$('pfAva').innerHTML=defAva;const d=$('pfDrop');d.querySelectorAll('img').forEach(i=>i.remove());const tx=$('pfDropTxt');if(tx)tx.style.display='';seg.querySelectorAll('button').forEach((x,i)=>x.classList.toggle('on',i===0));['pfNama','pfUser','pfWeb'].forEach(i=>$(i).classList.remove('invalid'));root.querySelectorAll('.pf-err').forEach(e=>e.style.display='none');toast('Borang telah disetkan semula.');};})();

/* ---------- TAB + CIPTA HANTARAN (tanpa Chat Room lama) ---------- */
(()=>{const $=id=>document.getElementById(id);const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));const toast=m=>{const t=$('toast');if(!t)return;t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),2000)};
const open=id=>{const p=$(id);if(!p)return;p.classList.add('show');p.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'};const shut=id=>{const p=$(id);if(!p)return;p.classList.remove('show');p.setAttribute('aria-hidden','true');document.body.style.overflow=''};
const tabs=$('mcTabs'),top=$('mcTop'),comp=document.querySelector('main .composer');if(tabs){const setTab=t=>tabs.querySelectorAll('button').forEach(x=>x.classList.toggle('a',x.dataset.t===t));tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;setTab(b.dataset.t);if(b.dataset.t==='room'){if(window.openChatRoom)window.openChatRoom('Chat Room')}else if(b.dataset.t==='radio'){const a=[...document.querySelectorAll('nav.side a')].find(x=>/Radio/.test(x.textContent));a&&a.click()}else{const y=$('yt-open');y?y.click():toast('Modul YouTube belum dimuatkan')}});document.addEventListener('click',e=>{const a=e.target.closest('nav.side a,.bottom a');if(a&&!/Radio/.test(a.textContent))setTab(/Home/.test(a.textContent)?'room':'')});}
if(comp&&top){const sync=()=>{top.style.display=comp.style.display==='none'?'none':''};new MutationObserver(sync).observe(comp,{attributes:true,attributeFilter:['style']});sync()}
document.addEventListener('click',e=>{if(e.target.closest('.bottom .plus')){e.preventDefault();e.stopPropagation();open('pgCreate')}},true);const cb=$('crBack');if(cb)cb.onclick=()=>shut('pgCreate');
const cap=$('crCap'),acts=()=>document.querySelectorAll('main .composer .actions button');
function share(i){const c=$('cmp');if(!c)return;c.value=cap?cap.value.trim():'';shut('pgCreate');if(i==null)c.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));else acts()[i]&&acts()[i].click();if(cap)cap.value=''}
const grid=$('crGrid');if(grid)grid.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;if(k==='img')share(0);else if(k==='vid')share(1);else if(k==='status'||k==='quote'){if(cap){cap.placeholder=k==='quote'?'❝ Tulis kata-kata anda...':'✏️ Tulis status anda...';cap.focus()}}else if(!b.querySelector('.live'))toast('Ciri ini akan datang')});
const cs=$('crShare');if(cs)cs.onclick=()=>share(null);})();

/* ---------- LIVE KAMERA ---------- */
(()=>{const $=id=>document.getElementById(id);const st=document.createElement('style');st.textContent=`#pgLive{display:none;position:fixed;inset:0;z-index:10001;background:#000;color:#fff}#pgLive.show{display:block}#pgLive video{width:100%;height:100%;object-fit:cover;background:#000}#lvTop{position:absolute;top:calc(12px + env(safe-area-inset-top,0px));left:12px;right:12px;display:flex;align-items:center;gap:10px}#lvTop .tag{background:#e5252a;border-radius:8px;padding:4px 10px;font-weight:800;display:none}#pgLive.on .tag{display:block}#lvBot{position:absolute;left:0;right:0;bottom:calc(24px + env(safe-area-inset-bottom,0px));display:flex;gap:12px;justify-content:center;padding:0 16px}#lvBot button,#lvTop button{border:0;border-radius:26px;padding:14px 22px;font-weight:800;font-size:16px;color:#fff;cursor:pointer;background:#2a6bff}#lvGo{background:#e5252a!important}#lvTop .x{width:44px;height:44px;padding:0;border-radius:50%;background:rgba(0,0,0,.5)}#lvMsg{position:absolute;left:16px;right:16px;top:30%;text-align:center;font-weight:600;text-shadow:0 1px 6px #000}`;document.head.appendChild(st);
const pg=document.createElement('div');pg.id='pgLive';pg.setAttribute('aria-hidden','true');pg.innerHTML='<video id="lvVid" autoplay playsinline muted></video><div id="lvMsg"></div><div id="lvTop"><button class="x" id="lvX" aria-label="Tutup">✕</button><span class="tag">● LIVE</span><span id="lvT"></span></div><div id="lvBot"><button id="lvFlip">🔄</button><button id="lvGo">▶ Mula Live</button></div>';document.body.appendChild(pg);
let stream=null,rec=null,chunks=[],tm=null,t0=0,facing='user',live=false;const msg=t=>$('lvMsg').textContent=t||'';
async function cam(){stopTracks();if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return msg('Pelayar tidak menyokong kamera (perlu HTTPS).');try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:facing},audio:true});$('lvVid').srcObject=stream;msg('')}catch(e){msg('Kamera/mikrofon tidak dibenarkan. Benarkan akses dalam tetapan pelayar.')}}
function stopTracks(){if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}}
function start(){if(!stream)return;chunks=[];try{rec=new MediaRecorder(stream)}catch(e){return msg('Rakaman tidak disokong.')}rec.ondataavailable=e=>e.data.size&&chunks.push(e.data);rec.onstop=()=>{if(!chunks.length)return;const b=new Blob(chunks,{type:rec.mimeType||'video/webm'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='mychat-live.webm';document.body.appendChild(a);a.click();a.remove()};rec.start(1000);live=true;pg.classList.add('on');$('lvGo').textContent='■ Tamat Live';t0=Date.now();tm=setInterval(()=>{const s=(Date.now()-t0)/1000|0;$('lvT').textContent=String(s/60|0).padStart(2,'0')+':'+String(s%60).padStart(2,'0')},500)}
function end(){live=false;clearInterval(tm);$('lvT').textContent='';pg.classList.remove('on');$('lvGo').textContent='▶ Mula Live';if(rec&&rec.state!=='inactive')rec.stop()}
function openLive(){pg.classList.add('show');pg.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';cam()}
function closeLive(){if(live)end();stopTracks();pg.classList.remove('show');pg.setAttribute('aria-hidden','true');document.body.style.overflow=''}
$('lvX').onclick=closeLive;$('lvGo').onclick=()=>live?end():start();$('lvFlip').onclick=()=>{if(live)return;facing=facing==='user'?'environment':'user';cam()};
document.addEventListener('click',e=>{const b=e.target.closest('#crGrid button');if(b&&b.querySelector('.live')){e.preventDefault();e.stopPropagation();const c=$('pgCreate');if(c){c.classList.remove('show');c.setAttribute('aria-hidden','true')}openLive()}},true);})();

/* ---------- PAPAN VIDEO FULLSCREEN TIKTOK (1x sahaja - yang bersih) ---------- */
(()=>{try{const P=document.getElementById("papanVideo");const S=document.getElementById("papanVideoScroll");if(!P||!S||P.dataset.pvx)return;P.dataset.pvx="1";
const q=(r,s)=>r.querySelector(s);const toast=m=>{const t=document.getElementById("toast");if(!t)return;t.textContent=m;t.classList.add("on");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("on"),1800)};
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));const parse=s=>{s=String(s).trim().toLowerCase();return s.endsWith("k")?Math.round(parseFloat(s)*1000):(parseInt(s.replace(/\D/g,""),10)||0)};const fmt=n=>n<1000?String(n):n<10000?n.toLocaleString("en-US"):(n/1000).toFixed(1).replace(/\.0$/,"")+"k";const txt=(it,sel)=>(q(it,sel)||{}).textContent||"";
const cnt=q(P,".pnl-h .cnt");if(cnt)cnt.remove();const its=Array.from(S.querySelectorAll(".pv-item"));if(!its.length)return;
const st2=its.map(it=>{const g=a=>{const el=q(it,'[data-act="'+a+'"] span');return{el,txt:el?el.textContent:"0",n:el?parse(el.textContent):0,d:0}};const v=q(it,"video");return{it,like:g("like"),comment:g("comment"),share:g("share"),liked:false,shared:false,followed:false,c:[],src:v?(v.currentSrc||v.getAttribute("src")||""):"",poster:v?(v.getAttribute("poster")||""):"",av:txt(it,".pv-av"),name:txt(it,".pv-user b"),cap:txt(it,".pv-cap").trim()}});
const ct=o=>o.d?fmt(o.n+o.d):o.txt;
const css=document.createElement("style");css.textContent=`#pvfs{position:fixed;top:0;left:0;width:100%;height:var(--pvfh,100vh);z-index:2147483600;background:#000;display:none;color:#fff}#pvfs.show{display:block}#pvfs *{box-sizing:border-box}#pvfs .pvf-list{height:100%;width:100%;max-width:calc(var(--pvfh,100vh)*9/16);margin:0 auto;overflow-y:auto;scroll-snap-type:y mandatory;overscroll-behavior:contain;scrollbar-width:none}#pvfs .pvf-list::-webkit-scrollbar{display:none}#pvfs .pvf-s{position:relative;height:var(--pvfh,100vh);scroll-snap-align:start;scroll-snap-stop:always;background:#000;overflow:hidden}#pvfs .pvf-s::after{content:"";position:absolute;left:0;right:0;bottom:0;height:45%;pointer-events:none;background:linear-gradient(transparent,rgba(0,0,0,.65))}#pvfs .pvf-v{width:100%;height:100%;object-fit:cover;display:block;background:#000}#pvfs .pvf-x{position:absolute;top:calc(12px + env(safe-area-inset-top,0px));left:12px;z-index:20;width:42px;height:42px;border-radius:50%;border:1.5px solid rgba(255,255,255,.7);background:rgba(0,0,0,.45);color:#fff;font-size:20px;cursor:pointer}#pvfs .pvf-pz{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:64px;opacity:0;pointer-events:none;z-index:4}#pvfs .pvf-s.paused .pvf-pz{opacity:.85}#pvfs .pvf-h{position:absolute;left:50%;top:45%;font-size:90px;pointer-events:none;z-index:5;opacity:0;transform:translate(-50%,-50%) scale(0)}#pvfs .pvf-h.go{animation:pvfHeart .7s ease-out}@keyframes pvfHeart{0%{transform:translate(-50%,-50%) scale(.2);opacity:0}25%{transform:translate(-50%,-50%) scale(1.2);opacity:1}100%{transform:translate(-50%,-95%) scale(1);opacity:0}}#pvfs .pvf-r{position:absolute;right:10px;bottom:calc(90px + env(safe-area-inset-bottom,0px));z-index:6;display:flex;flex-direction:column;gap:18px;align-items:center}#pvfs .pvf-a{background:none;border:0;color:#fff;display:flex;flex-direction:column;align-items:center;gap:2px;cursor:pointer;font-size:34px;line-height:1;text-shadow:0 1px 5px rgba(0,0,0,.8);padding:2px}#pvfs .pvf-a small{font-size:12px;font-weight:700}#pvfs .pvf-b{position:absolute;left:14px;right:84px;bottom:calc(26px + env(safe-area-inset-bottom,0px));z-index:6;text-shadow:0 1px 4px rgba(0,0,0,.85)}#pvfs .pvf-u{display:flex;align-items:center;gap:8px;margin-bottom:8px}#pvfs .pvf-av{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;font-size:22px;background:rgba(255,255,255,.2);border:2px solid #fff}#pvfs .pvf-f{border:1.5px solid #fff;background:rgba(229,37,42,.9);color:#fff;border-radius:6px;padding:4px 12px;font-weight:700;font-size:13px;cursor:pointer}#pvfs .pvf-f.on{background:rgba(255,255,255,.2)}#pvfs .pvf-b p{margin:0;font-size:15px;line-height:1.35}#pvfs .pvf-sh{position:absolute;left:50%;transform:translateX(-50%);bottom:0;width:100%;max-width:calc(var(--pvfh,100vh)*9/16);height:62%;display:none;flex-direction:column;background:rgba(14,20,52,.98);border-radius:18px 18px 0 0;z-index:30;border-top:1.5px solid rgba(255,255,255,.4)}#pvfs .pvf-sh.show{display:flex}#pvfs .pvf-shh{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-bottom:1px solid rgba(255,255,255,.2)}#pvfs .pvf-shx{background:none;border:0;color:#fff;font-size:18px;cursor:pointer}#pvfs .pvf-shl{flex:1;overflow-y:auto;padding:8px 16px}#pvfs .pvf-cm{padding:6px 0;font-size:14px;line-height:1.35}#pvfs .pvf-cm b{color:#9cc2ff;margin-right:6px}#pvfs .pvf-em{text-align:center;opacity:.8;padding:20px 0;font-size:14px}#pvfs .pvf-shi{display:flex;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid rgba(255,255,255,.2)}#pvfs .pvf-shi input{flex:1;min-width:0;height:42px;border-radius:21px;border:1.5px solid rgba(255,255,255,.4);background:rgba(255,255,255,.1);color:#fff;padding:0 14px;font-size:16px;outline:0}#pvfs .pvf-shi button{width:46px;height:42px;border-radius:21px;border:0;background:linear-gradient(90deg,#7b3cff,#2f5bff);color:#fff;font-size:18px;cursor:pointer}#papanVideo .pv-vid,#papanVideo .pv-item{cursor:pointer}#toast{z-index:2147483647!important}`;document.head.appendChild(css);
const ov=document.createElement("div");ov.id="pvfs";ov.setAttribute("aria-hidden","true");ov.innerHTML='<button type="button" class="pvf-x" aria-label="Tutup">✕</button>'+'<div class="pvf-list">'+st2.map((s,i)=>'<section class="pvf-s" data-i="'+i+'"><video class="pvf-v" src="'+esc(s.src)+'" poster="'+esc(s.poster)+'" loop playsinline webkit-playsinline preload="metadata"></video><div class="pvf-pz">▶</div><div class="pvf-h">❤️</div><div class="pvf-r"><button type="button" class="pvf-a" data-a="like"><span class="e">🤍</span><small>'+esc(ct(s.like))+'</small></button><button type="button" class="pvf-a" data-a="comment"><span class="e">💬</span><small>'+esc(ct(s.comment))+'</small></button><button type="button" class="pvf-a" data-a="share"><span class="e">↗️</span><small>'+esc(ct(s.share))+'</small></button></div><div class="pvf-b"><div class="pvf-u"><span class="pvf-av">'+esc(s.av||"😎")+'</span><b>'+esc(s.name)+'</b><button type="button" class="pvf-f" data-a="follow">Follow</button></div><p>'+esc(s.cap)+'</p></div></section>').join("")+'</div>'+'<div class="pvf-sh"><div class="pvf-shh"><b>💬 Komen</b><button type="button" class="pvf-shx">✕</button></div><div class="pvf-shl"></div><div class="pvf-shi"><input type="text" placeholder="Tulis komen..." maxlength="200"><button type="button">➤</button></div></div>';document.body.appendChild(ov);
const list=q(ov,".pvf-list"),sh=q(ov,".pvf-sh"),shl=q(ov,".pvf-shl"),shin=q(ov,".pvf-shi input");const slides=Array.from(ov.querySelectorAll(".pvf-s"));const vids=slides.map(s=>q(s,"video"));let idx=0;const isOpen=()=>ov.classList.contains("show");const setH=()=>ov.style.setProperty("--pvfh",window.innerHeight+"px");setH();window.addEventListener("resize",()=>{if(!isOpen()||sh.classList.contains("show"))return;setH();list.scrollTop=idx*list.clientHeight});
function sync(i){const s=st2[i];["like","comment","share"].forEach(a=>{if(s[a].el)s[a].el.textContent=ct(s[a])});const sl=slides[i];const b=a=>q(sl,'[data-a="'+a+'"]');q(b("like"),"small").textContent=ct(s.like);q(b("like"),".e").textContent=s.liked?"❤️":"🤍";b("like").classList.toggle("on",s.liked);q(b("comment"),"small").textContent=ct(s.comment);q(b("share"),"small").textContent=ct(s.share);const f=b("follow");f.textContent=s.followed?"Diikuti":"Follow";f.classList.toggle("on",s.followed);const pf=q(s.it,".pv-follow");if(pf){pf.textContent=s.followed?"Diikuti":"Follow";pf.classList.toggle("on",s.followed)}}
st2.forEach((_,i)=>sync(i));
function like(i,forceOn){const s=st2[i];s.liked=forceOn?true:!s.liked;s.like.d=s.liked?1:0;sync(i);if(s.liked){const h=q(slides[i],".pvf-h");h.classList.remove("go");void h.offsetWidth;h.classList.add("go")}}
function addComment(i,t){st2[i].c.push({n:"Saya",t});st2[i].comment.d++;sync(i);if(isOpen()&&idx===i)renderSheet()}
function renderSheet(){const c=st2[idx].c;shl.innerHTML=c.length?c.map(m=>'<div class="pvf-cm"><b>'+esc(m.n)+"</b>"+esc(m.t)+"</div>").join(""):'<p class="pvf-em">Jadilah yang pertama komen 💬</p>';shl.scrollTop=shl.scrollHeight}
function openSheet(){renderSheet();sh.classList.add("show")}function closeSheet(){sh.classList.remove("show");if(shin)shin.blur();setH();list.scrollTop=idx*list.clientHeight}
async function share(i){const s=st2[i],url=location.href.split("#")[0]+"#video-"+(i+1);let ok=false;if(navigator.share){try{await navigator.share({title:"MyChat",text:s.cap||"Video MyChat",url});ok=true}catch(e){if(e&&e.name==="AbortError")return}}if(!ok){try{await navigator.clipboard.writeText(url);toast("🔗 Pautan disalin");ok=true}catch(e){window.prompt("Salin pautan:",url);ok=true}}if(ok&&!s.shared){s.shared=true;s.share.d++;sync(i)}}
function playActive(){vids.forEach((v,i)=>{if(i===idx){v.muted=false;const p=v.play();if(p&&p.catch)p.catch(()=>{v.muted=true;v.play().catch(()=>{})})}else v.pause();slides[i].classList.toggle("paused",i===idx&&v.paused)})}
if("IntersectionObserver" in window){const io=new IntersectionObserver(es=>{es.forEach(e=>{if(!e.isIntersecting||e.intersectionRatio<0.6)return;const n=slides.indexOf(e.target);if(n>-1&&n!==idx){idx=n;if(sh.classList.contains("show"))renderSheet()}if(isOpen())playActive()})},{root:list,threshold:[0.6]});slides.forEach(s=>io.observe(s))}
function open(i,withSheet){if(isOpen())return;idx=i;setH();try{history.pushState({pvx:1},"")}catch(e){}ov.classList.add("show");ov.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";its.forEach(it=>{const v=q(it,"video");if(v)v.pause()});void list.offsetHeight;list.scrollTop=idx*list.clientHeight;playActive();if(withSheet)openSheet()}
function hide(){if(!isOpen())return;ov.classList.remove("show");ov.setAttribute("aria-hidden","true");document.body.style.overflow="";vids.forEach(v=>v.pause());sh.classList.remove("show");panelPlay()}
function close(){if(history.state&&history.state.pvx)history.back();else hide()}window.addEventListener("popstate",hide);
document.addEventListener("keydown",e=>{if(!isOpen())return;if(e.key==="Escape")close();if(e.key==="ArrowDown"){e.preventDefault();list.scrollTo({top:(idx+1)*list.clientHeight,behavior:"smooth"})}if(e.key==="ArrowUp"){e.preventDefault();list.scrollTo({top:(idx-1)*list.clientHeight,behavior:"smooth"})}});
let lastTap=0,tapT=null;ov.addEventListener("click",e=>{if(e.target.closest(".pvf-x")){close();return}if(e.target.closest(".pvf-shx")){closeSheet();return}if(e.target.closest(".pvf-shi button")){const t=shin.value.trim();if(t){addComment(idx,t);shin.value=""}return}if(e.target.closest(".pvf-sh"))return;const sl=e.target.closest(".pvf-s");if(!sl)return;const i=+sl.dataset.i;idx=i;const a=e.target.closest("[data-a]");if(a){const k=a.dataset.a;if(k==="like")like(i);else if(k==="comment")openSheet();else if(k==="share")share(i);else if(k==="follow"){st2[i].followed=!st2[i].followed;sync(i)}return}if(sh.classList.contains("show")){closeSheet();return}const now=Date.now();if(now-lastTap<300){clearTimeout(tapT);lastTap=0;like(i,true)}else{lastTap=now;tapT=setTimeout(()=>{const v=vids[i];if(v.paused)v.play().catch(()=>{});else v.pause();sl.classList.toggle("paused",v.paused)},300)}});
if(shin)shin.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();const t=shin.value.trim();if(t){addComment(idx,t);shin.value=""}}});
const pin=q(P,".lc-in input"),psend=q(P,".lc-in .lc-send");const panelIdx=()=>S.scrollHeight>S.clientHeight+4?Math.max(0,Math.min(its.length-1,Math.round(S.scrollTop/S.clientHeight))):0;
function panelPlay(){const c=panelIdx();its.forEach((it,k)=>{const v=q(it,"video");if(!v)return;if(k===c){v.muted=true;v.play().catch(()=>{})}else v.pause()})}
if("IntersectionObserver" in window){const pio=new IntersectionObserver(es=>{if(isOpen())return;es.forEach(e=>{const v=q(e.target,"video");if(!v)return;if(e.isIntersecting&&e.intersectionRatio>=0.6){v.muted=true;v.play().catch(()=>{})}else v.pause()})},{root:S,threshold:[0.6]});its.forEach(it=>pio.observe(it))}panelPlay();
function panelComment(){if(!pin)return;const t=pin.value.trim();if(!t)return;addComment(panelIdx(),t);pin.value="";toast("Komen dihantar 💬")}if(psend)psend.addEventListener("click",panelComment);if(pin)pin.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();panelComment()}});
P.addEventListener("click",e=>{const it=e.target.closest(".pv-item");if(!it)return;const i=its.indexOf(it);const act=e.target.closest(".pv-act");if(act){const a=act.dataset.act;if(a==="like")like(i);else if(a==="comment")open(i,true);else if(a==="share")share(i);return}if(e.target.closest(".pv-follow")){st2[i].followed=!st2[i].followed;sync(i);return}if(e.target.closest("button,a,input"))return;open(i,false)}); }catch(err){console.error("Papan video:",err)}})();

/* ---------- FIREBASE (feed + chat sebenar) ---------- */
/* >>> ISI firebaseConfig KAU DI SINI - jangan share kat orang <<< */
(async()=>{const firebaseConfig={apiKey:"AIzaSyB36EI5Aaj5mjF5TdXotAfrIck9i7bjCPA",authDomain:"mychat-baru.firebaseapp.com",projectId:"mychat-baru",storageBucket:"mychat-baru.firebasestorage.app",messagingSenderId:"102937606462",appId:"1:102937606462:web:9055e1881d378329ddd46f"};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));const toast=m=>{const t=$('#toast');if(!t)return;t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),2500)};
if(firebaseConfig.apiKey.startsWith('ISI')){toast('Isi firebaseConfig dahulu');return}
const B='https://www.gstatic.com/firebasejs/10.12.2/';const [A,AU,FS]=await Promise.all(['app','auth','firestore'].map(m=>import(B+'firebase-'+m+'.js')));
const app=A.initializeApp(firebaseConfig),auth=AU.getAuth(app),db=FS.getFirestore(app);let me=null,guest=false;const nm=()=>me.displayName||(me.email||'Pengguna').split('@')[0];const authEl=$('#auth');const showAuth=()=>{if(authEl){authEl.style.display='';document.body.style.overflow='hidden'}};const hideAuth=()=>{if(authEl){authEl.style.display='none';document.body.style.overflow=''}};
const st=document.createElement('style');st.textContent=`.fb-hide{display:none!important}#pgChatFirebase{display:none;position:fixed;inset:0;z-index:9990;flex-direction:column;color:#fff;background:linear-gradient(rgba(5,15,60,.72),rgba(5,15,60,.88)),var(--wall) center/cover no-repeat,#071538}#pgChatFirebase.show{display:flex}.c-top{display:flex;gap:12px;align-items:center;padding:calc(10px + env(safe-area-inset-top,0px)) 12px 10px;background:rgba(7,21,56,.9)}.c-ib{width:44px;height:44px;flex:none;border-radius:50%;border:2px solid #6fa8ff;background:#0a2a8a;color:#fff;font-size:22px;cursor:pointer}#cList{flex:1;overflow-y:auto;padding:8px 12px}#cConv{flex:1;display:flex;flex-direction:column;min-height:0}#cConv[hidden],#cList[hidden]{display:none}.c-u{display:flex;align-items:center;gap:12px;padding:12px;border-bottom:1px solid rgba(255,255,255,.2);cursor:pointer}.c-av{width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,#ffd9a8,#ff9fb6);display:grid;place-items:center;font-size:22px;overflow:hidden;flex:none}.c-av img{width:100%;height:100%;object-fit:cover}.c-u b{flex:1;min-width:0}.c-st{width:12px;height:12px;border-radius:50%;background:#7a869f}.c-st.on{background:#2be25a;box-shadow:0 0 8px #2be25a}#cMsgs{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px}.c-b{max-width:80%;padding:9px 14px;border-radius:18px;background:rgba(255,255,255,.18);align-self:flex-start;word-break:break-word}.c-b.me{align-self:flex-end;background:linear-gradient(90deg,var(--accent2),var(--accent))}.c-b small{display:block;opacity:.75}.c-b img,.c-b video{max-width:100%;border-radius:10px;display:block;margin-bottom:4px}.c-send{display:flex;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom,0px));background:rgba(7,21,56,.9)}.c-send input{flex:1;min-width:0;border:1.5px solid rgba(255,255,255,.5);background:rgba(255,255,255,.15);color:#fff;border-radius:22px;padding:0 14px;height:44px;font-size:16px;outline:0}.c-go{border:0;border-radius:22px;padding:0 18px;color:#fff;font-weight:700;background:linear-gradient(90deg,var(--accent2),var(--accent));cursor:pointer}`;document.head.appendChild(st);
const say=(t,ok)=>{const m=$('#aMsg');if(!m)return;m.textContent=t||'';m.className=t?(ok?'ok':'err'):''};const errs={'auth/invalid-credential':'Emel atau kata laluan salah.','auth/email-already-in-use':'Emel ini sudah didaftarkan.','auth/weak-password':'Kata laluan minimum 6 aksara.','auth/invalid-email':'Emel tidak sah.','auth/popup-closed-by-user':'Log masuk Google dibatalkan.','auth/unauthorized-domain':'Domain belum ditambah di Firebase > Authentication > Settings > Authorized domains.'};const fail=e=>say(errs[e.code]||('Ralat: '+e.code));
const aForm=$('#aForm');if(aForm)aForm.onsubmit=async e=>{e.preventDefault();const name=$('#aName').value.trim(),email=$('#aEmail').value.trim(),pass=$('#aPass').value,su=$('#aSubmit').textContent==='SIGN UP';if(su&&!name)return say('Masukkan nama anda.');if(!email||!pass)return say('Masukkan emel dan kata laluan.');try{if(su){const c=await AU.createUserWithEmailAndPassword(auth,email,pass);await AU.updateProfile(c.user,{displayName:name});await saveUser(c.user)}else await AU.signInWithEmailAndPassword(auth,email,pass)}catch(x){fail(x)}};
const aG=$('#aGoogle');if(aG)aG.onclick=()=>AU.signInWithPopup(auth,new AU.GoogleAuthProvider()).catch(fail);
const aFg=$('#aForgot');if(aFg)aFg.onclick=async()=>{const em=$('#aEmail').value.trim();if(!em)return say('Taip emel dahulu.');try{await AU.sendPasswordResetEmail(auth,em);say('Pautan set semula dihantar ke emel anda.',true)}catch(x){fail(x)}};
const gb=document.createElement('button');gb.className='alk alink';gb.id='aGuest';gb.type='button';gb.textContent='Lihat feed awam tanpa log masuk';const aw=$('#aWelcome');if(aw)aw.appendChild(gb);gb.onclick=()=>{guest=true;hideAuth()};
document.addEventListener('click',e=>{if(e.target.closest('.logout')){guest=false;AU.signOut(auth)}},true);
const saveUser=u=>FS.setDoc(FS.doc(db,'users',u.uid),{name:u.displayName||(u.email||'Pengguna').split('@')[0],photo:u.photoURL||'',online:true,lastSeen:FS.serverTimestamp()},{merge:true});
const setOn=v=>me&&FS.updateDoc(FS.doc(db,'users',me.uid),{online:v,lastSeen:FS.serverTimestamp()}).catch(()=>{});const isOn=u=>u.online&&Date.now()-(u.lastSeen?.toMillis?.()??Date.now())<150000;
setInterval(()=>document.visibilityState==='visible'&&setOn(true),60000);document.addEventListener('visibilitychange',()=>setOn(document.visibilityState==='visible'));addEventListener('pagehide',()=>setOn(false));
const CLOUD="lznwlc5h",PRESET="mychat_video";
async function upload(path,file){if(CLOUD.startsWith('ISI'))throw{code:'isi-cloudinary-dahulu'};const v=file.type.startsWith('video');if(file.size>(v?50:10)*1024*1024)throw{code:v?'video-melebihi-50MB':'foto-melebihi-10MB'};const fd=new FormData();fd.append('file',file);fd.append('upload_preset',PRESET);fd.append('folder',path);const r=await new Promise((ok,no)=>{const x=new XMLHttpRequest();x.open('POST','https://api.cloudinary.com/v1_1/'+CLOUD+'/auto/upload');x.upload.onprogress=e=>e.lengthComputable&&toast('Memuat naik '+Math.round(e.loaded/e.total*100)+'%');x.onload=()=>x.status<300?ok(JSON.parse(x.responseText)):no({code:'cloudinary-'+x.status});x.onerror=()=>no({code:'rangkaian'});x.send(fd)});return[r.secure_url,v?'v':'i']}
const pick=acc=>new Promise(ok=>{const i=document.createElement('input');i.type='file';i.accept=acc;i.onchange=()=>ok(i.files[0]);i.click()});
const main=$('main'),comp=$('.composer');const old=[...main.children].find(e=>e.tagName==='DIV'&&!e.className&&!e.id);if(old)old.classList.add('fb-hide');const fb=document.createElement('div');fb.id='fbFeed';fb.style.cssText='display:flex;flex-direction:column;gap:16px;min-width:0';(old||main.lastElementChild).after(fb);new MutationObserver(()=>{fb.style.display=comp.style.display==='none'?'none':'flex'}).observe(comp,{attributes:true,attributeFilter:['style']});
let posts=[],cm=null,cmList=[],unC=null;const ago=t=>{const s=(Date.now()-(t?.toMillis?.()??Date.now()))/1000;return s<60?'Baru sahaja':s<3600?Math.floor(s/60)+' minit lalu':s<86400?Math.floor(s/3600)+' jam lalu':Math.floor(s/86400)+' hari lalu'};const av=p=>p?`<img src="${esc(p)}" alt="" style="width:100%;height:100%;border-radius:50%;object-fit:cover">`:'😎';const mediaH=p=>!p.mediaURL?'':p.mediaType==='v'?`<div class="scene"><video src="${esc(p.mediaURL)}" controls playsinline preload="metadata"></video></div>`:`<div class="scene"><img src="${esc(p.mediaURL)}" alt="Foto" loading="lazy"></div>`;
const postH=p=>{const l=(p.likes||[]).includes(me?.uid);return `<article class="glass post" data-id="${p.id}"><header><div class="avatar sm">${av(p.photo)}</div><div><div class="who">${esc(p.name)}</div><div class="when">${ago(p.createdAt)} • 🌐</div></div>${me&&p.uid===me.uid?'<button class="more" data-a="del" aria-label="Padam">🗑️</button>':''}</header><p class="msg">${esc(p.msg).replace(/\n/g,'<br>')}</p>${mediaH(p)}<div class="stats">👍 <b>${(p.likes||[]).length}</b><span class="r">${p.cc||0} Komen</span></div>${cm===p.id?`<div class="cm">${cmList.map(c=>`<p><b>${esc(c.name)}</b> ${esc(c.text)}</p>`).join('')}<div class="send"><input class="cin" placeholder="Tulis komen..."><button class="btn" data-a="cadd">Hantar</button></div></div>`:''}<div class="react"><button data-a="like" class="${l?'on':''}">👍 Suka</button><button data-a="cm">💬 Komen</button><button data-a="share">↗ Kongsi</button></div></article>`};
function drawFeed(){const c=$('.cin',fb),v=c?.value,f=document.activeElement===c;fb.innerHTML=posts.length?posts.map(postH).join(''):'<div class="glass empty">Belum ada hantaran.<br>Jadilah yang pertama berkongsi!</div>';const n=$('.cin',fb);if(n&&v!=null){n.value=v;if(f)n.focus()}}
FS.onSnapshot(FS.query(FS.collection(db,'publicPosts'),FS.orderBy('createdAt','desc'),FS.limit(50)),s=>{posts=s.docs.map(d=>({id:d.id,...d.data()}));drawFeed()},e=>toast('Tak boleh baca feed: '+e.code));
function toggleCm(id){unC&&unC();unC=null;cmList=[];if(cm===id){cm=null;return drawFeed()}cm=id;unC=FS.onSnapshot(FS.query(FS.collection(db,'publicPosts',id,'comments'),FS.orderBy('createdAt')),s=>{cmList=s.docs.map(d=>d.data());drawFeed()});drawFeed()}
fb.addEventListener('click',async e=>{const b=e.target.closest('[data-a]');if(!b)return;const pe=b.closest('.post'),id=pe?.dataset.id,a=b.dataset.a,ref=id&&FS.doc(db,'publicPosts',id);if(a==='share'){try{await navigator.clipboard.writeText(location.href)}catch(x){}return toast('Pautan MyChat disalin')}if(a==='cm')return toggleCm(id);if(!me){showAuth();return toast('Log masuk dahulu')}try{if(a==='like'){const l=(posts.find(p=>p.id===id)?.likes||[]).includes(me.uid);await FS.updateDoc(ref,{likes:l?FS.arrayRemove(me.uid):FS.arrayUnion(me.uid)})}if(a==='del'&&confirm('Padam hantaran ini?'))await FS.deleteDoc(ref);if(a==='cadd'){const i=$('.cin',pe),t=i.value.trim();if(!t)return;i.value='';await FS.addDoc(FS.collection(db,'publicPosts',id,'comments'),{uid:me.uid,name:nm(),text:t,createdAt:FS.serverTimestamp()});await FS.updateDoc(ref,{cc:FS.increment(1)})}}catch(x){toast('Gagal: '+x.code)}});
async function publishPost(text,file){if(!me){showAuth();return toast('Log masuk untuk berkongsi')}if(!text&&!file)return toast('Tulis sesuatu dahulu');try{let mediaURL='',mediaType='';if(file)[mediaURL,mediaType]=await upload('posts/'+me.uid,file);await FS.addDoc(FS.collection(db,'publicPosts'),{uid:me.uid,name:nm(),photo:me.photoURL||'',msg:text,mediaURL,mediaType,likes:[],cc:0,createdAt:FS.serverTimestamp()});$('#cmp').value='';toast('Hantaran dikongsi!')}catch(x){toast('Gagal: '+x.code)}}
const acts=$$('.actions button',comp);if(acts[0])acts[0].onclick=async()=>{const f=await pick('image/*');f&&publishPost($('#cmp').value.trim(),f)};if(acts[1])acts[1].onclick=async()=>{const f=await pick('video/*');f&&publishPost($('#cmp').value.trim(),f)};if(acts[2])acts[2].onclick=()=>publishPost($('#cmp').value.trim());
document.addEventListener('keydown',e=>{if(e.target.id==='cmp'&&e.key==='Enter'){e.stopPropagation();e.preventDefault();publishPost($('#cmp').value.trim())}},true);
const ov=document.createElement('div');ov.id='pgChatFirebase';ov.innerHTML=`<div class="c-top"><button class="c-ib" id="cBack" aria-label="Kembali">‹</button><b id="cTitle">💬 Chat</b></div><div id="cList"></div><div id="cConv" hidden><div id="cMsgs"></div><div class="c-send"><button class="c-ib" id="cAtt" aria-label="Lampiran">📎</button><input id="cIn" placeholder="Tulis mesej..." autocomplete="off"><button class="c-go" id="cGo">Hantar</button></div></div>`;document.body.appendChild(ov);
let users=[],unU=null,unM=null,room=null;const row=(id,ic,name,on)=>`<div class="c-u" data-id="${esc(id)}" data-n="${esc(name)}"><span class="c-av">${ic}</span><b>${esc(name)}</b>${on===null?'':`<i class="c-st ${on?'on':''}"></i>`}</div>`;
function drawList(){const o=users.filter(u=>u.id!==me.uid).sort((a,b)=>isOn(b)-isOn(a)||(a.name||'').localeCompare(b.name||''));$('#cList').innerHTML=row('self','📝','Nota Peribadi (chat dengan diri sendiri)',null)+row('public','🌐','Bilik Awam (semua orang)',null)+o.map(u=>row(u.id,u.photo?`<img src="${esc(u.photo)}" alt="">`:'🙂',u.name||'Pengguna',isOn(u))).join('')}
function openChatUI(){if(!me){showAuth();return toast('Log masuk untuk chat')}ov.classList.add('show');backToList();unU&&unU();unU=FS.onSnapshot(FS.query(FS.collection(db,'users'),FS.limit(200)),s=>{users=s.docs.map(d=>({id:d.id,...d.data()}));if(!$('#cList').hidden)drawList()},e=>toast('Senarai pengguna: '+e.code))}
function backToList(){unM&&unM();unM=null;room=null;$('#cTitle').textContent='💬 Chat';$('#cConv').hidden=true;$('#cList').hidden=false;drawList()}
function closeChat(){backToList();unU&&unU();unU=null;ov.classList.remove('show')}
$('#cBack').onclick=()=>{if(room)backToList();else closeChat()};
const msgH=m=>`<div class="c-b ${m.uid===me.uid?'me':''}">${room==='public'&&m.uid!==me.uid?'<small>'+esc(m.name)+'</small>':''}${m.mediaURL?(m.mediaType==='v'?`<video src="${esc(m.mediaURL)}" controls playsinline></video>`:`<img src="${esc(m.mediaURL)}" alt="">`):''}${m.text?esc(m.text):''}</div>`;
async function openRoom(id,title,members){$('#cTitle').textContent=title;$('#cList').hidden=true;$('#cConv').hidden=false;$('#cMsgs').innerHTML='';try{if(members)await FS.setDoc(FS.doc(db,'chats',id),{members},{merge:true})}catch(x){backToList();return toast('Gagal buka chat: '+x.code)}room=id;unM&&unM();unM=FS.onSnapshot(FS.query(FS.collection(db,'chats',id,'messages'),FS.orderBy('createdAt'),FS.limitToLast(100)),s=>{const bx=$('#cMsgs');bx.innerHTML=s.docs.map(d=>msgH(d.data())).join('')||'<div class="c-b">Mulakan perbualan 👋</div>';bx.scrollTop=bx.scrollHeight},x=>toast('Chat: '+x.code))}
$('#cList').addEventListener('click',e=>{const u=e.target.closest('.c-u');if(!u)return;const id=u.dataset.id;if(id==='public')return openRoom('public','🌐 Bilik Awam');if(id==='self')return openRoom(me.uid+'_'+me.uid,'📝 Nota Peribadi',[me.uid]);openRoom([me.uid,id].sort().join('_'),u.dataset.n,[me.uid,id])});
async function sendMsg(file){const t=$('#cIn').value.trim();if((!t&&!file)||!room)return;try{let mediaURL='',mediaType='';if(file)[mediaURL,mediaType]=await upload('chat/'+room+'/'+me.uid,file);$('#cIn').value='';await FS.addDoc(FS.collection(db,'chats',room,'messages'),{uid:me.uid,name:nm(),text:t,mediaURL,mediaType,createdAt:FS.serverTimestamp()})}catch(x){toast('Gagal hantar: '+x.code)}}
$('#cGo').onclick=()=>sendMsg();$('#cIn').addEventListener('keydown',e=>{if(e.key==='Enter'){e.stopPropagation();sendMsg()}});$('#cAtt').onclick=async()=>{const f=await pick('image/*,video/*');f&&sendMsg(f)};
document.addEventListener('click',e=>{const a=e.target.closest('nav.side a,.bottom a');if(!a)return;const i=$$('a',a.parentElement).indexOf(a);if(i===1||i===2){e.preventDefault();e.stopPropagation();document.body.classList.remove('menu-open');openChatUI()}},true);
AU.onAuthStateChanged(auth,u=>{me=u;if(u){guest=false;hideAuth();saveUser(u)}else{closeChat();if(!guest)showAuth()}drawFeed()});})();

/* ---------- CHAT ROOM v2 (pgChat - bilik sembang gaya Radio) ---------- */
(()=>{if(document.getElementById("pgChat"))return;try{
const $=id=>document.getElementById(id);const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));const SIM=true;
const CREW=[["Aina","👩",2.5],["Bob","👦",1.8],["Ali","🧑",3.1],["Mia","👧",0.9],["Zul","🧔",2.2],["Sara","👩‍🦰",4.0],["Hafiz","👨",1.1],["Nur","🧕",2.7],["Danial","🧑‍🎤",0.6],["Lina","👱‍♀️",1.5],["Farid","👳",3.3]];
const GIFTS=[["🌹","Mawar",10],["☕","Kopi",5],["❤️","Cinta",1],["🎁","Hadiah",20],["💎","Berlian",50],["👑","Mahkota",100]];const EMOJI="😀 😂 🥰 😍 😎 🤔 😭 😡 👍 🙏 🔥 🎉 💯 ❤️ 😊 🤝".split(" ");const REPLIES=["Hai! 👋","Betul tu","Hahaha 😂","Setuju!","Jom lepak","Apa cerita?","Mantap 🔥","Salam semua"];
const st=document.createElement("style");st.textContent=`#pgChat{display:none;position:fixed;inset:0;z-index:10000;height:100dvh;flex-direction:column;color:#fff;overflow:hidden;background:linear-gradient(rgba(25,8,70,.45),rgba(25,8,70,.7)),var(--wall) center/cover no-repeat,linear-gradient(180deg,#3a1590,#1b0b55 60%,#12073a)}#pgChat.show{display:flex}#pgChat *{box-sizing:border-box}#pgChat button{font-family:inherit}.rc-pill{background:rgba(255,255,255,.14);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border:1.5px solid rgba(255,255,255,.35)}.rc-top{display:flex;align-items:center;gap:8px;padding:calc(10px + env(safe-area-inset-top,0px)) 12px 6px}.rc-host{display:flex;align-items:center;gap:8px;flex:0 1 auto;min-width:0;max-width:calc(100% - 100px);border-radius:30px;padding:5px 6px 5px 5px}.rc-hav{width:44px;height:44px;flex:none;border-radius:50%;display:grid;place-items:center;font-size:26px;background:rgba(255,255,255,.22);border:2px solid #fff}.rc-ht{flex:1;min-width:96px;line-height:1.25}.rc-ht b{display:block;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rc-ht small{display:block;font-size:12px;opacity:.9;white-space:nowrap}.rc-fol{width:40px;height:40px;flex:none;border-radius:50%;border:0;font-size:18px;color:#fff;cursor:pointer;background:linear-gradient(180deg,#19c3d6,#0e93b8)}.rc-fol.on{background:linear-gradient(180deg,#43d17a,#1fa653)}.rc-ic{width:38px;height:38px;flex:none;border-radius:50%;border:0;background:none;color:#fff;font-size:24px;cursor:pointer}.rc-sp{flex:1}.rc-sub{display:flex;align-items:center;gap:8px;padding:4px 12px 8px}.rc-gem{border-radius:20px;padding:6px 14px;font-size:14px;font-weight:600;white-space:nowrap}.rc-vw{margin-left:auto;display:flex;align-items:center}.rc-vw i{width:32px;height:32px;margin-left:-8px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:18px;background:rgba(255,255,255,.25);border:2px solid #fff}.rc-vw span{margin-left:6px;border-radius:50%;min-width:34px;height:34px;display:grid;place-items:center;font-size:13px;padding:0 6px}.rc-seats{display:grid;grid-template-columns:repeat(4,1fr);gap:10px 4px;padding:6px 10px;max-height:46%;overflow-y:auto;flex:none}.rs{text-align:center;font-size:13px;min-width:0;cursor:pointer}.rs .av{position:relative;display:grid;place-items:center;width:min(62px,15vw);height:min(62px,15vw);margin:0 auto 3px;border-radius:50%;font-size:32px;background:rgba(255,255,255,.2);border:2.5px solid rgba(255,255,255,.85)}.rs.talk .av{border-color:#5ce1ff;box-shadow:0 0 0 3px rgba(92,225,255,.45),0 0 16px #5ce1ff}.rs .mic{position:absolute;right:-4px;bottom:-2px;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-size:12px;background:#1ea7ff;border:1.5px solid #fff}.rs.off .mic{background:#7a6aa8}.rs.off .mic:after{content:"";position:absolute;width:2px;height:16px;background:#fff;transform:rotate(45deg)}.rs b{display:block;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 2px}.rs em{display:inline-block;font-style:normal;font-size:11px;padding:2px 9px;border-radius:12px;background:rgba(255,255,255,.14)}.rc-main{flex:1;min-height:0;display:flex;flex-direction:column;margin-top:6px;border-radius:26px 26px 0 0;background:rgba(32,12,80,.62);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border-top:1.5px solid rgba(255,255,255,.3)}.rc-hd{width:42px;height:4px;border-radius:3px;background:rgba(255,255,255,.7);margin:8px auto 4px;flex:none}.rc-tabs{display:flex;gap:4px;padding:4px 12px;flex:none}.rc-tabs button{border:0;border-radius:18px;padding:7px 16px;font-size:14px;font-weight:600;color:#fff;background:none;cursor:pointer}.rc-tabs button.on{background:linear-gradient(180deg,#1ea7ff,#0b72e8)}.rc-msgs{flex:1;min-height:0;overflow-y:auto;padding:8px 12px;display:flex;flex-direction:column;gap:10px}.rc-row{display:flex;gap:8px;align-items:flex-end;max-width:88%}.rc-row.me{align-self:flex-end;flex-direction:row-reverse}.rc-av{width:34px;height:34px;flex:none;border-radius:50%;display:grid;place-items:center;font-size:20px;background:rgba(255,255,255,.22);border:1.5px solid #fff}.rc-b{padding:8px 12px;border-radius:16px 16px 16px 4px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.22);word-break:break-word;font-size:15px;line-height:1.35}.rc-row.me .rc-b{border-radius:16px 16px 4px 16px;background:linear-gradient(90deg,#7b3cff,#2f5bff);border-color:transparent}.rc-b small{display:block;opacity:.75;font-size:11px;margin-bottom:2px}.rc-b em{display:block;font-style:normal;font-size:10px;opacity:.6;text-align:right;margin-top:2px}.rc-gift .rc-b{background:linear-gradient(90deg,#ff9a3c,#ff3c8e);border-color:transparent}.rc-note{align-self:center;font-size:12px;padding:4px 12px;border-radius:12px;background:rgba(255,255,255,.16)}.rc-pop{padding:10px 12px;display:grid;grid-template-columns:repeat(4,1fr);gap:8px;flex:none;border-top:1px solid rgba(255,255,255,.2)}.rc-pop[hidden]{display:none}.rc-pop button{border:0;border-radius:14px;padding:8px 2px;background:rgba(255,255,255,.14);color:#fff;font-size:26px;cursor:pointer}.rc-pop button small{display:block;font-size:11px}.rc-in{display:flex;gap:6px;align-items:center;padding:8px 12px calc(10px + env(safe-area-inset-bottom,0px));flex:none}.rc-in input{flex:1;min-width:0;height:44px;border-radius:22px;border:0;background:rgba(255,255,255,.14);color:#fff;padding:0 16px;font-size:16px;outline:0}.rc-in input::placeholder{color:rgba(255,255,255,.8)}.rc-b2{position:relative;flex:none;width:38px;height:38px;border-radius:50%;border:0;font-size:20px;cursor:pointer;color:#fff;background:rgba(255,255,255,.14);display:grid;place-items:center}.rc-b2.off:after{content:"";position:absolute;width:2.5px;height:26px;background:#fff;transform:rotate(45deg);border-radius:2px}.rc-b2[hidden]{display:none}#rcSend{background:linear-gradient(90deg,#7b3cff,#2f5bff)}#rcGift{width:44px;height:44px;background:none;font-size:34px}.rc-fly{position:fixed;left:50%;bottom:90px;font-size:64px;z-index:10001;pointer-events:none;animation:rcfly 1.6s ease-out forwards}@keyframes rcfly{0%{transform:translate(-50%,0) scale(.5);opacity:1}100%{transform:translate(-50%,-340px) scale(1.4);opacity:0}}`;document.head.appendChild(st);
const ov=document.createElement("div");ov.id="pgChat";ov.setAttribute("aria-hidden","true");ov.innerHTML=`<div class="rc-top"><button class="rc-ic" id="rcBack" type="button" aria-label="Kembali">‹</button><div class="rc-host rc-pill"><span class="rc-hav" id="rcHav">🎤</span><div class="rc-ht"><b id="rcHost"></b><small id="rcId"></small></div><button class="rc-fol" id="rcFol" type="button" aria-label="Ikuti">👤</button></div><span class="rc-sp"></span><button class="rc-ic" id="rcShare" type="button" aria-label="Kongsi">↗</button><button class="rc-ic" id="rcExit" type="button" aria-label="Keluar">⏻</button></div><div class="rc-sub"><div class="rc-gem rc-pill" id="rcGem"></div><div class="rc-vw" id="rcVw"></div></div><div class="rc-seats" id="rcSeats"></div><div class="rc-main"><div class="rc-hd"></div><div class="rc-tabs" id="rcTabs"><button class="on" data-f="all">All</button><button data-f="chat">Chat</button><button data-f="gift">Gift</button><button data-f="notice">Notice</button></div><div class="rc-msgs" id="rcMsgs"></div><div class="rc-pop" id="rcPop" hidden></div><div class="rc-in"><button class="rc-b2" id="rcEmo" type="button" aria-label="Emoji">⊞</button><input id="rcInput" placeholder="Message here" autocomplete="off" enterkeyhint="send"><button class="rc-b2" id="rcSpk" type="button" aria-label="Pembesar suara">🔊</button><button class="rc-b2" id="rcMic" type="button" aria-label="Mikrofon">🎤</button><button class="rc-b2" id="rcChat" type="button" aria-label="Taip">💬</button><button class="rc-b2" id="rcSend" type="button" aria-label="Hantar" hidden>➤</button><button class="rc-b2" id="rcGift" type="button" aria-label="Hadiah">🎁</button></div></div>`;document.body.appendChild(ov);
let key="",name="",filter="all",msgs=[],gem=0,micOff=false,spkOff=false,seats=[],talkT=0;
const me=()=>((($("pfNama")||{}).value)||(($("aName")||{}).value)||"Saya").trim()||"Saya";const load=()=>{try{return JSON.parse(localStorage.getItem(key))||[]}catch(e){return[]}};const save=()=>{try{localStorage.setItem(key,JSON.stringify(msgs.slice(-200)));localStorage.setItem(key+"_gem",gem)}catch(e){}};const hm=t=>new Date(t).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});const fmt=v=>v>=1000?(v/1000).toFixed(1)+"k":String(v);const toast=t=>{const x=$("toast");if(!x)return;x.textContent=t;x.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>x.classList.remove("on"),1600)};
function line(m){if(filter!=="all"&&m.t!==filter)return"";if(m.t==="notice")return '<div class="rc-note">'+esc(m.txt)+"</div>";const mine=m.me?" me":"",g=m.t==="gift"?" rc-gift":"";const av=m.me?"😎":(CREW.find(x=>x[0]===m.u)||[0,"🙂"])[1];return '<div class="rc-row'+mine+g+'"><span class="rc-av">'+av+'</span><div class="rc-b"><small>'+esc(m.u)+"</small>"+esc(m.txt)+"<em>"+hm(m.ts)+"</em></div></div>"}
function render(){const box=$("rcMsgs");box.innerHTML=msgs.map(line).join("")||'<div class="rc-note">Belum ada mesej. Mulakan sembang!</div>';box.scrollTop=box.scrollHeight}
function renderGem(){$("rcGem").textContent="💎 "+fmt(gem)}function renderSeats(){seats=[[me(),"😎",0,1]].concat(CREW.map(c=>[c[0],c[1],c[2],0]));$("rcSeats").innerHTML=seats.map((s,i)=>'<div class="rs'+(s[3]&&micOff?" off":"")+'" data-i="'+i+'"><div class="av">'+s[1]+'<span class="mic">🎤</span></div><b>'+esc(s[0])+'</b><em>💎 '+(s[2]?s[2].toFixed(1)+"k":"0")+'</em></div>').join("")}
function add(m,remote){m.ts=m.ts||Date.now();msgs.push(m);save();render();if(!remote&&window.MyChatRoom&&typeof window.MyChatRoom.send==="function")window.MyChatRoom.send(key,m)}
function botReply(){if(!SIM||Math.random()>.65)return;const b=CREW[Math.floor(Math.random()*CREW.length)],k0=key;setTimeout(()=>{if(k0===key&&ov.classList.contains("show"))add({t:"chat",u:b[0],txt:REPLIES[Math.floor(Math.random()*REPLIES.length)]},true)},900+Math.random()*1600)}
function send(){const i=$("rcInput"),v=i.value.trim();if(!v)return;add({t:"chat",u:me(),txt:v,me:1});i.value="";syncBtns();$("rcPop").hidden=true;botReply()}
function syncBtns(){const has=$("rcInput").value.trim().length>0;$("rcSend").hidden=!has;$("rcChat").hidden=has}
function pop(kind){const s=$("rcPop");if(!s.hidden&&s.dataset.k===kind){s.hidden=true;return}s.dataset.k=kind;s.hidden=false;s.innerHTML=kind==="gift"?GIFTS.map(g=>'<button data-g="'+g[0]+'" data-n="'+g[1]+'" data-p="'+g[2]+'">'+g[0]+"<small>"+g[1]+" · "+g[2]+"</small></button>").join(""):EMOJI.map(e=>'<button data-e="'+e+'">'+e+"</button>").join("")}
$("rcPop").onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.e){$("rcInput").value+=b.dataset.e;syncBtns();$("rcInput").focus();return}gem+=(+b.dataset.p)*10;renderGem();add({t:"gift",u:me(),txt:"menghantar "+b.dataset.g+" "+b.dataset.n,me:1});const f=document.createElement("div");f.className="rc-fly";f.textContent=b.dataset.g;document.body.appendChild(f);setTimeout(()=>f.remove(),1700);$("rcPop").hidden=true};
$("rcEmo").onclick=()=>pop("emo");$("rcGift").onclick=()=>pop("gift");$("rcSend").onclick=send;$("rcChat").onclick=()=>$("rcInput").focus();$("rcInput").addEventListener("input",syncBtns);$("rcInput").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();send()}});
$("rcSpk").onclick=()=>{spkOff=!spkOff;$("rcSpk").classList.toggle("off",spkOff);toast(spkOff?"Pembesar suara ditutup":"Pembesar suara dibuka")};$("rcMic").onclick=()=>{micOff=!micOff;$("rcMic").classList.toggle("off",micOff);const s=$("rcSeats").firstElementChild;if(s)s.classList.toggle("off",micOff);toast(micOff?"Mikrofon ditutup":"Mikrofon dibuka")};
$("rcTabs").onclick=e=>{const b=e.target.closest("button");if(!b)return;filter=b.dataset.f;[...$("rcTabs").children].forEach(x=>x.classList.toggle("on",x===b));render()};$("rcSeats").onclick=e=>{const s=e.target.closest(".rs");if(s)toast(seats[+s.dataset.i][0])};
$("rcFol").onclick=()=>{const on=!$("rcFol").classList.contains("on");$("rcFol").classList.toggle("on",on);try{localStorage.setItem(key+"_fol",on?"1":"0")}catch(e){}toast(on?"Anda mengikuti bilik ini":"Berhenti mengikuti")};
$("rcShare").onclick=()=>{if(navigator.share)navigator.share({title:name,url:location.href}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(location.href).then(()=>toast("Pautan disalin"),()=>toast("Tak dapat kongsi"));else toast("Tak dapat kongsi")};
function open(n){name=n;key="mychat_room_"+n.toLowerCase().replace(/\W+/g,"_");try{localStorage.setItem("mychat_last_room",n)}catch(e){}msgs=load();filter="all";try{gem=+localStorage.getItem(key+"_gem")||1200}catch(e){gem=1200}let h=0;for(const c of n)h=(h*31+c.charCodeAt(0))%90000;$("rcHost").textContent=n;$("rcId").textContent="🇲🇾 ID: "+(10000+h);let fol=false;try{fol=localStorage.getItem(key+"_fol")==="1"}catch(e){}$("rcFol").classList.toggle("on",fol);[...$("rcTabs").children].forEach((x,i)=>x.classList.toggle("on",i===0));if(!msgs.length)msgs.push({t:"notice",u:"",txt:"Selamat datang ke "+n,ts:Date.now()});$("rcVw").innerHTML=["🧑","👩","👨","🧕"].map(e=>"<i>"+e+"</i>").join("")+'<span class="rc-pill">'+(CREW.length+1)+"</span>";$("rcPop").hidden=true;$("rcInput").value="";syncBtns();renderGem();renderSeats();ov.classList.add("show");ov.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";render();clearInterval(talkT);if(SIM)talkT=setInterval(()=>{const els=$("rcSeats").querySelectorAll(".rs:not(.me)");if(!els.length)return;const el=els[1+Math.floor(Math.random()*(els.length-1))];if(!el)return;el.classList.add("talk");setTimeout(()=>el.classList.remove("talk"),1400)},2200)}
function close(){clearInterval(talkT);ov.classList.remove("show");ov.setAttribute("aria-hidden","true");document.body.style.overflow=""}
$("rcBack").onclick=close;$("rcExit").onclick=close;document.addEventListener("keydown",e=>{if(e.key==="Escape"&&ov.classList.contains("show"))close()});
const oldList=$("pgRoom");if(oldList)oldList.remove();window.openChatRoom=open;
const ROOM_NAME="Chat Room";window.addEventListener("click",e=>{const t=e.target&&e.target.closest?e.target:(e.target&&e.target.parentElement);const b=t&&t.closest('#mcTabs [data-t="room"], [data-open-room]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();open(ROOM_NAME)},true);
const tt=$("toast");if(tt){tt.textContent="Chat Room aktif ✓";tt.classList.add("on");setTimeout(()=>tt.classList.remove("on"),1800)}
window.MyChatRoom=window.MyChatRoom||{};window.MyChatRoom.receive=(k,m)=>{if(k===key)add(m,true)};
if(window.visualViewport){const fit=()=>{ov.style.height=window.visualViewport.height+"px";const b=$("rcMsgs");b.scrollTop=b.scrollHeight};window.visualViewport.addEventListener("resize",fit);window.visualViewport.addEventListener("scroll",()=>window.scrollTo(0,0));fit()}
}catch(err){console.error("Chat room:",err)}})();

/* ---------- CLEAN - WALLPAPER IKAN + BESARKAN (paling bawah, 1x sahaja) ---------- */
(function(){try{var css=document.createElement("style");css.textContent=
"#pgChat{background:var(--wall) center/cover no-repeat!important;height:100dvh!important;max-height:none!important;translate:none!important}"+
"#pgChat .rc-top,#pgChat .rc-host,#pgChat .rc-gem,#pgChat .rc-vw span,#pgChat .rc-main,#pgChat .rc-b,#pgChat .rc-note,#pgChat .rc-in input,#pgChat .rc-b2,#pgChat .rc-pop,#pgChat .rs .av,#pgChat .rs b,#pgChat .rs em{background:transparent!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;border:0!important;box-shadow:none!important}"+
"#pgChat,#pgChat b,#pgChat small,#pgChat span,#pgChat p{text-shadow:0 2px 5px rgba(0,0,0,.9),0 0 10px rgba(0,0,0,.7)!important}"+
"#pgChat .rc-top{padding:14px!important}"+
"#pgChat .rc-hav{width:58px!important;height:58px!important;font-size:34px!important}"+
"#pgChat .rc-ht b{font-size:20px!important}"+
"#pgChat .rc-ht small{font-size:15px!important}"+
"#pgChat .rc-fol{width:50px!important;height:50px!important;font-size:24px!important}"+
"#pgChat .rc-ic{width:48px!important;height:48px!important;font-size:30px!important}"+
"#pgChat .rc-gem{font-size:18px!important;padding:8px 16px!important}"+
"#pgChat .rc-vw i{width:42px!important;height:42px!important;font-size:24px!important}"+
"#pgChat .rc-vw span{font-size:16px!important;min-width:44px!important;height:44px!important}"+
"#pgChat .rc-seats{grid-template-columns:repeat(3,1fr)!important;gap:16px 8px!important;padding:14px 12px!important}"+
"#pgChat .rs .av{width:88px!important;height:88px!important;font-size:46px!important}"+
"#pgChat .rs .mic{width:30px!important;height:30px!important;font-size:16px!important}"+
"#pgChat .rs b{font-size:17px!important}"+
"#pgChat .rs em{font-size:14px!important;padding:4px 10px!important}"+
"#pgChat .rc-tabs button{font-size:17px!important;padding:10px 20px!important}"+
"#pgChat .rc-msgs{padding:12px 14px!important;gap:14px!important}"+
"#pgChat .rc-av{width:46px!important;height:46px!important;font-size:28px!important}"+
"#pgChat .rc-b{font-size:18px!important;line-height:1.45!important;padding:12px 16px!important}"+
"#pgChat .rc-b small{font-size:14px!important}"+
"#pgChat .rc-b em{font-size:13px!important}"+
"#pgChat .rc-note{font-size:15px!important;padding:8px 16px!important}"+
"#pgChat .rc-in{padding:12px 14px calc(14px + env(safe-area-inset-bottom,0px))!important;gap:10px!important}"+
"#pgChat .rc-in input{height:54px!important;font-size:19px!important;padding:0 18px!important;border-bottom:2px solid rgba(255,255,255,.9)!important}"+
"#pgChat .rc-b2{width:50px!important;height:50px!important;font-size:26px!important}"+
"#pgChat #rcGift{width:56px!important;height:56px!important;font-size:40px!important}"+
"#pgChat .rc-pop button{font-size:32px!important;padding:12px 2px!important}";
document.head.appendChild(css);setInterval(function(){if(!document.head.contains(css))document.head.appendChild(css)},1000)}catch(e){}})();
/* LOGO RADIO LAMA - tampal paling bawah JS, lepas })(); */
(function(){var L={"Sinar FM": "data:image/jpeg;base64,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", "Suria FM": "data:image/jpeg;base64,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", "Era FM": "data:image/jpeg;base64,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", "Hot FM": "data:image/jpeg;base64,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", "Klasik Nasional": "data:image/jpeg;base64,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", "KLfm": "data:image/jpeg;base64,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"};function fix(){document.querySelectorAll('.rl').forEach(function(img){var card=img.closest('.rcard,.rs');if(!card)return;var name=card.getAttribute('data-s')||(card.querySelector('b')?card.querySelector('b').textContent.trim():'');if(!L[name])return;img.alt=name;img.style.cssText='width:78px!important;height:78px!important;object-fit:contain!important;display:block!important;margin:8px auto 4px!important;background:#fff!important;border-radius:50%!important;padding:0!important';if(img.src.indexOf('[STRIPPED]')!==-1||img.src!==L[name])img.src=L[name];});}fix();setInterval(fix,800);new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});})();
/* Nasional FM - stream direct */
(function(){var URL='https://playerservices.streamtheworld.com/api/livestream-redirect/NASIONAL_FM.mp3';document.addEventListener('click',function(e){var btn=e.target.closest('.rplay[data-s="KLfm"]');if(!btn)return;e.preventDefault();e.stopPropagation();var au=document.getElementById('rp');if(!au){au=document.createElement('audio');au.id='rp';au.style.display='none';document.body.appendChild(au)}au.src=URL;au.play().then(function(){var st=btn.closest('.rcard,.rs').querySelector('.rst');if(st)st.textContent='▶ Sedang main - Nasional FM'}).catch(function(){alert('Stream tak dapat, cuba lagi')})},true)})();
/* CHAT ROOM - 1 KOD PENUH - tengah + gambar + voice + lain2 */
(function(){function wait(){var bar=document.querySelector('.rc-in');if(!bar){setTimeout(wait,500);return}if(bar.dataset.up)return;bar.dataset.up='1';
var st=document.createElement('style');st.textContent='.rc-in{justify-content:center!important;gap:8px!important}.rc-in input{flex:0 1 46%!important;text-align:center!important}.rc-in .rc-b2{margin:0!important}';document.head.appendChild(st);
var vbtn=document.createElement('button');vbtn.className='rc-b2';vbtn.type='button';vbtn.textContent='🎤';vbtn.title='Tahan untuk Voice';vbtn.style.cssText='background:linear-gradient(90deg,#ff3c8e,#7b3cff);width:44px;height:44px;font-size:22px';
var ibtn=document.createElement('button');ibtn.className='rc-b2';ibtn.type='button';ibtn.textContent='📷';ibtn.title='Hantar gambar';
var plus=document.createElement('button');plus.className='rc-b2';plus.type='button';plus.textContent='➕';plus.title='Lain-lain';
bar.prepend(vbtn);bar.insertBefore(ibtn,bar.querySelector('#rcInput'));bar.appendChild(plus);
function bubble(html){var box=document.getElementById('rcMsgs');if(!box)return;var d=document.createElement('div');d.className='rc-row me';var t=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});d.innerHTML='<span class="rc-av">😎</span><div class="rc-b"><small>Saya</small>'+html+'<em>'+t+'</em></div>';box.appendChild(d);box.scrollTop=box.scrollHeight}
var fin=document.createElement('input');fin.type='file';fin.accept='image/*';fin.hidden=true;document.body.appendChild(fin);
ibtn.onclick=function(){fin.click()};fin.onchange=function(){var f=fin.files[0];if(!f)return;var r=new FileReader();r.onload=function(){bubble('<img src="'+r.result+'" style="width:180px;max-width:100%;border-radius:12px;display:block;margin-top:4px">')};r.readAsDataURL(f);fin.value=''};
var rec=null,chunks=[],hold=false;
function startVoice(e){e.preventDefault();if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){alert('Mic tak disokong');return}hold=true;vbtn.textContent='🔴';vbtn.style.background='#e00';navigator.mediaDevices.getUserMedia({audio:true}).then(function(s){chunks=[];rec=new MediaRecorder(s);rec.ondataavailable=function(ev){if(ev.data.size)chunks.push(ev.data)};rec.onstop=function(){s.getTracks().forEach(function(tr){tr.stop()});if(!chunks.length)return;var url=URL.createObjectURL(new Blob(chunks,{type:'audio/webm'}));bubble('<audio controls src="'+url+'" style="width:180px;margin-top:4px"></audio>')};rec.start()}).catch(function(){alert('Bagi kebenaran mic dulu')})}
function stopVoice(){if(!hold)return;hold=false;vbtn.textContent='🎤';vbtn.style.background='linear-gradient(90deg,#ff3c8e,#7b3cff)';if(rec&&rec.state!=='inactive')rec.stop()}
vbtn.addEventListener('touchstart',startVoice,{passive:false});vbtn.addEventListener('mousedown',startVoice);vbtn.addEventListener('touchend',stopVoice);vbtn.addEventListener('mouseup',stopVoice);vbtn.addEventListener('mouseleave',stopVoice);
plus.onclick=function(){var p=document.getElementById('rcPop');if(!p)return;p.hidden=false;p.innerHTML=['😍','🔥','😂','🎉','💎','👑','🌹','🍀'].map(function(s){return '<button data-st="'+s+'">'+s+'</button>'}).join('');p.onclick=function(ev){var b=ev.target.closest('button');if(!b||!b.dataset.st)return;bubble('<span style="font-size:38px">'+b.dataset.st+'</span>');p.hidden=true}};
}wait()})();
/* CHAT SEMUA BELAH KIRI - termasuk saya */
(function(){var s=document.createElement('style');s.textContent='.rc-msgs{display:flex!important;flex-direction:column!important;gap:6px!important;padding:8px 14px!important}.rc-row,.rc-row.me{align-self:flex-start!important;flex-direction:row!important;max-width:92%!important;margin:0!important}.rc-row.me .rc-b{border-radius:16px 16px 16px 4px!important;background:rgba(255,255,255,.14)!important;border:1px solid rgba(255,255,255,.22)!important}';document.head.appendChild(s)})();
/* KEPALA RAPAT + ADA FUNGSI - tekan kepala */
(function(){var s=document.createElement('style');s.textContent='.rc-seats{display:grid!important;grid-template-columns:repeat(4,1fr)!important;gap:4px 2px!important;padding:4px 10px!important}.rc-seats .rs{cursor:pointer!important}.rc-seats .rs .av{width:52px!important;height:52px!important;font-size:28px!important;margin:0 auto 2px!important}.rc-seats .rs b{font-size:12px!important}.rc-seats .rs em{font-size:10px!important;padding:1px 7px!important}';document.head.appendChild(s);
function wait(){var seats=document.getElementById('rcSeats');if(!seats){setTimeout(wait,500);return}seats.addEventListener('click',function(e){var c=e.target.closest('.rs');if(!c)return;var n=(c.querySelector('b')||{}).textContent||'Kawan';var g=(c.querySelector('em')||{}).textContent||'';var a=confirm(n+' '+g+'\n\nOK = Chat dengan dia\nCancel = Tengok profil dia');if(a){var inp=document.getElementById('rcInput');if(inp){inp.value='@'+n+' ';inp.focus()}}else{alert('Profil '+n+'\n'+g)}})}wait()})();
/* KEPALA RAPAT BETUL-BETUL */
(function(){var s=document.createElement('style');s.textContent='#pgChat .rc-seats{display:grid!important;grid-template-columns:repeat(4,1fr)!important;gap:0!important;padding:0 6px!important;margin:0!important;height:auto!important;max-height:none!important;flex:none!important;align-content:start!important}#pgChat .rc-seats .rs{padding:1px 0!important;margin:0!important;line-height:1!important}#pgChat .rc-seats .rs .av{width:46px!important;height:46px!important;font-size:26px!important;margin:0 auto 1px!important}#pgChat .rc-seats .rs b{font-size:11px!important;line-height:1.1!important;margin:0!important;padding:0!important}#pgChat .rc-seats .rs em{font-size:9px!important;line-height:1.1!important;margin:0!important;padding:0 6px!important}';document.head.appendChild(s)})();
/* ===== CHAT ROOM IKUT GAMBAR - TAMPAL PALING BAWAH JS (1x sahaja) ===== */
(function(){
function init(){
var ov=document.getElementById('pgChat');
if(!ov){setTimeout(init,400);return}
if(document.getElementById('rcx'))return;

var $=function(id){return document.getElementById(id)};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var toast=function(m){var t=$('toast');if(!t)return;t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(function(){t.classList.remove('on')},1800)};
var AV='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#2ba3e0"/><path d="M10 100c2-24 18-32 40-32s38 8 40 32z" fill="#1a1a1a"/><path d="M40 68l10 16 10-16-4-5h-12z" fill="#fff"/><path d="M48 70h4l3 14-5 6-5-6z" fill="#222"/><ellipse cx="50" cy="42" rx="15" ry="18" fill="#f0b48a"/><path d="M34 40c-1-18 8-25 16-25s17 7 16 25c-4-9-10-11-16-11s-12 2-16 11z" fill="#1a1a1a"/></svg>');
var KEY='mychat_rx_msgs',WK='mychat_rx_wall';
var NAMES=['Azmi','Siti Nurul'];

/* ---------- CSS ---------- */
var css=document.createElement('style');
css.textContent=
'#pgChat>.rc-top,#pgChat>.rc-sub,#pgChat>.rc-seats,#pgChat>.rc-main{display:none!important}'+
'#rcx{flex:1;min-height:0;display:flex;flex-direction:column;position:relative;color:#fff;font-family:inherit}'+
'#rcx *{box-sizing:border-box}#rcx button{font-family:inherit;color:#fff;cursor:pointer}'+
'.rx-back{position:absolute;top:calc(10px + env(safe-area-inset-top,0px));left:10px;z-index:5;width:40px;height:40px;border-radius:50%;border:1.5px solid rgba(255,255,255,.7);background:rgba(0,0,0,.35);font-size:24px}'+
'#rxStage{position:relative;flex:0 0 46%;min-height:0}'+
'.rx-av{position:absolute;width:min(27vw,130px);aspect-ratio:1;border-radius:50%;border:4px solid #fff;padding:0;overflow:hidden;background:#2ba3e0;box-shadow:0 0 0 4px #29a8e8,0 0 18px 4px rgba(190,90,255,.75)}'+
'.rx-av img{width:100%;height:100%;object-fit:cover;display:block}'+
'.rx-av.talk{box-shadow:0 0 0 4px #5ce1ff,0 0 24px 8px #5ce1ff}'+
'.rx-av:nth-child(1){left:13%;top:7%}.rx-av:nth-child(2){right:13%;top:7%}.rx-av:nth-child(3){left:50%;top:32%;transform:translateX(-50%)}.rx-av:nth-child(4){left:11%;top:58%}.rx-av:nth-child(5){right:11%;top:58%}'+
'#rxWall{position:absolute;right:12px;bottom:6px;display:flex;align-items:center;gap:8px;padding:10px 16px;border-radius:26px;border:1.5px solid rgba(255,255,255,.35);background:rgba(30,20,70,.55);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);font-weight:600;font-size:15px}'+
'.rx-panel{flex:1;min-height:0;display:flex;flex-direction:column;border-radius:26px 26px 0 0;background:rgba(40,25,95,.5);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);border-top:1.5px solid rgba(255,255,255,.28)}'+
'#rxChips{flex:none;display:flex;gap:8px;overflow-x:auto;padding:12px 10px 6px;scrollbar-width:none}#rxChips::-webkit-scrollbar{display:none}'+
'.rx-chip{flex:none;display:flex;align-items:center;gap:8px;padding:9px 16px;border-radius:24px;border:1.5px solid rgba(255,255,255,.25);background:rgba(255,255,255,.12);font-size:15px;font-weight:600;line-height:1.1;text-align:left}'+
'.rx-chip small{display:block;font-size:12px;font-weight:400;opacity:.8}'+
'.rx-chip.vid{border-color:#39d98a;box-shadow:0 0 8px rgba(57,217,138,.6)}.rx-chip.vid b{color:#39d98a}.rx-chip.on{background:rgba(57,217,138,.35);border-color:#39d98a}.rx-chip.rec{background:#e5252a}'+
'#rxMsgs{flex:1;min-height:0;overflow-y:auto;padding:6px 12px;display:flex;flex-direction:column;gap:10px}'+
'.rx-day{align-self:center;padding:6px 18px;border-radius:16px;background:rgba(255,255,255,.14);font-size:14px}'+
'.rx-row{display:flex;gap:8px;align-items:flex-end;max-width:100%}.rx-row.me{justify-content:flex-end}'+
'.rx-ava{width:50px;height:50px;border-radius:50%;flex:none;border:2px solid #29a8e8;overflow:hidden}.rx-ava img{width:100%;height:100%}'+
'.rx-b{max-width:82%;padding:10px 14px 6px;border-radius:18px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.2);word-break:break-word;font-size:18px;line-height:1.3}'+
'.rx-b .nm{display:block;font-size:15px;font-weight:600;color:#c9b8ff;margin-bottom:2px}'+
'.rx-b .tm{display:block;text-align:right;font-size:13px;opacity:.7;margin-top:2px}'+
'.rx-b img{max-width:100%;max-height:260px;border-radius:12px;display:block;margin:2px 0}.rx-b audio{width:210px;max-width:100%;display:block}'+
'.rx-row.me .rx-b{background:#7b82f5;border-color:transparent}'+
'#rxCall{flex:none;margin:4px 10px 6px;display:flex;align-items:center;gap:8px;padding:8px 10px 8px 14px;border-radius:20px;background:rgba(255,255,255,.12);font-size:15px}'+
'#rxCall span{flex:1;min-width:0}#rxCall button{border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.14);border-radius:14px;padding:6px 14px;font-weight:700;font-size:13px}'+
'#rxBar{flex:none;display:flex;align-items:center;gap:8px;padding:6px 10px calc(10px + env(safe-area-inset-bottom,0px))}'+
'#rxBar .ic{flex:none;width:40px;height:40px;border:0;background:none;font-size:28px;display:grid;place-items:center;padding:0}'+
'.rx-in{flex:1;min-width:0;display:flex;align-items:center;height:52px;border-radius:26px;background:rgba(255,255,255,.14);border:1.5px solid rgba(255,255,255,.22);padding:0 8px 0 18px}'+
'.rx-in input{flex:1;min-width:0;border:0;background:none;outline:0;color:#fff;font-size:18px}.rx-in input::placeholder{color:rgba(255,255,255,.7)}'+
'.rx-in .ic{width:38px;height:38px;font-size:24px}'+
'#rxSend{flex:none;width:56px;height:56px;border-radius:50%;border:0;background:linear-gradient(180deg,#5b7bff,#3a5bf0);display:grid;place-items:center;box-shadow:0 0 14px rgba(90,120,255,.7)}'+
'#rxSend svg{width:26px;height:26px}'+
'#rxPop{flex:none;display:none;grid-template-columns:repeat(8,1fr);gap:4px;padding:6px 10px;border-top:1px solid rgba(255,255,255,.2)}#rxPop.show{display:grid}'+
'#rxPop button{border:0;background:none;font-size:26px;padding:6px 0}'+
'#rxCam{display:none;position:fixed;inset:0;z-index:10002;background:#000}#rxCam.show{display:block}#rxCam video{width:100%;height:100%;object-fit:cover}'+
'#rxCam .bt{position:absolute;left:0;right:0;bottom:calc(28px + env(safe-area-inset-bottom,0px));display:flex;gap:14px;justify-content:center}'+
'#rxCam .bt button{border:0;border-radius:26px;padding:14px 24px;font-weight:800;font-size:16px;background:#2a6bff;color:#fff}#rxCam .bt .end{background:#e5252a}'+
'@media(max-height:640px){#rxStage{flex-basis:36%}.rx-av{width:min(20vw,90px)}}';
document.head.appendChild(css);

/* ---------- HTML ---------- */
var avs='';for(var i=0;i<5;i++)avs+='<button type="button" class="rx-av" data-i="'+i+'"><img src="'+AV+'" alt=""></button>';
var x=document.createElement('div');x.id='rcx';
x.innerHTML=
'<button type="button" class="rx-back" id="rxBack" aria-label="Kembali">‹</button>'+
'<div id="rxStage">'+avs+'<button type="button" id="rxWall">🖼️ Tukar Wallpaper</button></div>'+
'<div class="rx-panel">'+
 '<div id="rxChips">'+
  '<button type="button" class="rx-chip vid" id="chVid"><span>🎥</span><b>Sertai Video</b></button>'+
  '<button type="button" class="rx-chip" id="chVoice"><span>🎙️</span><div>Sembang Suara<small>5 orang</small></div></button>'+
  '<button type="button" class="rx-chip" id="chCam"><span>📷</span>Kamera</button>'+
  '<button type="button" class="rx-chip" id="chImg"><span>🖼️</span>Gambar</button>'+
  '<button type="button" class="rx-chip" id="chMic"><span>🎤</span></button>'+
 '</div>'+
 '<div id="rxMsgs"></div>'+
 '<div id="rxCall"><span>🎥 <b style="font-weight:500">Zul memulakan panggilan video kumpulan</b></span><button type="button" id="rxJoin">SERTAI</button></div>'+
 '<div id="rxPop"></div>'+
 '<div id="rxBar">'+
  '<button type="button" class="ic" id="bPlus" aria-label="Tambah">＋</button>'+
  '<button type="button" class="ic" id="bCam" aria-label="Kamera">📷</button>'+
  '<button type="button" class="ic" id="bVid" aria-label="Video">🎥</button>'+
  '<div class="rx-in"><input id="rxInput" placeholder="Taip mesej..." autocomplete="off" enterkeyhint="send"><button type="button" class="ic" id="bEmo" aria-label="Emoji">☺️</button><button type="button" class="ic" id="bMic" aria-label="Suara">🎤</button></div>'+
  '<button type="button" id="rxSend" aria-label="Hantar"><svg viewBox="0 0 24 24" fill="#fff"><path d="M2 21l21-9L2 3v7l15 2-15 2z"/></svg></button>'+
 '</div>'+
'</div>';
ov.appendChild(x);

var cam=document.createElement('div');cam.id='rxCam';
cam.innerHTML='<video id="rxCamV" autoplay playsinline muted></video><div class="bt"><button type="button" id="rxFlip">🔄</button><button type="button" class="end" id="rxEnd">■ Tamat</button></div>';
document.body.appendChild(cam);

/* ---------- Mesej ---------- */
var msgs=[];
try{msgs=JSON.parse(localStorage.getItem(KEY))||[]}catch(e){}
if(!msgs.length){var n=Date.now();msgs=[
{u:'Azmi',t:'Salam semua, kemaskini gambar dan tulisan dah siap 👍',ts:n-120000},
{u:'Siti Nurul',t:'Cantik! Jom sambung borak dalam chat room ni.',ts:n-60000},
{me:1,t:'Terbaik! Senang nak chat kat sini 😊',ts:n}]}
var hm=function(t){return new Date(t).toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'})};
var box=$('rxMsgs');
function line(m){
 var body=m.html?m.html:esc(m.t||'');
 var tm='<span class="tm">'+hm(m.ts)+(m.me?' ✓✓':'')+'</span>';
 if(m.me)return '<div class="rx-row me"><div class="rx-b">'+body+tm+'</div></div>';
 return '<div class="rx-row"><span class="rx-ava"><img src="'+AV+'" alt=""></span><div class="rx-b"><span class="nm">'+esc(m.u)+'</span>'+body+tm+'</div></div>';
}
function render(){box.innerHTML='<div class="rx-day">Hari ini</div>'+msgs.map(line).join('');box.scrollTop=box.scrollHeight}
function save(){try{localStorage.setItem(KEY,JSON.stringify(msgs.filter(function(m){return !m.html}).slice(-100)))}catch(e){}}
function add(m){m.ts=m.ts||Date.now();msgs.push(m);save();render()}
function botReply(){
 if(Math.random()>.7)return;
 var R=['Setuju! 👍','Hahaha 😂','Mantap 🔥','Jom lepak','Betul tu','Okay noted 👌'];
 var u=NAMES[Math.floor(Math.random()*NAMES.length)];
 setTimeout(function(){
  var av=document.querySelectorAll('.rx-av'),e=av[Math.floor(Math.random()*av.length)];
  e.classList.add('talk');setTimeout(function(){e.classList.remove('talk')},1200);
  add({u:u,t:R[Math.floor(Math.random()*R.length)]})},1000+Math.random()*1500);
}
function send(){var i=$('rxInput'),v=i.value.trim();if(!v)return;add({me:1,t:v});i.value='';$('rxPop').classList.remove('show');botReply()}
render();

/* ---------- Butang ---------- */
$('rxBack').onclick=function(){var b=$('rcBack');if(b)b.click();else{ov.classList.remove('show');document.body.style.overflow=''}};
$('rxSend').onclick=send;
$('rxInput').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();send()}});

/* avatar */
document.querySelectorAll('.rx-av').forEach(function(a,i){a.onclick=function(){toast('Pengguna '+(i+1))}});

/* tukar wallpaper */
var wf=document.createElement('input');wf.type='file';wf.accept='image/*';wf.hidden=true;document.body.appendChild(wf);
function setWall(u){ov.style.setProperty('background','url("'+u+'") center/cover no-repeat','important')}
try{var sw=localStorage.getItem(WK);if(sw)setWall(sw)}catch(e){}
$('rxWall').onclick=function(){wf.click()};
wf.onchange=function(){var f=wf.files[0];if(!f)return;var r=new FileReader();r.onload=function(){setWall(r.result);try{localStorage.setItem(WK,r.result)}catch(e){toast('Wallpaper ditukar (tak dapat simpan, fail besar)');return}toast('Wallpaper ditukar')};r.readAsDataURL(f);wf.value=''};

/* gambar & kamera (hantar sebagai gambar) */
function pickImg(capture){
 var f=document.createElement('input');f.type='file';f.accept='image/*';if(capture)f.setAttribute('capture','environment');
 f.onchange=function(){var file=f.files[0];if(!file)return;var r=new FileReader();r.onload=function(){add({me:1,html:'<img src="'+r.result+'" alt="Gambar">'});botReply()};r.readAsDataURL(file)};
 f.click();
}
$('chImg').onclick=function(){pickImg(false)};
$('chCam').onclick=function(){pickImg(true)};
$('bCam').onclick=function(){pickImg(true)};

/* video call (pratonton kamera) */
var stream=null,facing='user';
function openCam(){
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return toast('Pelayar tak sokong kamera (perlu HTTPS)');
 if(stream){stream.getTracks().forEach(function(t){t.stop()})}
 navigator.mediaDevices.getUserMedia({video:{facingMode:facing},audio:true}).then(function(s){
  stream=s;$('rxCamV').srcObject=s;cam.classList.add('show');
 }).catch(function(){toast('Kamera/mikrofon tak dibenarkan')});
}
function closeCam(){if(stream){stream.getTracks().forEach(function(t){t.stop()});stream=null}cam.classList.remove('show');$('rxCall').style.display='none'}
$('chVid').onclick=openCam;$('bVid').onclick=openCam;$('rxJoin').onclick=openCam;
$('rxEnd').onclick=closeCam;
$('rxFlip').onclick=function(){facing=facing==='user'?'environment':'user';openCam()};

/* sembang suara (toggle) */
var voiceOn=false;
$('chVoice').onclick=function(){voiceOn=!voiceOn;$('chVoice').classList.toggle('on',voiceOn);toast(voiceOn?'Sembang suara: sertai':'Sembang suara: keluar')};

/* mesej suara (tekan mula / tekan henti) */
var rec=null,chunks=[];
function toggleRec(){
 if(rec&&rec.state==='recording'){rec.stop();return}
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return toast('Mikrofon tak disokong');
 navigator.mediaDevices.getUserMedia({audio:true}).then(function(s){
  chunks=[];rec=new MediaRecorder(s);
  rec.ondataavailable=function(e){if(e.data.size)chunks.push(e.data)};
  rec.onstop=function(){
   s.getTracks().forEach(function(t){t.stop()});
   $('chMic').classList.remove('rec');$('bMic').textContent='🎤';
   if(!chunks.length)return;
   var u=URL.createObjectURL(new Blob(chunks,{type:rec.mimeType||'audio/webm'}));
   add({me:1,html:'<audio controls src="'+u+'"></audio>'});
  };
  rec.start();$('chMic').classList.add('rec');$('bMic').textContent='🔴';toast('Merakam... tekan lagi untuk hantar');
 }).catch(function(){toast('Mikrofon tak dibenarkan')});
}
$('chMic').onclick=toggleRec;$('bMic').onclick=toggleRec;

/* emoji & tambah */
var pop=$('rxPop');
function showPop(list,kind){
 if(pop.classList.contains('show')&&pop.dataset.k===kind){pop.classList.remove('show');return}
 pop.dataset.k=kind;pop.classList.add('show');
 pop.innerHTML=list.map(function(e){return '<button type="button" data-e="'+e+'">'+e+'</button>'}).join('');
}
$('bEmo').onclick=function(){showPop('😀 😂 🥰 😍 😎 🤔 😭 😡 👍 🙏 🔥 🎉 💯 ❤️ 😊 🤝'.split(' '),'emo')};
$('bPlus').onclick=function(){showPop(['🌹','☕','🎁','💎','👑','🍀','🎵','⭐'],'plus')};
pop.onclick=function(e){
 var b=e.target.closest('button');if(!b)return;
 if(pop.dataset.k==='emo'){var i=$('rxInput');i.value+=b.dataset.e;i.focus()}
 else{add({me:1,html:'<span style="font-size:44px">'+b.dataset.e+'</span>'});pop.classList.remove('show')}
};
}
init();
})();
/* CHAT ROOM - KACA JELAS, WALLPAPER NAMPAK */
(function(){var s=document.createElement('style');s.textContent=
'#pgChat .rx-panel{background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,.04) 40%,rgba(255,255,255,.02))!important;-webkit-backdrop-filter:blur(1.5px) saturate(1.3)!important;backdrop-filter:blur(1.5px) saturate(1.3)!important;border-top:1.5px solid rgba(255,255,255,.6)!important;box-shadow:inset 0 2px 10px rgba(255,255,255,.35)!important}'+
'#pgChat .rx-b,#pgChat .rx-chip,#pgChat #rxCall,#pgChat .rx-in,#pgChat #rxWall,#pgChat .rx-day{background:rgba(255,255,255,.12)!important;-webkit-backdrop-filter:blur(3px)!important;backdrop-filter:blur(3px)!important;border:1.5px solid rgba(255,255,255,.5)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 4px 14px rgba(0,30,90,.25)!important}'+
'#pgChat .rx-row.me .rx-b{background:rgba(140,130,255,.45)!important}'+
'#pgChat .rx-chip.vid{border-color:#39d98a!important}'+
'#pgChat #rcx{text-shadow:0 1px 3px rgba(0,0,0,.6)}'+
'#pgChat #rxPop{background:rgba(255,255,255,.1)!important}';
document.head.appendChild(s)})();
/* ===== LIVE VIDEO BERBILANG ORANG (WebRTC + Firebase) =====
   GANTI 2 patch lama (SLOT + MASUK/KELUAR dan LIVE VIDEO DALAM SLOT).
   Tampal di PALING BAWAH JS. Mesti log masuk Firebase dulu. Maksimum 5 orang. */
(function(){
var COLL='rxSlots',SIG='rxSignals',STALE=90000,BEAT=25000;
var ICE={iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'}]};
/* Kalau live tak sampai pada sesetengah rangkaian data, tambah TURN di atas:
   {urls:'turn:SERVER',username:'USER',credential:'PASS'} */
var $=function(id){return document.getElementById(id)};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var toast=function(m){var t=$('toast');if(!t)return;t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(function(){t.classList.remove('on')},2000)};

async function boot(){
var stage=$('rxStage');
if(!stage||stage.querySelectorAll('.rx-av').length<5)return setTimeout(boot,400);
if(stage.dataset.live2)return;stage.dataset.live2='1';

var B='https://www.gstatic.com/firebasejs/10.12.2/',M;
try{M=await Promise.all(['app','auth','firestore'].map(function(m){return import(B+'firebase-'+m+'.js')}))}
catch(e){stage.dataset.live2='';return toast('Firebase gagal dimuat')}
var A=M[0],AU=M[1],FS=M[2];
if(!A.getApps().length){stage.dataset.live2='';return setTimeout(boot,800)}
var app=A.getApps()[0],auth=AU.getAuth(app),db=FS.getFirestore(app);

var els=[].slice.call(stage.querySelectorAll('.rx-av'));
var DEF=(stage.querySelector('.rx-av img')||{}).src||'';

/* ---------- CSS ---------- */
var css=document.createElement('style');
css.textContent=
'#rxStage .rx-av.empty{background:rgba(255,255,255,.1)!important;border:3px dashed rgba(255,255,255,.85)!important;box-shadow:0 0 14px rgba(255,255,255,.35)!important;display:flex;flex-direction:column;align-items:center;justify-content:center;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}'+
'#rxStage .rx-av.empty b{font-size:clamp(34px,11vw,56px);line-height:1;font-weight:300;color:#fff;text-shadow:0 2px 6px rgba(0,0,0,.6)}'+
'#rxStage .rx-av.empty small{font-size:12px;font-weight:700;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.7)}'+
'#rxStage .rx-av .nm{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:10px 4px 5px;font-size:12px;font-weight:700;text-align:center;color:#fff;background:linear-gradient(transparent,rgba(0,0,0,.75));white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
'#rxStage .rx-av.me{border-color:#7dffb0!important}'+
'#rxStage .rx-av .rx-lv{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#000}'+
'#rxStage .rx-av .lvtag{position:absolute;top:6px;left:50%;transform:translateX(-50%);z-index:3;background:#e5252a;color:#fff;font-size:10px;font-weight:800;padding:1px 7px;border-radius:8px}'+
'#chVid.live{background:rgba(229,37,42,.55)!important;border-color:#ff4b4b!important}#chVid.live b{color:#fff!important}'+
'#rxSheet2{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:8;display:none;flex-direction:column;min-width:210px;padding:8px;border-radius:20px;background:rgba(255,255,255,.16);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border:1.5px solid rgba(255,255,255,.6);box-shadow:0 10px 30px rgba(0,0,0,.4);color:#fff}'+
'#rxSheet2.show{display:flex}#rxSheet2 h4{margin:6px 10px;font-size:16px}'+
'#rxSheet2 button{border:0;background:none;color:#fff;text-align:left;padding:12px 14px;font-size:16px;font-weight:600;border-radius:12px;cursor:pointer}'+
'#rxSheet2 button:active{background:rgba(255,255,255,.2)}';
document.head.appendChild(css);

/* ---------- Keadaan ---------- */
var slots=[null,null,null,null,null],sigs=[],remote={},out={},inn={};
var localStream=null,myIdx=-1,mySess='',beat=null,joinAt=0,leftAt=0,seq=0;
var unSl=null,unSig=null,queue=Promise.resolve();
var user=function(){return auth.currentUser};
var active=function(i){var d=slots[i];return d&&Date.now()-d.ts<STALE?d:null};
var streamFor=function(uid){var u=user();return u&&uid===u.uid?localStream:remote[uid]};
var freeIdx=function(){for(var i=0;i<5;i++)if(!active(i))return i;return -1};
function needLogin(){toast('Log masuk dahulu untuk guna live')}
function myName(){var u=user(),p=$('pfNama'),n=p&&p.value.trim();return n||u.displayName||(u.email||'Pengguna').split('@')[0]}
function myPhoto(){
 var u=user();if(u.photoURL)return u.photoURL;
 var i=document.querySelector('#pfAva img');
 if(i&&i.complete&&i.naturalWidth){try{var c=document.createElement('canvas');c.width=c.height=96;var m=Math.min(i.naturalWidth,i.naturalHeight);c.getContext('2d').drawImage(i,(i.naturalWidth-m)/2,(i.naturalHeight-m)/2,m,m,0,0,96,96);return c.toDataURL('image/jpeg',.7)}catch(e){}}
 return '';
}

/* ---------- Lukis slot ---------- */
function renderSlot(i){
 var s=els[i],d=active(i),u=user();
 var isMe=!!(d&&u&&d.uid===u.uid),stm=d?streamFor(d.uid):null,showV=!!(d&&d.live&&stm);
 var sg=d?[d.uid,d.name,d.photo,d.live,showV].join('|'):'';
 if(sigs[i]===sg)return;sigs[i]=sg;
 s.classList.toggle('empty',!d);s.classList.toggle('me',isMe);
 if(!d){s.innerHTML='<b>+</b><small>Tambah</small>';s.setAttribute('aria-label','Tambah orang');return}
 s.setAttribute('aria-label',d.name);
 s.innerHTML='<img src="'+esc(d.photo||DEF)+'" alt=""><span class="nm">'+esc(d.name)+(isMe?' (Saya)':'')+'</span>'+(d.live?'<span class="lvtag">● LIVE</span>':'');
 if(showV){
  var v=document.createElement('video');v.className='rx-lv';v.autoplay=true;v.playsInline=true;v.muted=isMe;
  if(isMe)v.style.transform='scaleX(-1)';
  v.srcObject=stm;s.insertBefore(v,s.firstChild);
  var p=v.play();if(p&&p.catch)p.catch(function(){v.muted=true;v.play().catch(function(){})});
 }
}
function updateUI(){
 var n=0,other=null,u=user();
 for(var i=0;i<5;i++){var d=active(i);if(d){n++;if(u&&d.live&&d.uid!==u.uid&&!other)other=d}}
 var sm=document.querySelector('#chVoice small');if(sm)sm.textContent=n+' orang';
 var c=$('chVid');if(c){c.classList.toggle('live',!!localStream);var b=c.querySelector('b');if(b)b.textContent=localStream?'Tamat Video':'Sertai Video'}
 var cb=$('rxCall');
 if(cb){if(other&&!localStream){cb.style.display='';var t=cb.querySelector('b');if(t)t.textContent=other.name+' sedang live video'}else cb.style.display='none'}
}
function renderAll(){for(var i=0;i<5;i++)renderSlot(i);updateUI()}

/* ---------- Kehadiran (masuk / keluar slot) ---------- */
function startBeat(){if(beat)return;beat=setInterval(function(){if(myIdx>=0)updateSlot({ts:Date.now()})},BEAT)}
function stopBeat(){clearInterval(beat);beat=null}
function updateSlot(o){if(myIdx<0)return Promise.resolve();return FS.updateDoc(FS.doc(db,COLL,String(myIdx)),o).catch(function(){})}

async function joinSlot(i){
 var u=user();if(!u)return needLogin();
 if(myIdx===i)return;
 if(myIdx<0)mySess=Math.random().toString(36).slice(2,10);
 var ref=FS.doc(db,COLL,String(i));
 var data={uid:u.uid,name:myName(),photo:myPhoto(),live:!!localStream,sess:mySess,ts:Date.now()};
 try{
  await FS.runTransaction(db,async function(tx){
   var s=await tx.get(ref),d=s.exists()?s.data():null;
   if(d&&d.uid!==u.uid&&Date.now()-d.ts<STALE)throw new Error('penuh');
   tx.set(ref,data);
  });
 }catch(e){toast(e.message==='penuh'?'Slot sudah diisi':'Gagal masuk: '+(e.code||e.message));return}
 var old=myIdx;myIdx=i;joinAt=Date.now();
 if(old>=0)FS.deleteDoc(FS.doc(db,COLL,String(old))).catch(function(){});
 startBeat();toast('Anda masuk bilik');
}
async function leaveRoom(){
 await stopLive();
 var old=myIdx;myIdx=-1;leftAt=Date.now();stopBeat();
 if(old>=0)await FS.deleteDoc(FS.doc(db,COLL,String(old))).catch(function(){});
 toast('Anda keluar bilik');renderAll();
}

/* ---------- Live ---------- */
async function goLive(){
 var u=user();if(!u)return needLogin();
 if(localStream)return;
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.RTCPeerConnection)return toast('Pelayar tak sokong live (perlu HTTPS)');
 if(myIdx<0){var f=freeIdx();if(f<0)return toast('Bilik penuh');await joinSlot(f);if(myIdx<0)return}
 var s;
 try{s=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user'},audio:true})}
 catch(e){return toast('Kamera/mikrofon tak dibenarkan')}
 localStream=s;
 await updateSlot({live:true});
 reconcile();toast('Live video bermula');
}
async function stopLive(){
 if(!localStream)return;
 localStream.getTracks().forEach(function(t){t.stop()});localStream=null;
 Object.keys(out).forEach(function(k){closeOut(k)});
 await updateSlot({live:false});
 renderAll();
}

/* ---------- WebRTC ---------- */
function closeOut(uid){var pc=out[uid];if(pc){try{pc.close()}catch(e){}delete out[uid]}}
function closeIn(uid){var pc=inn[uid];if(pc){try{pc.close()}catch(e){}delete inn[uid]}if(remote[uid]){delete remote[uid];renderAll()}}
function watch(pc,onBad){
 var t;
 pc.onconnectionstatechange=function(){
  var s=pc.connectionState;clearTimeout(t);
  if(s==='failed'||s==='closed')onBad();
  else if(s==='disconnected')t=setTimeout(onBad,8000);
 };
}
function send(to,type,sid,data){
 var u=user();if(!u)return;
 return FS.addDoc(FS.collection(db,SIG),{from:u.uid,to:to,type:type,sid:sid,data:JSON.stringify(data),ts:Date.now(),n:++seq}).catch(function(){});
}
function flush(pc){var q=pc._q;pc._q=[];q.forEach(function(c){pc.addIceCandidate(c).catch(function(){})})}

/* penerbit (yang live) -> penonton (semua yang ada dalam slot) */
async function publishTo(uid,sess){
 if(!localStream||out[uid]||!user())return;
 var pc=new RTCPeerConnection(ICE),sid=Math.random().toString(36).slice(2,10);
 pc._q=[];pc._sid=sid;pc._sess=sess;out[uid]=pc;
 localStream.getTracks().forEach(function(t){pc.addTrack(t,localStream)});
 pc.onicecandidate=function(e){if(e.candidate)send(uid,'ice',sid,{role:'pub',c:e.candidate.toJSON()})};
 watch(pc,function(){if(out[uid]===pc){closeOut(uid);setTimeout(reconcile,1500)}});
 try{var o=await pc.createOffer();await pc.setLocalDescription(o);send(uid,'offer',sid,{sdp:o.sdp})}
 catch(e){closeOut(uid)}
}
async function onOffer(from,sid,data){
 closeIn(from);
 var pc=new RTCPeerConnection(ICE);
 pc._q=[];pc._sid=sid;inn[from]=pc;
 pc.ontrack=function(e){remote[from]=e.streams[0];renderAll()};
 pc.onicecandidate=function(e){if(e.candidate)send(from,'ice',sid,{role:'sub',c:e.candidate.toJSON()})};
 watch(pc,function(){if(inn[from]===pc)closeIn(from)});
 await pc.setRemoteDescription({type:'offer',sdp:data.sdp});flush(pc);
 var a=await pc.createAnswer();await pc.setLocalDescription(a);
 send(from,'answer',sid,{sdp:a.sdp});
}
async function handle(d){
 var m=d.data();FS.deleteDoc(d.ref).catch(function(){});
 if(Date.now()-m.ts>300000)return;
 var data;try{data=JSON.parse(m.data)}catch(e){return}
 if(m.type==='offer')return onOffer(m.from,m.sid,data);
 if(m.type==='answer'){
  var pc=out[m.from];if(!pc||pc._sid!==m.sid)return;
  await pc.setRemoteDescription({type:'answer',sdp:data.sdp});flush(pc);return;
 }
 if(m.type==='ice'){
  var p2=data.role==='pub'?inn[m.from]:out[m.from];
  if(!p2||p2._sid!==m.sid)return;
  if(p2.remoteDescription)await p2.addIceCandidate(data.c).catch(function(){});else p2._q.push(data.c);
 }
}
function onSignals(snap){
 var add=snap.docChanges().filter(function(c){return c.type==='added'}).map(function(c){return c.doc});
 add.sort(function(a,b){var x=a.data(),y=b.data();return (x.ts-y.ts)||(x.n-y.n)});
 add.forEach(function(d){queue=queue.then(function(){return handle(d)}).catch(function(){})});
}

/* ---------- Selaraskan semua ---------- */
function reconcile(){
 var u=user(),present={},found=-1,i;
 for(i=0;i<5;i++){var d=active(i);if(d){present[d.uid]=d;if(u&&d.uid===u.uid)found=i}}
 if(found>=0){
  if(myIdx<0&&Date.now()-leftAt>4000){myIdx=found;startBeat()}
  else if(myIdx>=0)myIdx=found;
 }else if(myIdx>=0&&Date.now()-joinAt>4000){
  myIdx=-1;stopBeat();
  if(localStream){localStream.getTracks().forEach(function(t){t.stop()});localStream=null;Object.keys(out).forEach(function(k){closeOut(k)})}
 }
 var mine=u&&present[u.uid];
 if(mine&&mine.live&&!localStream)updateSlot({live:false});
 Object.keys(out).forEach(function(uid){var x=present[uid];if(!x||!localStream||x.sess!==out[uid]._sess)closeOut(uid)});
 if(localStream&&u)Object.keys(present).forEach(function(uid){if(uid!==u.uid&&!out[uid])publishTo(uid,present[uid].sess)});
 Object.keys(inn).forEach(function(uid){var x=present[uid];if(!x||!x.live)closeIn(uid)});
 renderAll();
}
function cleanupAll(){
 if(localStream){localStream.getTracks().forEach(function(t){t.stop()});localStream=null}
 Object.keys(out).forEach(function(k){closeOut(k)});
 Object.keys(inn).forEach(function(k){try{inn[k].close()}catch(e){}});
 inn={};remote={};slots=[null,null,null,null,null];myIdx=-1;stopBeat();sigs=[];renderAll();
}

/* ---------- Menu kecil bila tekan slot ---------- */
var sheet=document.createElement('div');sheet.id='rxSheet2';stage.appendChild(sheet);
function closeSheet(){sheet.classList.remove('show')}
function openSheet(i,d){
 var u=user(),mineSlot=u&&d.uid===u.uid;
 sheet.innerHTML='<h4>'+esc(d.name)+'</h4>'+
  (mineSlot?'<button data-a="live">'+(localStream?'■ Tamat live':'🔴 Mula live')+'</button><button data-a="leave">🚪 Keluar bilik</button>'
          :'<button data-a="prof">👤 Lihat profil</button><button data-a="msg">💬 Mesej @'+esc(d.name)+'</button>')+
  '<button data-a="x">✕ Tutup</button>';
 sheet.dataset.i=i;sheet.classList.add('show');
}
sheet.onclick=function(e){
 var b=e.target.closest('button');if(!b)return;
 var d=active(+sheet.dataset.i),a=b.dataset.a;closeSheet();
 if(a==='live')localStream?stopLive():goLive();
 else if(a==='leave')leaveRoom();
 else if(a==='msg'&&d){var inp=$('rxInput');if(inp){inp.value='@'+d.name+' ';inp.focus()}}
 else if(a==='prof'&&d)toast('Profil '+d.name);
};
stage.addEventListener('click',function(e){if(!e.target.closest('.rx-av,#rxSheet2'))closeSheet()});
els.forEach(function(s,i){
 s.onclick=function(e){
  e.stopPropagation();
  if(!user())return needLogin();
  if(sheet.classList.contains('show')){closeSheet();return}
  var d=active(i);
  if(!d)joinSlot(i);else openSheet(i,d);
 };
});

/* butang video (chip, ikon bawah, SERTAI) */
document.addEventListener('click',function(e){
 if(!e.target.closest('#chVid,#bVid,#rxJoin'))return;
 e.stopImmediatePropagation();e.preventDefault();
 if(localStream)stopLive();else goLive();
},true);

/* ---------- Mula ---------- */
AU.onAuthStateChanged(auth,function(u){
 if(unSig){unSig();unSig=null}
 if(unSl){unSl();unSl=null}
 cleanupAll();
 if(!u)return;
 unSl=FS.onSnapshot(FS.collection(db,COLL),function(s){
  var arr=[null,null,null,null,null];
  s.forEach(function(d){var i=+d.id;if(i>=0&&i<5)arr[i]=d.data()});
  slots=arr;reconcile();
 },function(e){toast('Bilik: '+e.code)});
 unSig=FS.onSnapshot(FS.query(FS.collection(db,SIG),FS.where('to','==',u.uid)),onSignals,function(e){toast('Signal: '+e.code)});
});
setInterval(reconcile,10000);
addEventListener('pagehide',function(){
 if(myIdx>=0)FS.deleteDoc(FS.doc(db,COLL,String(myIdx))).catch(function(){});
});
renderAll();
}
boot();
})();
/* ===== REPAIR - KECILKAN LOGO + SEMUA ELEMEN (tampal paling bawah) ===== */
(function(){
var s=document.createElement('style');
s.textContent=
/* LOGO */
'img.logo-img{width:42px!important;height:42px!important;object-fit:contain!important}'+
'img.alogo{width:120px!important;height:120px!important;object-fit:contain!important}'+
'img.pf-logo{width:54px!important;height:54px!important;object-fit:contain!important}'+
'.brand h1{font-size:24px!important;line-height:1.1!important}'+
'#auth h1{font-size:28px!important}'+
'#auth .alogo{margin:0 auto 8px!important}'+
/* HEADER + AVATAR */
'header{padding:8px 10px!important}'+
'.avatar{width:40px!important;height:40px!important;font-size:20px!important}'+
'.avatar.sm{width:32px!important;height:32px!important;font-size:16px!important}'+
/* POST */
'.post{padding:10px 12px!important}'+
'.post .msg{font-size:14px!important;line-height:1.45!important}'+
'.post .who{font-size:14px!important}'+
'.post .when{font-size:11px!important}'+
/* CHAT ROOM - lawan patch besarkan tadi */
'#pgChat .rc-seats .rs .av{width:52px!important;height:52px!important;font-size:28px!important}'+
'#pgChat .rc-seats .rs b{font-size:12px!important}'+
'#pgChat .rc-seats .rs em{font-size:10px!important}'+
'#pgChat .rc-b{font-size:15px!important;line-height:1.4!important;padding:8px 12px!important}'+
'#pgChat .rc-av{width:36px!important;height:36px!important;font-size:20px!important}'+
'#pgChat .rc-in input{height:44px!important;font-size:15px!important}'+
'#pgChat .rc-b2{width:40px!important;height:40px!important;font-size:20px!important}'+
'#pgChat #rcGift{width:44px!important;height:44px!important;font-size:30px!important}'+
'#pgChat .rc-ht b{font-size:15px!important}'+
'#pgChat .rc-ht small{font-size:12px!important}'+
'#pgChat .rc-hav{width:44px!important;height:44px!important;font-size:26px!important}'+
'#pgChat .rc-tabs button{font-size:14px!important;padding:7px 14px!important}'+
'#pgChat .rx-b{font-size:15px!important}'+
'#pgChat .rx-ava{width:38px!important;height:38px!important}'+
'#pgChat .rx-av{width:min(22vw,96px)!important}';
document.head.appendChild(s);
setInterval(function(){if(!document.head.contains(s))document.head.appendChild(s)},1000);
})();
/* ===== CHAT ROOM + LIVE CHAT AWAM + ONLINE: KONGSI SEMUA ORANG (Firebase) =====
   Tampal di PALING BAWAH JS (selepas patch live video). Jangan padam patch lain.
   Guna koleksi chats/public/messages yang dah ada rules - TAK PERLU ubah rules. */
(function(){
var CLOUD='lznwlc5h',PRESET='mychat_video';
var $=function(id){return document.getElementById(id)};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var toast=function(m){var t=$('toast');if(!t)return;t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(function(){t.classList.remove('on')},2000)};
var AV='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#2ba3e0"/><path d="M10 100c2-24 18-32 40-32s38 8 40 32z" fill="#1a1a1a"/><path d="M40 68l10 16 10-16-4-5h-12z" fill="#fff"/><ellipse cx="50" cy="42" rx="15" ry="18" fill="#f0b48a"/><path d="M34 40c-1-18 8-25 16-25s17 7 16 25c-4-9-10-11-16-11s-12 2-16 11z" fill="#1a1a1a"/></svg>');
var hm=function(t){return new Date(t).toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'})};

async function boot(){
var box=$('rxMsgs');
if(!box||!$('rxSend'))return setTimeout(boot,400);
if(box.dataset.chat2)return;box.dataset.chat2='1';

var B='https://www.gstatic.com/firebasejs/10.12.2/',M;
try{M=await Promise.all(['app','auth','firestore'].map(function(m){return import(B+'firebase-'+m+'.js')}))}
catch(e){box.dataset.chat2='';return toast('Firebase gagal dimuat')}
var A=M[0],AU=M[1],FS=M[2];
if(!A.getApps().length){box.dataset.chat2='';return setTimeout(boot,800)}
var app=A.getApps()[0],auth=AU.getAuth(app),db=FS.getFirestore(app);

var css=document.createElement('style');
css.textContent='.rx-b video{max-width:100%;max-height:260px;border-radius:12px;display:block;margin:2px 0}.rx-b .big{font-size:44px;line-height:1.1}.rx-b img{cursor:pointer}';
document.head.appendChild(css);

var msgs=[],shown={},users=[],unM=null,unU=null,sending=false;
var user=function(){return auth.currentUser};
function needLogin(){toast('Log masuk dahulu untuk sembang')}
function myName(){var u=user(),p=$('pfNama'),n=p&&p.value.trim();return n||u.displayName||(u.email||'Pengguna').split('@')[0]}
var MSGS=function(){return FS.collection(db,'chats','public','messages')};

/* ---------- Hantar ---------- */
async function sendMsg(o){
 var u=user();if(!u)return needLogin();
 try{
  await FS.addDoc(MSGS(),Object.assign({uid:u.uid,name:myName(),text:'',mediaURL:'',mediaType:'',createdAt:FS.serverTimestamp()},o));
 }catch(e){toast('Gagal hantar: '+(e.code||e.message))}
}
function sendText(t,extra){
 var i=$('rxInput');
 if(t==null){t=(i.value||'').trim();if(!t)return;i.value='';var pop=$('rxPop');if(pop)pop.classList.remove('show')}
 sendMsg(Object.assign({text:String(t).slice(0,500)},extra||{}));
}
function upload(blob,name,folder){
 return new Promise(function(ok,no){
  var fd=new FormData();fd.append('file',blob,name);fd.append('upload_preset',PRESET);fd.append('folder',folder);
  var x=new XMLHttpRequest();x.open('POST','https://api.cloudinary.com/v1_1/'+CLOUD+'/auto/upload');
  x.upload.onprogress=function(e){if(e.lengthComputable)toast('Memuat naik '+Math.round(e.loaded/e.total*100)+'%')};
  x.onload=function(){if(x.status<300){try{ok(JSON.parse(x.responseText).secure_url)}catch(e){no(new Error('balasan tak sah'))}}else no(new Error('cloudinary '+x.status))};
  x.onerror=function(){no(new Error('rangkaian'))};
  x.send(fd);
 });
}
function pickMedia(camera){
 var u=user();if(!u)return needLogin();
 var f=document.createElement('input');f.type='file';f.accept=camera?'image/*':'image/*,video/*';
 if(camera)f.setAttribute('capture','environment');
 f.onchange=async function(){
  var file=f.files[0];if(!file)return;
  var vid=file.type.indexOf('video')===0;
  if(file.size>(vid?50:10)*1024*1024)return toast(vid?'Video melebihi 50MB':'Gambar melebihi 10MB');
  try{
   var url=await upload(file,file.name||'media','chat/public/'+u.uid);
   await sendMsg({mediaURL:url,mediaType:vid?'v':'i'});
  }catch(e){toast('Gagal muat naik: '+e.message)}
 };
 f.click();
}
var rec=null,chunks=[];
function toggleRec(){
 if(rec&&rec.state==='recording'){rec.stop();return}
 var u=user();if(!u)return needLogin();
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.MediaRecorder)return toast('Mikrofon tak disokong');
 navigator.mediaDevices.getUserMedia({audio:true}).then(function(s){
  chunks=[];rec=new MediaRecorder(s);
  rec.ondataavailable=function(e){if(e.data.size)chunks.push(e.data)};
  rec.onstop=async function(){
   s.getTracks().forEach(function(t){t.stop()});
   $('chMic').classList.remove('rec');$('bMic').textContent='🎤';
   if(!chunks.length)return;
   try{
    toast('Menghantar suara...');
    var blob=new Blob(chunks,{type:rec.mimeType||'audio/webm'});
    var url=await upload(blob,'suara.webm','chat/public/'+u.uid);
    await sendMsg({mediaURL:url,mediaType:'v',audio:true});
   }catch(e){toast('Gagal hantar suara: '+e.message)}
  };
  rec.start();$('chMic').classList.add('rec');$('bMic').textContent='🔴';toast('Merakam... tekan lagi untuk hantar');
 }).catch(function(){toast('Mikrofon tak dibenarkan')});
}

/* ambil alih butang lama (yang simpan dalam telefon sahaja) */
function block(e){e.stopImmediatePropagation();e.preventDefault()}
document.addEventListener('click',function(e){
 var t=e.target;if(!t||!t.closest)return;
 if(t.closest('#rxSend')){block(e);sendText();return}
 if(t.closest('#chImg')){block(e);pickMedia(false);return}
 if(t.closest('#chCam,#bCam')){block(e);pickMedia(true);return}
 if(t.closest('#chMic,#bMic')){block(e);toggleRec();return}
 var pb=t.closest('#rxPop button'),pop=$('rxPop');
 if(pb&&pop&&pop.dataset.k==='plus'){block(e);sendText(pb.dataset.e,{sticker:true});pop.classList.remove('show')}
},true);
document.addEventListener('keydown',function(e){
 if(e.target&&e.target.id==='rxInput'&&e.key==='Enter'){block(e);sendText()}
},true);

/* ---------- Lukis Chat Room ---------- */
function bubble(m,uid){
 var me=m.uid===uid,body='';
 if(m.mediaURL){
  if(m.audio)body+='<audio controls preload="none" src="'+esc(m.mediaURL)+'"></audio>';
  else if(m.mediaType==='v')body+='<video controls playsinline preload="metadata" src="'+esc(m.mediaURL)+'"></video>';
  else body+='<img loading="lazy" alt="Gambar" src="'+esc(m.mediaURL)+'">';
 }
 if(m.text)body+=m.sticker?'<span class="big">'+esc(m.text)+'</span>':'<span>'+esc(m.text)+'</span>';
 var ts=m.createdAt&&m.createdAt.toMillis?m.createdAt.toMillis():Date.now();
 var tm='<span class="tm">'+hm(ts)+(me?' ✓✓':'')+'</span>';
 if(me)return '<div class="rx-row me"><div class="rx-b">'+body+tm+'</div></div>';
 return '<div class="rx-row"><span class="rx-ava"><img src="'+AV+'" alt=""></span><div class="rx-b"><span class="nm">'+esc(m.name||'Pengguna')+'</span>'+body+tm+'</div></div>';
}
function renderRoom(){
 var u=user();
 if(!u){box.innerHTML='<div class="rx-day">Log masuk untuk sembang</div>';box.dataset.live='';shown={};return}
 if(!box.dataset.live){box.innerHTML='<div class="rx-day">Hari ini</div>';box.dataset.live='1';shown={}}
 var near=box.scrollHeight-box.scrollTop-box.clientHeight<140,first=!Object.keys(shown).length,add=false,mine=false;
 msgs.forEach(function(m){
  if(shown[m.id])return;shown[m.id]=1;add=true;
  if(m.uid===u.uid)mine=true;
  box.insertAdjacentHTML('beforeend',bubble(m,u.uid));
 });
 if(add&&(near||first||mine))box.scrollTop=box.scrollHeight;
}
box.addEventListener('click',function(e){
 var i=e.target.closest&&e.target.closest('.rx-b img');
 if(i)window.open(i.src,'_blank');
});

/* ---------- Live Chat Awam (skrin utama) ---------- */
function renderAwam(){
 var b=$('chatAwamBody');if(!b||!user())return;
 b.innerHTML=msgs.slice(-30).map(function(m){
  var mine=m.uid===user().uid;
  var t=m.text||(m.audio?'🎤 mesej suara':m.mediaType==='v'?'🎥 video':m.mediaURL?'🖼️ gambar':'');
  return '<div class="lc-m"><span class="av">'+(mine?'😎':'🙂')+'</span><div class="tx"><b>'+esc(m.name||'Pengguna')+'</b>'+esc(t)+'</div></div>';
 }).join('');
 b.scrollTop=b.scrollHeight;
}
function awamSend(){
 var i=$('chatAwamInput');if(!i)return;
 var t=i.value.trim();if(!t)return;
 if(!user())return needLogin();
 i.value='';sendMsg({text:t.slice(0,500)});
}
var as=$('chatAwamSend'),ai=$('chatAwamInput');
if(as)as.addEventListener('click',awamSend);
if(ai)ai.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();awamSend()}});

/* ---------- Bilangan online ---------- */
function renderOnline(){
 var n=0;
 users.forEach(function(u){
  var ls=u.lastSeen&&u.lastSeen.toMillis?u.lastSeen.toMillis():Date.now();
  if(u.online&&Date.now()-ls<150000)n++;
 });
 var s=document.querySelector('.pill span');if(s)s.innerHTML='Online<br>'+n;
}
setInterval(renderOnline,30000);

/* ---------- Mula ---------- */
AU.onAuthStateChanged(auth,function(u){
 if(unM){unM();unM=null}
 if(unU){unU();unU=null}
 msgs=[];shown={};box.dataset.live='';
 renderRoom();
 if(!u)return;
 unM=FS.onSnapshot(FS.query(MSGS(),FS.orderBy('createdAt'),FS.limitToLast(100)),function(s){
  msgs=s.docs.map(function(d){return Object.assign({id:d.id},d.data({serverTimestamps:'estimate'}))});
  renderRoom();renderAwam();
 },function(e){toast('Chat: '+e.code)});
 unU=FS.onSnapshot(FS.query(FS.collection(db,'users'),FS.limit(200)),function(s){
  users=s.docs.map(function(d){return d.data()});renderOnline();
 },function(){});
});
renderRoom();
}
boot();
})();
// ===== PAPAN VIDEO - SEMUA FUNGSI - TAMPAL PALING BAWAH JS =====
let papanVideos = JSON.parse(localStorage.getItem('mychat_papan') || '[]');
let papanSaved = JSON.parse(localStorage.getItem('mychat_papan_saved') || '[]');
let papanMuted = false;

function tunjukPapanVideo(){
  let box = document.querySelector('#papanVideo .papan-video');
  if(!box) box = document.querySelector('#papanVideo');
  if(!box) return;

  if(papanVideos.length === 0){
    box.innerHTML = `
      <div style="padding:30px 16px;text-align:center;color:#fff">
        <div style="font-size:48px">🎬</div>
        <b>Belum ada video lagi</b>
        <p style="font-size:13px;opacity:.8;margin:8px 0 14px">Jadi orang pertama upload video!</p>
        <button onclick="uploadVideoBaru()" style="padding:10px 18px;border-radius:20px;border:0;background:linear-gradient(90deg,#2a6bff,#b04bff);color:#fff;font-weight:700">+ Upload Video</button>
      </div>`;
    return;
  }

  box.innerHTML = papanVideos.map((v,i)=>`
    <div class="pv-item">
      <video class="pv-vid" src="${v.src}" loop playsinline muted="${papanMuted?'muted':''}" onclick="tekanVideo(this)"></video>
      <div class="pv-right">
        <button class="pv-act ${v.liked?'on':''}" onclick="likeVideo(${i},this)">❤️<span>${v.likes}</span></button>
        <button class="pv-act" onclick="komenVideo(${i})">💬<span>${v.comments.length}</span></button>
        <button class="pv-act" onclick="kongsiVideo(${i})">↗️<span>Kongsi</span></button>
        <button class="pv-act" onclick="simpanVideo(${i},this)">🔖<span>${papanSaved.includes(i)?'Disimpan':'Simpan'}</span></button>
        <button class="pv-act" onclick="bunyiVideo()">🔊<span>${papanMuted?'Senyap':'Bunyi'}</span></button>
        <button class="pv-act" onclick="fullscreenVideo(${i})">⛶<span>Full</span></button>
        ${v.saya ? `<button class="pv-act" onclick="padamVideo(${i})">🗑️<span>Padam</span></button>` : ''}
        <button class="pv-act" onclick="laporVideo(${i})">⚠️<span>Lapor</span></button>
      </div>
      <div class="pv-bottom">
        <div class="pv-user"><b>${v.nama}</b> <button class="pv-follow ${v.follow?'on':''}" onclick="ikutVideo(${i},this)">${v.follow?'Diikuti':'Ikut'}</button></div>
        <div class="pv-cap">${v.caption}</div>
      </div>
    </div>
  `).join('');
}

// 1. PLAY / PAUSE
function tekanVideo(vid){ if(vid.paused) vid.play(); else vid.pause(); }

// 2. SWIPE - dah auto sebab CSS scroll-snap, tambah keyboard
document.addEventListener('keydown', e=>{
  let box = document.querySelector('#papanVideo .papan-video');
  if(!box) return;
  if(e.key === 'ArrowDown') box.scrollBy({top: 360, behavior:'smooth'});
  if(e.key === 'ArrowUp') box.scrollBy({top: -360, behavior:'smooth'});
});

// 3. LIKE
function likeVideo(i, btn){
  papanVideos[i].liked = !papanVideos[i].liked;
  papanVideos[i].likes += papanVideos[i].liked ? 1 : -1;
  simpanPapan(); tunjukPapanVideo();
}

// 4. KOMEN
function komenVideo(i){
  let senarai = papanVideos[i].comments.length ? papanVideos[i].comments.join('\n') : 'Belum ada komen';
  let c = prompt('Komen untuk video ni:\n\n' + senarai + '\n\nTulis komen baru:');
  if(!c) return;
  papanVideos[i].comments.push(c);
  simpanPapan(); tunjukPapanVideo();
  alert('Komen dah dihantar!');
}

// 5. IKUT
function ikutVideo(i, btn){
  papanVideos[i].follow = !papanVideos[i].follow;
  simpanPapan(); tunjukPapanVideo();
}

// 6. KONGSI
function kongsiVideo(i){
  let link = location.href + '#video-' + i;
  if(navigator.share){ navigator.share({title:'Papan Video MyChat', text:papanVideos[i].caption, url:link}); }
  else { prompt('Salin link video ni:', link); }
}

// 7. SIMPAN
function simpanVideo(i, btn){
  if(papanSaved.includes(i)){ papanSaved = papanSaved.filter(x=>x!==i); alert('Dah buang dari simpanan'); }
  else { papanSaved.push(i); alert('Video dah disimpan! Tengok kat Profil'); }
  localStorage.setItem('mychat_papan_saved', JSON.stringify(papanSaved));
  tunjukPapanVideo();
}

// 8. BUNYI
function bunyiVideo(){
  papanMuted = !papanMuted;
  document.querySelectorAll('.pv-vid').forEach(v=> v.muted = papanMuted);
  tunjukPapanVideo();
}

// 9. FULLSCREEN
function fullscreenVideo(i){
  let v = document.querySelectorAll('.pv-vid')[i];
  if(!v) return;
  if(v.requestFullscreen) v.requestFullscreen();
  else alert('Fullscreen tak disokong kat browser ni');
}

// 10. UPLOAD
function uploadVideoBaru(){
  let input = document.createElement('input');
  input.type = 'file'; input.accept = 'video/*';
  input.onchange = function(){
    let file = input.files[0]; if(!file) return;
    let url = URL.createObjectURL(file);
    let cap = prompt('Tulis caption video ni:') || '';
    papanVideos.unshift({src:url, nama:'Saya', caption:cap, likes:0, comments:[], follow:false, liked:false, saya:true});
    simpanPapan(); tunjukPapanVideo();
    alert('Video dah naik kat Papan Video!');
  };
  input.click();
}

// 11. PADAM SENDIRI
function padamVideo(i){
  if(!confirm('Padam video ni?')) return;
  papanVideos.splice(i,1);
  simpanPapan(); tunjukPapanVideo();
}

// 12. LAPOR
function laporVideo(i){
  let sebab = prompt('Kenapa nak lapor video ni?');
  if(sebab) alert('Terima kasih. Video ni dah dilapor untuk semakan.');
}

function simpanPapan(){ localStorage.setItem('mychat_papan', JSON.stringify(papanVideos)); }
tunjukPapanVideo();
