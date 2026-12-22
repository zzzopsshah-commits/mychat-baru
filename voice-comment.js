/* MyChat - Komen Suara macam TikTok
   Upload file ni ke GitHub repo mychat-baru
   Dalam index.html sebelum </body> tambah:
   <script src="voice-comment.js"></script>
*/
(function(){
const css=document.createElement('style');
css.textContent=`
.voiceBox{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.78);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-radius:22px;padding:10px 14px;max-width:320px;margin:6px 0}
.voiceBtn{width:38px;height:38px;border-radius:50%;border:0;background:#fff;font-size:14px;flex-shrink:0;cursor:pointer}
.wave{display:flex;align-items:center;gap:3px;flex:1;height:28px}
.wave i{width:3px;border-radius:3px;background:#bbb;display:block}
.wave i.on{background:#111}
.voiceTime{font-weight:600;color:#111}
.voiceText{background:rgba(255,255,255,.65);backdrop-filter:blur(12px);border-radius:18px;padding:10px 14px;margin-top:6px;max-width:320px;line-height:1.4;color:#222}
#btnVoiceRec{border:0;border-radius:50%;width:40px;height:40px;background:rgba(255,255,255,.85);font-size:20px;cursor:pointer;flex-shrink:0}
#btnVoiceRec.rec{background:#ff2d55;color:#fff;animation:vpulse 1s infinite}
@keyframes vpulse{50%{transform:scale(1.12)}}
`;
document.head.appendChild(css);

let rec,chunks=[],startAt=0,transcript="",recog=null;
const fmt=s=>{s=Math.max(0,Math.round(s||0));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
let _sbCache=null;
async function getSB(){
  if(_sbCache)return _sbCache;
  const cands=[window.sb,window.supabaseClient,window._supabase,window.client,window.db,window.mySupabase];
  for(const c of cands){if(c&&c.storage&&c.from){_sbCache=c;return c;}}
  for(const k in window){try{const c=window[k];if(c&&typeof c==='object'&&c.storage&&c.from&&c.auth){_sbCache=c;return c;}}catch(e){}}
  // const dalam app.js tak masuk window, jadi baca app.js dan buat client sendiri guna config sama
  try{
    const txt=await (await fetch('app.js',{cache:'no-store'})).text();
    const url=(txt.match(/https:\/\/[a-z0-9]+\.supabase\.co/)||[])[0];
    const key=(txt.match(/eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/)||[])[0];
    if(url&&key&&window.supabase&&window.supabase.createClient){
      _sbCache=window.supabase.createClient(url,key);return _sbCache;
    }
    if(!window.supabase)alert('Library Supabase tak load');
    else alert('Config Supabase dalam app.js tak jumpa');
  }catch(e){alert('Tak dapat baca app.js: '+e.message)}
  return null;
}

window.renderVoice=function(url,duration,text){
  duration=duration||3;
  const bars=[8,14,20,24,18,12,22,16,10,18,14,20,12,16,10].map(h=>`<i style="height:${h}px"></i>`).join("");
  const id="v"+Date.now()+Math.random().toString(36).slice(2,7);
  return `<div><div class="voiceBox">
    <button class="voiceBtn" onclick="toggleVoice('${id}',this)">&#9654;</button>
    <div class="wave" id="w-${id}">${bars}</div>
    <div class="voiceTime" id="t-${id}">${fmt(duration)}</div>
    <audio id="${id}" src="${url}" preload="metadata"></audio></div>
    ${text?`<div class="voiceText">${text}</div>`:""}</div>`;
};

window.toggleVoice=function(id,btn){
  const a=document.getElementById(id),wave=document.getElementById("w-"+id),time=document.getElementById("t-"+id);
  document.querySelectorAll("audio").forEach(x=>{if(x!==a)x.pause()});
  if(a.paused){
    a.play();btn.innerHTML="&#10074;&#10074;";
    a.ontimeupdate=()=>{
      const p=a.duration?a.currentTime/a.duration:0;
      [...wave.children].forEach((b,i)=>b.classList.toggle("on",i/wave.children.length<=p));
      time.textContent=fmt(a.currentTime);
    };
    a.onended=()=>{btn.innerHTML="&#9654;";time.textContent=fmt(a.duration)};
  }else{a.pause();btn.innerHTML="&#9654;";}
};

window.startVoiceComment=async function(btn,onDone){
  if(rec&&rec.state==="recording"){rec.stop();return;}
  let stream;
  try{stream=await navigator.mediaDevices.getUserMedia({audio:true});}
  catch(e){alert("Benarkan mic dulu");return;}
  chunks=[];transcript="";startAt=Date.now();
  rec=new MediaRecorder(stream);
  btn.classList.add("rec");btn.textContent="\u25A0";
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(SR){recog=new SR();recog.lang="ms-MY";recog.continuous=true;recog.interimResults=true;
    recog.onresult=e=>{transcript=[...e.results].map(r=>r[0].transcript).join(" ")};
    try{recog.start()}catch(e){}}
  rec.ondataavailable=e=>chunks.push(e.data);
  rec.onstop=()=>{
    btn.classList.remove("rec");btn.textContent="\uD83C\uDFA4";
    stream.getTracks().forEach(t=>t.stop());
    try{recog&&recog.stop()}catch(e){}
    onDone(new Blob(chunks,{type:"audio/webm"}),(Date.now()-startAt)/1000,transcript.trim());
  };
  rec.start();
  setTimeout(()=>{if(rec.state==="recording")rec.stop()},60000);
};

window.hantarKomenSuara=function(btn){
  startVoiceComment(btn,async(blob,duration,text)=>{
    const sb=await getSB();
    if(!sb)return;
    const name="voice/"+Date.now()+".webm";
    const up=await sb.storage.from("posts").upload(name,blob,{contentType:"audio/webm"});
    if(up.error){alert("Gagal upload suara: "+up.error.message);return;}
    const pub=sb.storage.from("posts").getPublicUrl(name);
    const url=pub.data.publicUrl;
    const ins=await sb.from("comments").insert({voice_url:url,voice_duration:Math.round(duration),content:text});
    if(ins.error){alert("Suara upload ok, tapi simpan komen gagal: "+ins.error.message);return;}
    alert("Komen suara dah hantar");
    if(typeof window.loadComments==="function")window.loadComments();
    if(typeof window.loadKomen==="function")window.loadKomen();
  });
};

/* Auto letak butang mic sebelah kotak komen */
function pasangButang(){
  if(document.getElementById("btnVoiceRec"))return;
  const input=document.querySelector('input[placeholder*="balasan" i],textarea[placeholder*="balasan" i],input[placeholder*="komen" i],input[placeholder*="comment" i],textarea[placeholder*="komen" i],#commentInput,#komenInput,#inputKomen');
  if(!input)return;
  const b=document.createElement("button");
  b.id="btnVoiceRec";b.type="button";b.textContent="\uD83C\uDFA4";
  b.onclick=()=>hantarKomenSuara(b);
  const balas=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()==='Balas');
  if(balas&&balas.parentNode){balas.parentNode.insertBefore(b,balas);}
  else{input.parentNode.insertBefore(b,input.nextSibling);}
}
setInterval(pasangButang,1000);
pasangButang();
})();
