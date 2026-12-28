
(function(){
if(document.getElementById('tvFloat'))return;
const ch=[['Astro Awani','UC5dYmq91e5_g54krpO06NJw'],['Berita RTM','UCjUxj4cyy_F0tVCT8WfmdZQ'],['Sinar Harian','UCw4qwolPV17VjsEXf3grVcA'],['KiniTV','UC9ULnkwvyofZ_sWrzRpyvrg']];
const link=[['TV1','https://rtmklik.rtm.gov.my'],['TV2','https://rtmklik.rtm.gov.my'],['TV Okey','https://rtmklik.rtm.gov.my'],['Sukan RTM','https://rtmklik.rtm.gov.my'],['TV6','https://rtmklik.rtm.gov.my'],['RTM Parlimen','https://rtmklik.rtm.gov.my'],['TV3','https://www.tonton.com.my'],['DidikTV','https://www.tonton.com.my'],['8TV','https://www.tonton.com.my'],['TV9','https://www.tonton.com.my'],['TV AlHijrah','https://alhijrahplus.com'],['Bernama TV','https://www.youtube.com/@bernamatv_502/live'],['Awesome TV','https://awesometv.my'],['SUKE TV','https://www.mana2.my'],['TVS','https://tvsarawak.my']];
const box=document.createElement('div');box.id='tvFloat';
box.style.cssText='position:fixed;left:50%;top:18%;transform:translateX(-50%);width:min(92vw,420px);z-index:99999;display:none;color:#fff;font-family:system-ui,sans-serif;border:1px solid #fff6;border-radius:18px;background:#00000055;overflow:hidden;touch-action:none';
box.innerHTML='<div id="tvHead" style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px"><b id="tvNama">📺 MyChat TV</b><span><button id="tvKecil">➖</button> <button id="tvBesar">⛶</button> <button id="tvTutup">✕</button></span></div><iframe id="tvFrame" style="width:100%;aspect-ratio:16/9;border:0;background:#000;display:block" allow="autoplay;encrypted-media;picture-in-picture" allowfullscreen></iframe><div id="tvList" style="max-height:38vh;overflow:auto;padding:8px;display:grid;grid-template-columns:1fr 1fr;gap:8px"></div><div id="tvResize" style="position:absolute;right:0;bottom:0;width:34px;height:34px;cursor:nwse-resize"></div>';
document.body.appendChild(box);
box.querySelectorAll('button').forEach(b=>b.style.cssText='border:1px solid #fff6;background:#ffffff22;color:#fff;border-radius:999px;padding:6px 11px');
const list=box.querySelector('#tvList'),frame=box.querySelector('#tvFrame'),nama=box.querySelector('#tvNama');
function main(n,id){nama.textContent='▶ '+n;frame.src='https://www.youtube.com/embed/live_stream?channel='+id+'&autoplay=1&mute=1'}
ch.forEach(c=>{const b=document.createElement('button');b.textContent='🔴 '+c[0];b.style.cssText='padding:13px 6px;border-radius:13px;border:1px solid #fff6;background:#ffffff22;color:#fff';b.onclick=()=>main(c[0],c[1]);list.appendChild(b)});
link.forEach(c=>{const a=document.createElement('a');a.textContent=c[0];a.href=c[1];a.target='_blank';a.style.cssText='padding:13px 6px;border-radius:13px;border:1px solid #fff6;background:#ffffff18;color:#fff;text-align:center;text-decoration:none';list.appendChild(a)});
// butang TV dalam menu: cari Radio, kalau tak jumpa letak terapung
const btn=document.createElement('button');btn.textContent='📺 TV';btn.style.cssText='padding:12px 16px;border-radius:14px;border:1px solid #fff8;background:#ffffff22;color:#fff;font-size:16px;margin:4px';
btn.onclick=()=>{box.style.display='block';if(!frame.src)main('Astro Awani',ch[0][1])};
function letakMenu(){if(btn.isConnected)return true;const els=[...document.querySelectorAll('button,a,li,div,span')].filter(e=>/Radio/.test(e.textContent)&&e.textContent.trim().length<25);for(const r of els){let p=r;for(let i=0;i<5&&p.parentElement;i++){p=p.parentElement;if(p.children.length>=3&&/Live|Wallpaper|Radio/.test(p.textContent)){p.appendChild(btn);return true}}}return false}
letakMenu();new MutationObserver(()=>letakMenu()).observe(document.body,{childList:true,subtree:true});document.addEventListener('click',()=>setTimeout(letakMenu,300),true);
box.querySelector('#tvTutup').onclick=()=>{box.style.display='none';frame.src=''};
let kecil=false;box.querySelector('#tvKecil').onclick=()=>{kecil=!kecil;list.style.display=kecil?'none':'grid';box.style.width=kecil?'220px':'min(92vw,420px)'};
box.querySelector('#tvBesar').onclick=()=>{if(box.requestFullscreen)box.requestFullscreen()};
// drag tekan lama pada head
let drag=null,timer=null;const head=box.querySelector('#tvHead');
head.addEventListener('pointerdown',e=>{timer=setTimeout(()=>{const r=box.getBoundingClientRect();box.style.transform='none';box.style.left=r.left+'px';box.style.top=r.top+'px';drag={x:e.clientX-r.left,y:e.clientY-r.top}},350)});
window.addEventListener('pointermove',e=>{if(drag){box.style.left=(e.clientX-drag.x)+'px';box.style.top=(e.clientY-drag.y)+'px'}});
window.addEventListener('pointerup',()=>{clearTimeout(timer);drag=null});
// resize tarik bucu kanan bawah
let rs=null;box.querySelector('#tvResize').addEventListener('pointerdown',e=>{e.stopPropagation();rs={x:e.clientX,w:box.offsetWidth}});
window.addEventListener('pointermove',e=>{if(rs)box.style.width=Math.max(200,rs.w+e.clientX-rs.x)+'px'});
window.addEventListener('pointerup',()=>rs=null);
})();
