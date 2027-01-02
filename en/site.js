{const VID={"geri-donen-ok": ["The Arrow That Points Back", "nerede", "Where Is It?", "Which street is in this photo?", "jNlP-fBhlYc", "/en/video/the-arrow-that-points-back/"], "sanane": ["None of Your Business", "kendini", "Protect Yourself", "What’s your password?", "H3RXSj6QE_g", "/en/video/none-of-your-business/"], "guvertedeki-kosu": ["The Run on Deck", "vaka", "Case File", "A run gave away an aircraft carrier’s position", "WyVI4y2Dh6k", "/en/video/the-run-on-deck/"], "alti-gunde-kanit": ["Proof in Six Days", "gundem", "News Alert", "How did it come to Cuba’s turn?", "8NPkEgw5DTw", "/en/video/proof-in-six-days/"], "gozlukteki-isik": ["The Light on the Glasses", "kendini", "Protect Yourself", "Are those glasses filming you?", "KpL2ru7kN4Q", "/en/video/the-light-on-the-glasses/"], "ufuktaki-ada": ["The Island on the Horizon", "nerede", "Where Is It?", "Where was the photo taken?", "IQ87Zq1ej7Y", "/en/video/the-island-on-the-horizon/"], "tuvaletteki-airtag": ["The AirTag in the Toilet", "vaka", "Case File", "Can an AirTag track an aircraft carrier?", "rudkbhesBAk", "/en/video/the-airtag-in-the-toilet/"], "golgenin-saati": ["The Shadow’s Hour", "taktik", "Tactics Notebook", "What time was the photo taken?", "4CJAvCCl5Pw", "/en/video/the-shadows-hour/"], "bes-bucuk-saniye": ["Five and a Half Seconds", "vaka", "Case File", "What is the second gunman claim based on?", "BdF3sNhjHDI", "/en/video/five-and-a-half-seconds/"], "yaniltan-tabela": ["The Misleading Sign", "nerede", "Where Is It?", "Was this photo taken in Syria?", "E3ChiZiNA0g", "/en/video/the-misleading-sign/"], "arsivdeki-kopya": ["The Copy in the Archive", "taktik", "Tactics Notebook", "Is your profile really gone?", "NaclJDFpTS0", "/en/video/the-copy-in-the-archive/"], "bedava-vpn": ["Free VPN", "kendini", "Protect Yourself", "Are free VPNs safe?", "-q3kKoaF2-w", "/en/video/free-vpn/"], "dar-vadi": ["The Narrow Valley", "nerede", "Where Is It?", "Where was this photo taken?", null, "/en/video/the-narrow-valley/"], "sahte-ajans": ["The Fake Agency", "kendini", "Protect Yourself", "Can you trust that news account?", null, "/en/video/the-fake-agency/"], "haritadaki-izlerin": ["Your Traces on the Map", "nerede", "Where Is It?", "Do your Google Maps reviews reveal your home?", "VPqMngNCtHc", "/en/video/your-traces-on-the-map/"], "olmayan-surum": ["The Version That Doesn’t Exist", "gundem", "News Alert", "Can you download GTA 6 for PC?", "COEoeN_b-Xw", "/en/video/the-version-that-doesnt-exist/"], "odunc-ses": ["The Borrowed Voice", "gundem", "News Alert", "Who makes money from this ad?", "MTcXBcmllAU", "/en/video/the-borrowed-voice/"], "reklamdaki-casus": ["The Spy in the Ad", "kendini", "Protect Yourself", "Can an ad infect your phone without a click?", "US6K4WoLcb8", "/en/video/the-spy-in-the-ad/"], "19-gun": ["19 Days", "gundem", "News Alert", "From jail to house arrest in 19 days", "Td1rNTgEhtw", "/en/video/19-days/"], "iklim-otoparki": ["The Climate Car Park", "vaka", "Case File", "Did farmland become a car park for the climate summit?", "JMRyJbLRS70", "/en/video/the-climate-car-park/"], "taklit-magaza": ["The Copycat Shop", "kendini", "Protect Yourself", "Is this shop real?", "yAVqIQk3Wgs", "/en/video/the-copycat-shop/"], "enkazdaki-kopek": ["The Dog in the Rubble", "vaka", "Case File", "Was this photo taken after the 6 February earthquake?", "Hc_da6zmZck", "/en/video/the-dog-in-the-rubble/"], "bagis-tuzagi": ["The Donation Trap", "kendini", "Protect Yourself", "Is your donation going to the right place?", "H0s8g2HYiyE", "/en/video/the-donation-trap/"], "tanitim-en": ["Introduction", "", "", "Watchdog.TR introduction video", "28nLl604H30"]},SITE=true;const DIL="en",INCELE="See the method";
const kutu=document.getElementById('oynatici'),yer=document.getElementById('oy-yer');
function oynatici(k){
  const o=document.createElement('video'),kok=SITE?'/':'';
  o.src=kok+'v/'+k.replace('tanitim-en','tanitim')+'.mp4';o.poster=kok+'g/kapak-'+k+(DIL&&k!='tanitim-en'?'-en':'')+'.webp';o.controls=true;o.playsInline=true;o.autoplay=true;
  o.title=VID[k][3];
  if(window.goatcounter&&goatcounter.count)goatcounter.count({path:'video-'+k+(DIL&&'-'+DIL),title:VID[k][3],event:true});
  return o;
}
function oynat(k){
  const [ad,s,sutun]=VID[k],o=oynatici(k);
  yer.replaceChildren(o);
  const e=document.getElementById('oy-sutun');e.textContent=sutun;e.className='sekme s-'+s;
  document.getElementById('oy-ad').textContent=ad;
  const l=document.getElementById('oy-link');l.replaceChildren();
  const bag=(metin,h,yeni)=>{const x=document.createElement('a');x.textContent=metin;x.href=h;if(yeni){x.target='_blank';x.rel='noopener'}l.append(x)};
  bag(INCELE,SITE?(VID[k][5]||'/video/'+k+'/'):'#'+k);
  kutu.showModal();
  if(o.play)o.play().catch(()=>{});
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-ac]');if(b){const o=oynatici(b.dataset.ac);b.replaceWith(o);if(o.play)o.play().catch(()=>{});return}
  const a=e.target.closest('a[data-v]');
  if(a&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){e.preventDefault();oynat(a.dataset.v)}
  else if(e.target===kutu||e.target.id==='oy-kapat')kutu.close();
  else if(kutu.open&&e.target.closest('#oy-link a:not([target])'))kutu.close();
});
kutu.addEventListener('close',()=>yer.replaceChildren());

for(const s of document.querySelectorAll('.serit')){
  const u=s.querySelector('ul'),[geri,ileri]=s.querySelectorAll('button'),say=s.querySelector('.yon span');
  const n=()=>Math.round(u.scrollLeft/u.clientWidth);
  u.addEventListener('scroll',()=>{const i=n();say.textContent=i+1+' / 8';geri.disabled=i<1;ileri.disabled=i>6},{passive:true});
  s.addEventListener('click',e=>{const y=e.target.dataset.yon;if(y)u.scrollTo({left:(n()+ +y)*u.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
}

// Telefonda sayfa kayınca üst bölüm tek satıra iner (yüksekliği değişmez, logo satırı yukarı kayar; stil.css .dar).
const tepe=document.querySelector('.tepe'),daralt=()=>tepe.classList.toggle('dar',scrollY>34);
addEventListener('scroll',daralt,{passive:true});daralt();

// Sayfanın başına dönen düğme: bir ekrana yakın kayınca belirir.
const basa=document.getElementById('basa'),goster=()=>basa.classList.toggle('acik',scrollY>innerHeight*.8);
addEventListener('scroll',goster,{passive:true});goster();
basa.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}));

if(SITE){
  // Asıl sitede her sayfa ayrı adreste; yalnızca video listesinin süzgeci # ile çalışır.
  const liste=document.getElementById('liste');
  const suz=()=>{const h=location.hash.slice(1),s=document.querySelector('[data-f="'+CSS.escape(h)+'"]')?h:'';
    for(const li of liste.children)li.hidden=!!s&&li.dataset.s!==s;
    for(const a of document.querySelectorAll('[data-f]'))a.toggleAttribute('aria-current',a.dataset.f===s)};
  if(liste){addEventListener('hashchange',suz);suz()}
}else{
const sayfalar=[...document.querySelectorAll('.sayfa')];
function git(ilk){
  const h=location.hash.slice(1)||'ana';
  const sutun=h.startsWith('videolar-')?h.slice(9):'';
  const hedef=document.getElementById('sayfa-'+(sutun?'videolar':h))||document.getElementById(h)||sayfalar[0];
  const s=hedef.closest('.sayfa')||sayfalar[0];
  for(const x of sayfalar)x.hidden=x!==s;
  if(kutu.open)kutu.close();
  for(const v of document.querySelectorAll('video'))v.pause();
  for(const li of document.querySelectorAll('#liste li'))li.hidden=!!sutun&&li.dataset.s!==sutun;
  for(const a of document.querySelectorAll('[data-f]'))a.toggleAttribute('aria-current',a.dataset.f===sutun);
  const ad=s.id.slice(6);
  const kok=VID[ad]||s.querySelector('.kayan')?'videolar':ad.startsWith('yazi-')?'yazilar':ad;
  for(const a of document.querySelectorAll('.tepe nav a'))a.toggleAttribute('aria-current',a.hash==='#'+kok);
  if(hedef!==s)hedef.scrollIntoView();else if(!ilk)scrollTo(0,0);
}
addEventListener('hashchange',()=>git());git(true);
}

// Paylaş: telefonda işletim sisteminin paylaşım penceresi, bilgisayarda bağlantıyı kopyalama.
for(const b of document.querySelectorAll('[data-paylas]')){
  const cep=navigator.share&&matchMedia('(pointer:coarse)').matches;if(cep)b.classList.add('cep');
  b.addEventListener('click',()=>{const u=b.dataset.paylas,o=b.parentNode.querySelector('output');
    if(cep)return navigator.share({title:b.dataset.baslik,url:u}).catch(()=>{});
    navigator.clipboard.writeText(u).then(()=>{o.textContent=b.dataset.tamam;setTimeout(()=>o.textContent='',2000)}).catch(()=>{})})}

// E-posta bülteni: form sayfadan ayrılmadan gönderilir; yanıt okunamazsa Brevo’nun kendi sayfası açılır.
const bulsakla=v=>{try{localStorage.setItem('bulten',v)}catch{}},buloku=()=>{try{return localStorage.getItem('bulten')}catch{}};
for(const f of document.querySelectorAll('.bul'))f.addEventListener('submit',async e=>{
  e.preventDefault();const son=f.querySelector('.son'),d=f.querySelector('button');
  d.disabled=true;son.textContent=son.dataset.bekle;
  try{
    const y=await (await fetch(f.action+'?isAjax=1',{method:'POST',body:new FormData(f)})).json();
    if(y.success){f.classList.add('oldu');son.textContent=son.dataset.tamam;bulsakla('abone')}else son.textContent=son.dataset.hata;
  }catch{son.textContent='';f.submit()}
  d.disabled=false;
});
const bulpen=document.getElementById('bulpen');
if(bulpen){
  const kapa=()=>{bulpen.hidden=true;if(buloku()!=='abone')bulsakla(String(Date.now()))};
  const b=buloku();
  if(b!=='abone'&&!document.querySelector('.postasayfa')&&!(Date.now()-b<7*864e5))setTimeout(()=>{if(!document.querySelector('dialog[open]')&&!document.querySelector('.oynat video'))bulpen.hidden=false},1200);
  bulpen.querySelector('.bulkap').addEventListener('click',kapa);
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!bulpen.hidden&&!kutu.open)kapa()});
}

// Site içi arama. Dizin ilk açılışta iner; aranan sözcük tarayıcıdan çıkmaz.
{const ac=document.getElementById('ara-ac'),p=document.getElementById('ara');if(ac&&p){
  const kutu=document.getElementById('ara-kutu'),say=document.getElementById('ara-say'),liste=document.getElementById('ara-liste'),T=JSON.parse(p.dataset.t);let D,yuk;
  // Harf sayısı değişmeden sadeleşir; böylece bulunan yer asıl metinde de aynı sıradadır. “gozluk” yazan da “gözlük”ü bulur.
  const H={'ı':'i','İ':'i','I':'i','ş':'s','Ş':'s','ğ':'g','Ğ':'g','ü':'u','Ü':'u','ö':'o','Ö':'o','ç':'c','Ç':'c','â':'a','Â':'a','î':'i','Î':'i','û':'u','Û':'u','’':"'",'‘':"'"},sade=s=>s.replace(/[^\0-\x7f]|I/g,h=>H[h]||h).replace(/[A-Z]/g,h=>h.toLowerCase());
  const indir=()=>yuk||=fetch(p.dataset.veri).then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{D=j.map(x=>({x,a:sade(x[2]),q:sade(x[3]),m:sade(x[5])}));ara()}).catch(()=>{yuk=0;say.textContent=T.hata});
  const bas=(t,s)=>{let i=-1;while((i=t.indexOf(s,i+1))>=0)if(!i||!/[a-z0-9]/.test(t[i-1]))return i;return-1};
  const isaretle=(t,S)=>{const s=sade(t),y=[];for(const k of S){let i=-1;while((i=s.indexOf(k,i+1))>=0)if(!i||!/[a-z0-9]/.test(s[i-1]))y.push([i,i+k.length])}
    y.sort((a,b)=>a[0]-b[0]);const f=document.createDocumentFragment();let n=0;for(const[a,b]of y){if(a<n)continue;const m=document.createElement('mark');m.textContent=t.slice(a,b);f.append(t.slice(n,a),m);n=b}f.append(t.slice(n));return f};
  const parca=(r,S)=>{const t=r.x[5],i=Math.min(...S.map(s=>bas(r.m,s)).filter(i=>i>=0),1e9);if(i===1e9||i<90)return t.length>150?t.slice(0,t.lastIndexOf(' ',150))+' …':t;
    const a=t.indexOf(' ',i-60)+1,b=t.lastIndexOf(' ',a+150);return'… '+t.slice(a,a+150>=t.length?t.length:b)+(a+150>=t.length?'':' …')};
  function ara(){if(!D)return;const s=kutu.value.trim(),S=sade(s).split(/\s+/).filter(Boolean);liste.replaceChildren();if(sade(s).length<2)return say.textContent='';
    const R=D.map((r,n)=>{let p=0;for(const k of S){const a=bas(r.a,k),q=bas(r.q,k),m=bas(r.m,k);if(a<0&&q<0&&m<0)return;p+=a>=0?6:q>=0?4:1}return{...r,p,n}}).filter(Boolean).sort((a,b)=>b.p-a.p||a.n-b.n);
    say.textContent=R.length?R.length===1?T.bir:T.cok.replace('{n}',R.length):T.yok.replace('{s}',s);
    for(const r of R){const[tur,snf,ad,soru,u]=r.x,li=document.createElement('li'),a=document.createElement('a'),e=(t,c,...k)=>{const o=document.createElement(t);if(c)o.className=c;o.append(...k);a.append(o)};a.href=u;
      e('span','tur'+(snf?' sekme '+snf:''),tur);e('b','',isaretle(ad,S));if(soru)e('span','soru',isaretle(soru,S));e('span','par',isaretle(parca(r,S),S));li.append(a);liste.append(li)}}
  const kapa=o=>{if(p.hidden)return;p.hidden=true;ac.setAttribute('aria-expanded','false');if(o)ac.focus()};
  ac.onclick=()=>{if(!p.hidden)return kapa(1);p.hidden=false;ac.setAttribute('aria-expanded','true');kutu.focus();kutu.select();indir()};
  document.getElementById('ara-kapat').onclick=()=>kapa(1);
  kutu.oninput=ara;p.querySelector('form').onsubmit=e=>{e.preventDefault();const a=liste.querySelector('a');if(a)a.click()};
  p.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();return kapa(1)}if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;
    const A=[kutu,...liste.querySelectorAll('a')],i=A.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:-1);if(A[i]){e.preventDefault();A[i].focus()}};
  document.addEventListener('click',e=>{if(!e.target.closest('.tepe')||e.target.closest('#ara-liste a'))kapa()});
}}
}