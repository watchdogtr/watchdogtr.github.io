"""Pazartesi bülteni: haftanın çok izlenen videoları ve varsa yeni yazı, Türkçe ve İngilizce iki ayrı listeye.
GitHub Actions çalıştırır. Aynı gün ikinci kez çalışırsa giden bülteni yeniden göndermez.
Kayıtlar herkese açıktır: adres ve abone sayısı yazdırılmaz. Yerel önizleme: ONIZLE=<klasör> python3 gonder.py"""
import json,os,sys,html,datetime as dt,urllib.request,urllib.error,urllib.parse
K=os.path.dirname(os.path.abspath(__file__)); A=json.load(open(K+'/ayar.json')); I=json.load(open(K+'/icerik.json')); B=I['base']
e=html.escape; TRT=dt.timezone(dt.timedelta(hours=3)); BUGUN=dt.datetime.now(TRT).date(); DENEME=os.environ.get('DENEME')=='true'; ONIZLE=os.environ.get('ONIZLE')
AY={'tr':'Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık'.split(),'en':'January February March April May June July August September October November December'.split()}
S={'tr':dict(cok='Haftanın en çok izlenenleri',son='Son videolar',yazi='Yeni yazı',izle='Videoyu izle',oku='Yazıyı oku',neden='Bu e-postayı watchdogtr.github.io’da Watchdog.TR bültenine abone olduğun için aldın.',cik='Abonelikten çık',ana='/'),
   'en':dict(cok='Most watched this week',son='Latest videos',yazi='New article (in Turkish)',izle='Watch the video',oku='Read the article',neden='You received this email because you subscribed to the Watchdog.TR newsletter at watchdogtr.github.io.',cik='Unsubscribe',ana='/en/')}
def istek(url,baslik,veri=None):
    r=urllib.request.Request(url,None if veri is None else json.dumps(veri).encode(),{'Content-Type':'application/json','Accept':'application/json','User-Agent':'watchdogtr-bulten'}|baslik,method='GET' if veri is None else 'POST')
    with urllib.request.urlopen(r,timeout=60) as y: g=y.read()
    return json.loads(g) if g else {}
def brevo(yol,veri=None): return istek('https://api.brevo.com/v3'+yol,{'api-key':os.environ['BREVO_KEY']},veri)
def izlenme():
    """Son yedi günün oynatma sayıları (iki dil toplam). Okunamazsa boş döner, bülten son videolarla gider."""
    if os.environ.get('IZLENME'): return json.loads(os.environ['IZLENME'])
    if not os.environ.get('GOATCOUNTER_KEY'): print('UYARI: GOATCOUNTER_KEY yok'); return {}
    adlar={'video-'+v['id']+s:v['id'] for v in I['video'] for s in('','-en')}
    son=dt.datetime.now(dt.timezone.utc).replace(minute=0,second=0,microsecond=0); say={}; gorulen=[]
    try:
        while True:
            q=[('start',(son-dt.timedelta(days=7)).strftime('%Y-%m-%dT%H:%M:%SZ')),('end',son.strftime('%Y-%m-%dT%H:%M:%SZ')),('limit','100')]+[('exclude_paths',str(i)) for i in gorulen]
            y=istek(f"https://{A['goatcounter']}.goatcounter.com/api/v0/stats/hits?"+urllib.parse.urlencode(q),{'Authorization':'Bearer '+os.environ['GOATCOUNTER_KEY']})
            for h in y['hits']:
                gorulen.append(h['path_id'])
                if h['path'] in adlar: k=adlar[h['path']]; say[k]=say.get(k,0)+h['count']
            if not y.get('more') or not y['hits']: return say
    except (urllib.error.URLError,KeyError,ValueError) as x: print('UYARI: izlenme okunamadı',type(x).__name__,getattr(x,'code','')); return {}
def gecmis(d):
    """Bu dilde giden bültenler, yeniden eskiye: [(tarih, içerik kimlikleri)]. Bilgi kampanya adında durur."""
    L=[]
    for s in('sent','queued','inProcess','inReview'):
        for c in brevo(f'/emailCampaigns?status={s}&limit=50&sort=desc&excludeHtmlContent=true').get('campaigns') or []:
            p=c['name'].split(' | ')
            if len(p)==3 and p[0]=='Bülten '+d.upper(): L.append((p[1],p[2].split(',')))
    return sorted(L,reverse=True)
def sec(d,say,G):
    son_iki={k for _,ks in G[:2] for k in ks}; hepsi={k for _,ks in G for k in ks}
    V=[v for v in I['video'] if d in v and v['id'] not in son_iki]
    cok=sorted((v for v in V if say.get(v['id'])),key=lambda v:-say[v['id']])[:A['adet']]
    sinir=(BUGUN-dt.timedelta(days=10)).isoformat()
    if len(cok)<2: cok=[]   # tek video için “en çok izlenenler” denmez, son videolar gider
    return (cok or V[:A['adet']]),bool(cok),[y for y in I['yazi'] if y['tarih']>=sinir and y['id'] not in hepsi][:1]
def tablo(ic,stil=''): return f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="{stil}">{ic}</table>'
SF="font-family:Georgia,'Times New Roman',serif;"; SN='font-family:Arial,Helvetica,sans-serif;'
def govde(d,V,cok,Y):
    s=S[d]; t=f'{BUGUN.day} {AY[d][BUGUN.month-1]} {BUGUN.year}'
    bas=lambda x:f'<tr><td style="padding:34px 28px 0;{SN}font-size:15px;font-weight:bold;color:#7A3140">{x}</td></tr>'
    dug=lambda u,x:f'<a href="{u}" style="{SN}font-size:15px;font-weight:bold;color:#0F1512;text-decoration:underline">{x}</a>'
    ic=''
    for y in Y:
        u=B+y['yol']; z=y[d]
        ic+=bas(s['yazi'])+f'''<tr><td style="padding:14px 28px 0"><a href="{u}"><img src="{B+y['kapak']}" width="544" alt="" style="display:block;width:100%;height:auto;border:0"></a>
<h2 style="margin:18px 0 8px;{SF}font-size:24px;line-height:1.25"><a href="{u}" style="color:#0F1512;text-decoration:none">{e(z['soru'])}</a></h2>{f'<p style="margin:0 0 10px;{SN}font-size:16px;line-height:1.5;color:#3A423D">{e(z["ozet"])}</p>' if z['ozet'] else ''}{dug(u,s['oku'])}</td></tr>'''
    ic+=bas(s['cok'] if cok else s['son'])
    for v in V:
        z=v[d]; u=B+z['yol']
        ic+=f'''<tr><td style="padding:16px 28px 10px">{tablo(f"""<tr><td width="150" valign="top" style="width:150px"><a href="{u}"><img src="{B+z['kapak']}" width="150" height="200" alt="" style="display:block;width:150px;height:200px;border:0"></a></td>
<td valign="top" style="padding-left:20px"><p style="margin:0 0 6px;{SN}font-size:14px;color:#5C655F">{e(z['ad'])}</p><h2 style="margin:0 0 8px;{SF}font-size:21px;line-height:1.25"><a href="{u}" style="color:#0F1512;text-decoration:none">{e(z['soru'])}</a></h2><p style="margin:0 0 10px;{SN}font-size:15px;line-height:1.5;color:#3A423D">{e(z['ozet'])}</p>{dug(u,s['izle'])}</td></tr>""")}</td></tr>'''
    return f'''<!DOCTYPE html><html lang="{d}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Watchdog.TR</title></head><body style="margin:0;padding:0;background:#E9E5DD">
{tablo(f"""<tr><td align="center" style="padding:20px 10px"><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#F7F4EF">
<tr><td style="background:#0F1512;padding:24px 28px">{tablo(f'<tr><td><a href="{B+s["ana"]}"><img src="{B}/bulten/logo.png" width="170" alt="Watchdog.TR" style="display:block;border:0;color:#F7F4EF"></a></td><td align="right" style="{SN}font-size:14px;color:#C9CCC6">{t}</td></tr>')}</td></tr>
{ic}<tr><td style="padding:34px 28px 28px;{SN}font-size:13px;line-height:1.6;color:#5C655F">{s['neden']}<br><a href="{{{{ unsubscribe }}}}" style="color:#5C655F">{s['cik']}</a></td></tr></table></td></tr>""")}</body></html>'''
def konu(d,V,Y): return (Y[0][d]['soru'] if Y else V[0][d]['soru'])
def gonder(d,say):
    G=[] if ONIZLE else gecmis(d)
    if not DENEME and any(t==BUGUN.isoformat() for t,_ in G): return print(d,'bugün zaten gitti')
    V,cok,Y=sec(d,say,G); h=govde(d,V,cok,Y); ad=' | '.join(['Bülten '+d.upper(),BUGUN.isoformat(),','.join(x['id'] for x in V+Y)])
    print(d,ad,'(çok izlenen)' if cok else '(son videolar)')
    if ONIZLE: return open(f'{ONIZLE}/bulten-{d}.html','w').write(h)
    n=brevo(f"/contacts/lists/{A['liste'][d]}").get('uniqueSubscribers',0)
    if not DENEME and not n: return print(d,'listede abone yok, gönderilmedi')
    c=brevo('/emailCampaigns',{'name':('Deneme ' if DENEME else '')+ad,'subject':konu(d,V,Y),'sender':{'id':A['gonderen_id']},'type':'classic','htmlContent':h,'recipients':{'listIds':[A['liste'][d]]}})['id']
    if DENEME: brevo(f'/emailCampaigns/{c}/sendTest',{'emailTo':[]})
    else: brevo(f'/emailCampaigns/{c}/sendNow',{})
    print(d,'gönderildi'); return n
if __name__=='__main__':
    if not ONIZLE and not (os.environ.get('BREVO_KEY') and A['gonderen_id'] and all(A['liste'].values())): sys.exit(print('Brevo ayarları henüz yok; bülten gönderilmedi.'))
    say=izlenme(); hata=False; top=0
    for d in('tr','en'):   # bir dildeki hata ötekini durdurmaz
        try: top+=gonder(d,say) or 0
        except urllib.error.HTTPError as x: hata=True; print(d,'HATA',x.code,json.loads(x.read() or '{}').get('code'))
        except Exception as x: hata=True; print(d,'HATA',type(x).__name__)
    if not ONIZLE and top>250: hata=True; print('UYARI: ücretsiz plandaki günlük 300 e-posta sınırına yaklaşıldı ya da sınır aşıldı')
    sys.exit(hata)   # hata olursa GitHub depo sahibine e-posta atar
