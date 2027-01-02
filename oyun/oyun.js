// Harita oyunu. Metinler ve turlar sayfadaki ny-veri’den gelir (oyun.py). Harita kendi dosyamızdan çizilir (harita.json); başka siteye istek gitmez, çerez yazılmaz.
// Tahmin yalnızca oyuncunun tarayıcısında durur (localStorage). Yalnızca cevabı yayımlanmış fotoğraflar oynanır.
{
const $=i=>document.getElementById(i),TUR=JSON.parse($('ny-veri').textContent),F=TUR.foto,T=TUR.t;
const yaz_=(m,o)=>m.replace(/\{(\w+)\}/g,(_,k)=>o[k]),nokta=n=>T.yerel==='tr-TR'?n.replace('.',','):n;
const az=matchMedia('(prefers-reduced-motion:reduce)').matches,RENK='#F6C9A4';
const kayit={al(k){try{return JSON.parse(localStorage.getItem('nerede:'+k))}catch{return null}},yaz(k,v){try{v?localStorage.setItem('nerede:'+k,JSON.stringify(v)):localStorage.removeItem('nerede:'+k)}catch{}}};
const X=l=>(l+180)/360,Y=b=>.5-Math.log(Math.tan(Math.PI/4+b*Math.PI/360))/(2*Math.PI),BOY=x=>x*360-180,EN=y=>360/Math.PI*Math.atan(Math.exp((.5-y)*2*Math.PI))-90;
const c=$('ny-tuval'),g=c.getContext('2d');
let W=0,H=0,D=null,yol=null,v={x:.55,y:.38,s:900},f=F[0],tahmin=null,bitti=false,uc=0,cizim=0;

function km(a,b){const r=Math.PI/180,p=Math.sin((b[0]-a[0])*r/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin((b[1]-a[1])*r/2)**2;return 12742*Math.asin(Math.min(1,Math.sqrt(p)))}
function mesafe(k){
  if(k<.05)return T.az; // işaretlenen yer sokak ölçeğinde doğru
  if(k<1)return Math.round(k*100)*10+' m';
  if(k<10)return nokta(k.toFixed(1))+' km';
  return Math.round(k).toLocaleString(T.yerel)+' km';
}
const yorum=k=>T.yorum[k<2?0:k<30?1:k<200?2:k<1000?3:4];
// iki nokta arasındaki en kısa yol (büyük daire)
function yay(a,b){const r=Math.PI/180,q=p=>[Math.cos(p[0]*r)*Math.cos(p[1]*r),Math.cos(p[0]*r)*Math.sin(p[1]*r),Math.sin(p[0]*r)],A=q(a),B=q(b),t=Math.acos(Math.min(1,A[0]*B[0]+A[1]*B[1]+A[2]*B[2]));
  if(t<.002)return[a,b];
  return Array.from({length:61},(_,i)=>{const u=Math.sin((1-i/60)*t)/Math.sin(t),w=Math.sin(i/60*t)/Math.sin(t),z=[0,1,2].map(j=>u*A[j]+w*B[j]);return[Math.asin(z[2])/r,Math.atan2(z[1],z[0])/r]})}

function coz(L,adim){ // tam sayı farklarını yola çevirir; adim: uzaktan bakışta atlanacak en küçük mesafe
  const p=new Path2D();
  for(const a of L){let x=0,y=0,ox=0,oy=0,n=0,i=0;
    for(;i<a.length;i+=2){x+=a[i];y+=a[i+1];const u=X(x/2000),w=Y(y/2000);
      if(!i)p.moveTo(u,w);else if(Math.abs(u-ox)+Math.abs(w-oy)<adim)continue;else p.lineTo(u,w);
      ox=u;oy=w;n++}
  }
  return p;
}
async function yukle(){
  D=await(await fetch(TUR.harita)).json();
  yol={};for(const k of['kara','sinir','il','gol'])yol[k]=[coz(D[k],4e-4),coz(D[k],0)];
  D.ara=D.sehir.map(s=>[sade(s[0]),s[5]?sade(s[5]):'']);if(TUR.dil==='en'){for(const s of D.sehir)if(s[5])s[0]=s[5];for(const u of D.ulke)u[0]=u[4]||u[0]}
  iste();
}
const iste=()=>{if(!cizim)cizim=requestAnimationFrame(ciz)};
const ekr=(b,l)=>[(X(l)-v.x)*v.s+W/2,(Y(b)-v.y)*v.s+H/2];
const yer=(x,y)=>[EN((y-H/2)/v.s+v.y),BOY((x-W/2)/v.s+v.x)];
function sinirla(){const enaz=Math.max(W,H*.8);v.s=Math.min(Math.max(v.s,enaz),4.2e6);
  const m=W/2/v.s;v.x=m>=.5?.5:Math.min(Math.max(v.x,m),1-m);v.y=Math.min(Math.max(v.y,.08),.8)}
function ciz(){
  cizim=0;const o=devicePixelRatio||1;
  if(c.width!==Math.round(W*o)||c.height!==Math.round(H*o)){c.width=Math.round(W*o);c.height=Math.round(H*o)}
  g.setTransform(o,0,0,o,0,0);g.fillStyle='#0B1317';g.fillRect(0,0,W,H);if(!yol)return;
  const s=v.s,z=Math.log2(s/256),n=s>5000?1:0;
  g.save();g.translate(W/2-v.x*s,H/2-v.y*s);g.scale(s,s);
  g.fillStyle='#26302B';g.fill(yol.kara[n],'evenodd');g.fillStyle='#0B1317';g.fill(yol.gol[n],'evenodd');
  g.lineJoin='round';
  if(z>4.6){g.strokeStyle='#3B4842';g.lineWidth=1/s;g.stroke(yol.il[n])}
  g.strokeStyle='#5F6E66';g.lineWidth=1.1/s;g.stroke(yol.sinir[n]);
  g.strokeStyle='#4A5A55';g.lineWidth=.8/s;g.stroke(yol.kara[n]);
  g.restore();
  if(bitti&&tahmin){
    g.beginPath();yay(tahmin,f.cevap).forEach((p,i)=>{const q=ekr(...p);i?g.lineTo(...q):g.moveTo(...q)});
    g.strokeStyle='#F7F4EF';g.lineWidth=2;g.setLineDash([7,6]);g.stroke();g.setLineDash([])}
  // yazılar: önce ülkeler, sonra nüfusa göre şehirler; üst üste binen yazılmaz
  olcek();const kutu=engel(),bos=(a,b,e,d)=>{for(const k of kutu)if(a<k[2]&&e>k[0]&&b<k[3]&&d>k[1])return false;kutu.push([a,b,e,d]);return true};
  const noktalar=[tahmin,bitti&&f.cevap].filter(Boolean).map(p=>ekr(...p));for(const p of noktalar)kutu.push([p[0]-13,p[1]-13,p[0]+13,p[1]+13]);
  if(z<7.5){g.textAlign='center';g.textBaseline='middle';g.font='600 14px "Plex Sans",sans-serif';g.fillStyle='#8E9A93';
    for(const u of D.ulke){if(u[3]>z-.4)continue;const[x,y]=ekr(u[2],u[1]);if(x<-60||x>W+60||y<0||y>H)continue;const w=g.measureText(u[0]).width/2+5;if(bos(x-w,y-10,x+w,y+10))g.fillText(u[0],x,y)}}
  if(z>3.7){const az_=z<4.5?2500:z<5.3?900:z<6.2?300:z<7?120:z<8?45:z<9?15:0;let say=0;g.textAlign='left';g.textBaseline='middle';
    for(const q of D.sehir){
      if(q[3]<az_&&!(q[4]===2&&z>5.6))continue;
      const[x,y]=ekr(q[2],q[1]);if(x<-20||x>W+10||y<0||y>H)continue;
      const buyuk=q[3]>=500||q[4]===2;g.font=(buyuk?'600 14px':'400 13px')+' "Plex Sans",sans-serif';
      const w=g.measureText(q[0]).width;if(!bos(x-7,y-12,x+w+13,y+12))continue;
      g.fillStyle='#98A09A';g.beginPath();g.arc(x,y,2.4,0,7);g.fill();
      g.lineWidth=3;g.strokeStyle='#1A221E';g.strokeText(q[0],x+7,y);g.fillStyle=buyuk?'#DDE0DA':'#B7BDB7';g.fillText(q[0],x+7,y);
      if(++say>90)break}}
  if(tahmin)isaret(ekr(...tahmin),RENK,bitti?T.tahminin:'');
  if(bitti)isaret(ekr(...f.cevap),'#F7F4EF',T.gercek,1);
}
// haritanın üstündeki kutu ve düğmelerin altına yazı düşmesin
const engel=()=>{const t=c.getBoundingClientRect();return[ara,$('ny-yak'),$('ny-alt'),$('ny-olcek')].map(e=>{const r=e.getBoundingClientRect();return[r.left-t.left-3,r.top-t.top-3,r.right-t.left+3,r.bottom-t.top+3]})};
function isaret([x,y],r,ad,ust){
  g.beginPath();g.arc(x,y,9,0,7);g.fillStyle='#0F1512';g.fill();g.lineWidth=3;g.strokeStyle=r;g.stroke();g.beginPath();g.arc(x,y,3.5,0,7);g.fillStyle=r;g.fill();
  if(!ad)return;g.font='600 14px "Plex Sans",sans-serif';g.textAlign='left';g.textBaseline='middle';const w=g.measureText(ad).width+16;
  const a=Math.min(Math.max(x-w/2,6),W-w-6),b=ust?y-40:y+16;g.fillStyle=r;g.fillRect(a,b,w,25);g.fillStyle='#0F1512';g.fillText(ad,a+8,b+13);
}
function olcek(){const m=40075*Math.cos(EN(v.y)*Math.PI/180)/v.s*90,t=10**Math.floor(Math.log10(m)),n=[5,2,1].find(q=>q*t<=m)*t,e=$('ny-olcek');
  e.style.bottom=$('ny-alt').offsetHeight+10+'px';e.style.width=90*n/m+'px';e.textContent=n<1?Math.round(n*1000)+' m':n.toLocaleString(T.yerel)+' km'}

function uc_(h){ // görünümü yumuşak değiştirir
  cancelAnimationFrame(uc);const b={...v};if(az){Object.assign(v,h);sinirla();return iste()}
  const t0=performance.now(),d=1000;const ad=t=>{const k=Math.min(1,(t-t0)/d),e=k<.5?4*k**3:1-(-2*k+2)**3/2;
    v.s=Math.exp(Math.log(b.s)+(Math.log(h.s)-Math.log(b.s))*e);const q=Math.abs(1/h.s-1/b.s)<1e-9?e:(1/v.s-1/b.s)/(1/h.s-1/b.s);
    v.x=b.x+(h.x-b.x)*q;v.y=b.y+(h.y-b.y)*q;sinirla();iste();if(k<1)uc=requestAnimationFrame(ad)};uc=requestAnimationFrame(ad)}
function sigdir(P,enc=1.2e5,us=70,al=$('ny-alt').offsetHeight+60,ya=50){const x=P.map(p=>X(p[1])),y=P.map(p=>Y(p[0])),a=Math.min(...x),b=Math.max(...x),d=Math.min(...y),e=Math.max(...y);
  const s=Math.min((W-2*ya)/Math.max(b-a,1e-9),(H-us-al)/Math.max(e-d,1e-9),enc);return{x:(a+b)/2,y:(d+e)/2+(al-us)/2/s,s}}
const BAS=()=>sigdir([[31,-11],[57,46]],1e9,0,60,0);

// Sürükleme, iki parmak, tekerlek ve dokunma; harita ile büyük fotoğraf aynı kodu kullanır.
function hareket(el,{kay,yak,dokun}){
  const P=new Map();let yol_=0,cok=false,son=0,bek;
  const o=e=>{const r=el.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  el.addEventListener('pointerdown',e=>{if(e.button)return;cancelAnimationFrame(uc);try{el.setPointerCapture(e.pointerId)}catch{}if(!P.size){yol_=0;cok=false}P.set(e.pointerId,o(e));if(P.size>1)cok=true});
  el.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const a=P.get(e.pointerId),b=o(e);
    if(P.size===1){yol_+=Math.hypot(b[0]-a[0],b[1]-a[1]);if(yol_>6||cok)kay(b[0]-a[0],b[1]-a[1])}
    else{const d=[...P].find(([i])=>i!==e.pointerId)[1];kay((b[0]-a[0])/2,(b[1]-a[1])/2);yak((b[0]+d[0])/2,(b[1]+d[1])/2,Math.hypot(b[0]-d[0],b[1]-d[1])/Math.max(1,Math.hypot(a[0]-d[0],a[1]-d[1])))}
    P.set(e.pointerId,b)});
  const bit=e=>{if(!P.delete(e.pointerId)||P.size||e.type!=='pointerup'||yol_>6||cok)return;const q=o(e),t=e.timeStamp;
    if(t-son<300){clearTimeout(bek);son=0;return yak(...q,2.5,1)}son=t;
    if(dokun)bek=setTimeout(()=>dokun(...q),e.pointerType==='mouse'?0:260)};
  el.addEventListener('pointerup',bit);el.addEventListener('pointercancel',bit);
  el.addEventListener('wheel',e=>{e.preventDefault();yak(...o(e),Math.exp(-Math.max(-60,Math.min(60,e.deltaY*(e.deltaMode?18:1)))*.006))},{passive:false});
}
function yak(x,y,k,yumusak){const n=Math.min(Math.max(v.s*k,W),4.2e6),h={s:n,x:v.x+(x-W/2)*(1/v.s-1/n),y:v.y+(y-H/2)*(1/v.s-1/n)};
  if(yumusak)return uc_(h);cancelAnimationFrame(uc);Object.assign(v,h);sinirla();iste()}
hareket(c,{kay(a,b){v.x-=a/v.s;v.y-=b/v.s;sinirla();iste()},yak,dokun(x,y){if(!bitti)koy(yer(x,y))}});
c.addEventListener('keydown',e=>{const o={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,60],ArrowDown:[0,-60]}[e.key];
  if(o){v.x-=o[0]/v.s;v.y-=o[1]/v.s;sinirla();iste()}else if(e.key==='+'||e.key==='=')yak(W/2,H/2,1.6);else if(e.key==='-')yak(W/2,H/2,1/1.6);else if(e.key==='Enter'&&!bitti)koy([EN(v.y),BOY(v.x)]);else return;e.preventDefault()});
$('ny-art').onclick=()=>yak(W/2,H/2,2.5,1);$('ny-eks').onclick=()=>yak(W/2,H/2,.4,1);
function koy(p){tahmin=p;alt();iste()}

// arama: şehir adı, koordinat ya da Google Haritalar bağlantısı
const sade=t=>t.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');
function koordinat(t){let m=t.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/)||t.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/)||t.match(/^\s*\(?(-?\d{1,2}(?:\.\d+)?)°?\s*[,;\s]\s*(-?\d{1,3}(?:\.\d+)?)°?\)?\s*$/);
  if(!m){m=t.match(/^\s*(-?\d{1,2},\d+)\s*[;,\s]\s*(-?\d{1,3},\d+)\s*$/);if(m)m=m.map(q=>q.replace(',','.'))}
  let p=m&&[+m[1],+m[2]];
  if(!p){const d=[...t.matchAll(/(\d{1,3})°\s*(\d{1,2})['’′]\s*([\d.]+)["”″]?\s*([NSEWKGDB])/gi)];if(d.length===2)p=d.map(q=>(+q[1]+q[2]/60+q[3]/3600)*(/[SWGB]/i.test(q[4])?-1:1))}
  return p&&Math.abs(p[0])<=85&&Math.abs(p[1])<=180?p:null}
const ara=$('ny-kutu'),liste=$('ny-oneri');let bul=[];
function temiz(){liste.replaceChildren();$('ny-yok').hidden=true}
ara.addEventListener('input',()=>{temiz();const t=sade(ara.value.trim());bul=[];if(!D||t.length<2||koordinat(ara.value))return;
  for(const bas of[1,0])for(let i=0;i<D.ara.length&&bul.length<5;i++)if(bas?D.ara[i].some(a=>a.startsWith(t)):t.length>2&&D.ara[i].some(a=>!a.startsWith(t)&&a.includes(' '+t)))bul.push(D.sehir[i]);
  for(const q of bul){const l=document.createElement('li'),b=document.createElement('button');b.type='button';b.textContent=q[0];b.onclick=()=>sec(q);l.append(b);liste.append(l)}});
function sec(q){ara.value=q[0];temiz();if(!bitti)koy([q[2],q[1]]);uc_({x:X(q[1]),y:Y(q[2]),s:9e4})}
$('ny-ara').addEventListener('submit',e=>{e.preventDefault();const p=koordinat(ara.value);
  if(p){temiz();ara.blur();if(!bitti)koy(p);return uc_({x:X(p[1]),y:Y(p[0]),s:3e5})}
  if(bul[0]){ara.blur();return sec(bul[0])}if(ara.value.trim())$('ny-yok').hidden=false});

// tur
function alt(){
  const a=$('ny-alt'),yaz=(h,d,is)=>{a.className='ny-alt'+(bitti?' sonuc':'');const p=document.createElement('p');p.append(...[].concat(h));a.replaceChildren(p);if(d){const b=document.createElement('button');b.type='button';b.id='ny-onay';b.className='btn';b.innerHTML=TUR.dug.onay;b.append(d);b.onclick=is;a.append(b)}};
  if(bitti){const k=km(tahmin,f.cevap),b=document.createElement('b');b.textContent=mesafe(k);yaz([b,yorum(k)]);
    // “Tahmin et”e çift dokunan yeni düğmeye basmış olmasın
    const oteki=F.find(x=>x!==f&&!kayit.al(x.id)),t=performance.now(),d=el('div',{className:'ny-dug'}),dg=(s,m,is)=>{const b=el('button',{type:'button',className:'btn',innerHTML:TUR.dug[s],onclick:()=>performance.now()-t>500&&is()});b.append(m);d.append(b)};
    if(oteki)dg('ok',T.baska,()=>{ac(oteki);$('ny').scrollIntoView({behavior:az?'auto':'smooth'})});
    dg('yeniden',T.yeniden,()=>{kayit.yaz(f.id);ac(f)});return a.append(d)}
  if(tahmin)return yaz(T.emin,T.onay,onayla);
  yaz(T.dokun);
}
function onayla(){bitti=true;kayit.yaz(f.id,tahmin.map(q=>+q.toFixed(5)));
  if(window.goatcounter&&goatcounter.count)goatcounter.count({path:'oyun-'+f.id+(TUR.dil==='en'?'-en':''),title:TUR.ad+': '+f.id,event:true}); // yalnızca oynama sayısı; tahminin yeri gönderilmez
  alt();son();turlar();uc_(sigdir([tahmin,f.cevap]))}
function el(t,o={},...k){const e=document.createElement(t);Object.assign(e,o);e.append(...k);return e}
function son(){
  const s=$('ny-son');s.hidden=false;s.classList.toggle('bos',!bitti);if(!bitti)return s.replaceChildren(paylas());
  const k=km(tahmin,f.cevap),buldu=k<2;
  const o=el('ol',{className:'adim s-nerede'});for(const[b,m]of f.adim)o.append(el('li',{},el('h3',{textContent:b}),el('p',{textContent:m})));
  s.replaceChildren(el('div',{},el('h2',{textContent:f.yer}),el('p',{textContent:f.giris})),el('div',{className:'ny-yol'},o),el('div',{},el('p',{},el('a',{className:'v',href:f.video,textContent:yaz_(T.izle,{v:f.ad})})),paylas(k,buldu)));
}
// Paylaşım: düz bağlantılar, dış betik yok. Cevap ne metinde ne görselde geçer.
function paylas(k,buldu){
  const oynandi=k!==undefined,metin=yaz_(!oynandi?T.paysor:buldu?T.pay0:T.pay,{ad:TUR.ad,v:f.ad,m:oynandi&&mesafe(k)}),adres=TUR.adres+'#'+f.id,b=encodeURIComponent(metin),u=encodeURIComponent(adres),p=el('div',{className:'paylas'}),o=el('output'),x=f,svg=i=>'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="'+TUR.logo[i]+'"/></svg>',de=m=>{o.textContent=m;setTimeout(()=>o.textContent='',2500)};
  // Instagram: web sayfası hikâye ekranını doğrudan açamaz (yalnızca uygulamalar açabilir). Telefonda görselle paylaşım menüsü açılır; title boş ve metinsiz olmalı, yoksa Instagram “Hikâye” seçeneğini göstermeyebiliyor.
  const h=el('button',{type:'button',disabled:true,title:T.ig,innerHTML:svg('instagram')});h.setAttribute('aria-label',T.ig);p.append(h);
  for(const[i,n,h]of[['whatsapp','WhatsApp','https://wa.me/?text='+b+'%20'+u],['x','X','https://x.com/intent/tweet?text='+b+'%0A'+u],['facebook','Facebook','https://www.facebook.com/sharer/sharer.php?u='+u],['linkedin','LinkedIn','https://www.linkedin.com/sharing/share-offsite/?url='+u]]){
    const a=el('a',{href:h,target:'_blank',rel:'noopener',title:yaz_(T.ile,{n})});a.setAttribute('aria-label',a.title);a.innerHTML=svg(i);p.append(a)}
  const kop=el('button',{type:'button',title:T.bagla,onclick:()=>navigator.clipboard.writeText(metin+' '+adres).then(()=>de(T.kop)).catch(()=>{})});kop.setAttribute('aria-label',T.bagla);kop.innerHTML=TUR.bag;p.append(kop,o);
  hikaye(k,buldu).then(blob=>{const d=new File([blob],TUR.ad.toLowerCase()+'-'+x.id+'.png',{type:'image/png'}),cep=matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[d]});
    h.disabled=false;
    h.onclick=()=>{if(cep)return navigator.share({files:[d],title:''}).catch(()=>{});const a=el('a',{href:URL.createObjectURL(blob),download:d.name});a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);de(T.indi)}}).catch(()=>h.remove());
  return el('div',{className:'ny-pay'},el('h3',{textContent:oynandi?T.paylas:T.paybu}),p);
}
// Instagram hikâyesi için 1080×1920 görsel: fotoğraf ve kilometre
async function hikaye(k,buldu){
  const al=s=>new Promise((t,r)=>{const i=new Image();i.onload=()=>t(i);i.onerror=r;i.src=s}),x=f;
  const[foto,logo,geo]=await Promise.all([al(x.g),al('/g/logo.svg'),al('data:image/svg+xml,'+encodeURIComponent(TUR.geo.replace('width="24" height="24"','width="240" height="240"'))),document.fonts.load('600 90px "Plex Serif"'),document.fonts.load('600 40px "Plex Sans"')]);
  const t=document.createElement('canvas');t.width=1080;t.height=1920;const c=t.getContext('2d'),S='"Plex Serif",serif',N='"Plex Sans",sans-serif',yaz=(m,a,b,fo,r,en=960)=>{c.fillStyle=r;let q=+fo.match(/(\d+)px/)[1];c.font=fo;while(c.measureText(m).width>en)c.font=fo.replace(/\d+px/,--q+'px');c.fillText(m,a,b)};
  c.fillStyle='#0F1512';c.fillRect(0,0,1080,1920);c.textBaseline='alphabetic';
  c.drawImage(geo,60,252,92,92);yaz(TUR.ad,172,313,'600 46px '+N,RENK);
  c.drawImage(logo,760,274,260,260*logo.height/logo.width);
  yaz(T.soru[0],60,440,'600 92px '+S,'#F7F4EF');yaz(T.soru[1],60,540,'600 92px '+S,RENK);
  // fotoğraf: 1080×730 alana kırpılır
  const H=730,o=Math.max(1080/foto.width,H/foto.height),w=1080/o,h=H/o;c.drawImage(foto,(foto.width-w)/2,(foto.height-h)*.55,w,h,0,600,1080,H);
  const oynandi=k!==undefined;yaz(oynandi?yaz_(buldu?T.g0:T.g1,{m:mesafe(k)}):T.gs,60,1432,'600 84px '+S,'#F7F4EF');yaz(oynandi?T.g2:T.gs2,60,1496,'400 44px '+N,'#C9CCC6');yaz(TUR.site,60,1560,'600 40px '+N,RENK);
  return new Promise((t_,r)=>t.toBlob(b=>b?t_(b):r(),'image/png'));
}
function turlar(){$('ny-tur').replaceChildren(...F.map(x=>{const k=kayit.al(x.id),b=el('button',{type:'button',onclick:()=>ac(x)},el('img',{src:x.k,alt:'',width:56,height:56}),el('span',{},x.ad,el('small',{textContent:k?mesafe(km(k,x.cevap)):T.oynanmadi})));b.setAttribute('aria-pressed',x===f);return b}));
 const t=$('ny-tur'),s=t.children[F.indexOf(f)];if(s){const a=s.getBoundingClientRect(),b=t.getBoundingClientRect();if(a.left<b.left)t.scrollLeft-=b.left-a.left+90;else if(a.right>b.right)t.scrollLeft+=a.right-b.right+90}oklar()}
// kart satırının okları: yalnızca o yönde görünmeyen kart varsa
function oklar(){const t=$('ny-tur'),[o,s]=t.parentNode.querySelectorAll(':scope>button');o.hidden=t.scrollLeft<4;s.hidden=t.scrollLeft>t.scrollWidth-t.clientWidth-4}
{const t=$('ny-tur');t.addEventListener('scroll',oklar,{passive:true});addEventListener('resize',oklar);t.parentNode.querySelectorAll(':scope>button').forEach((b,i)=>b.onclick=()=>t.scrollBy({left:(i?1:-1)*t.clientWidth*.7,behavior:az?'auto':'smooth'}))}
function ac(x){f=x;const k=kayit.al(f.id);tahmin=k;bitti=!!k;ara.value='';temiz();
  const i=$('ny-img');i.src=f.g;i.width=f.en;i.height=f.boy;i.alt=T.foto;$('ny-kimin').textContent=f.foto?T.kim+f.foto:'';
  turlar();alt();son();uc_(bitti?sigdir([tahmin,f.cevap]):BAS())}

// büyük fotoğraf
const bd=$('ny-buyuk'),bi=bd.querySelector('img'),bk=bd.querySelector('div');let q={x:0,y:0,s:1},enaz=1;
const bciz=()=>{const w=innerWidth,h=innerHeight,a=f.en*q.s,b=f.boy*q.s;q.x=a<w?(w-a)/2:Math.min(0,Math.max(w-a,q.x));q.y=b<h?(h-b)/2:Math.min(0,Math.max(h-b,q.y));bi.style.transform=`translate(${q.x}px,${q.y}px) scale(${q.s})`};
const bsig=()=>{enaz=Math.min(innerWidth/f.en,innerHeight/f.boy);q={x:0,y:0,s:enaz};bciz()};
$('ny-foto').onclick=()=>{bi.src=$('ny-img').src;bi.width=f.en;bi.height=f.boy;bd.showModal();bsig()};
hareket(bk,{kay(a,b){q.x+=a;q.y+=b;bciz()},yak(x,y,k){const n=Math.min(Math.max(q.s*k,enaz),Math.max(3,enaz*4));q.x=x-(x-q.x)*n/q.s;q.y=y-(y-q.y)*n/q.s;q.s=n;bciz()}});
bd.querySelector('button').onclick=()=>bd.close();

let ilk=true;
new ResizeObserver(()=>{const w=c.clientWidth,h=c.clientHeight;if(!w||w===W&&h===H)return;W=w;H=h;if(ilk){ilk=false;Object.assign(v,BAS());sinirla();ac(F.find(x=>'#'+x.id===location.hash)||F[0]);Object.assign(v,bitti?sigdir([tahmin,f.cevap]):BAS());cancelAnimationFrame(uc)}sinirla();ciz()}).observe(c);
addEventListener('hashchange',()=>{const x=F.find(x=>'#'+x.id===location.hash);if(x&&x!==f)ac(x)});
addEventListener('resize',()=>bd.open&&bsig());document.fonts&&document.fonts.ready.then(iste);
yukle().catch(()=>{$('ny-alt').replaceChildren(el('p',{textContent:T.hata}))});
}
