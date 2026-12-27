"""5-mark animations as MP4 videos, 1280 x 720.
   python3 books-src/five_film.py OUT u01-q1-en u05-q3-ta ...     (or: OUT all   OUT u05   OUT missing)
Each video is the player in full screen, drawn picture by picture, with the voice of the app when the question has one.
Needs: Google Chrome, playwright, ffmpeg."""
import base64,json,os,re,subprocess,sys,time
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public')+'/';V=R+'books/five/voice/';FPS=int(os.environ.get('FPS','12'));SR=24000
rd=lambda f:open(R+f,encoding='utf8').read();IDX=json.loads(rd('books/five/index.json'));ROW={q['id']:q for q in IDX}
m=re.search(r'<style id="mxcss">(.*?)</style>',rd('index.html'),re.S).group(1);FF=''.join(x for x in re.findall(r'@font-face\{[^}]*\}',m) if 'STIX Two Text' in x)
FONTS=json.dumps({f[:-6]:'data:font/woff2;base64,'+base64.b64encode(open(R+'books/fonts/'+f,'rb').read()).decode() for f in sorted(os.listdir(R+'books/fonts')) if f.endswith('.woff2')})
CSS='.top,.cw,.ft kbd{display:none!important}.fullv .fit{grid-template-rows:minmax(0,1fr)!important;padding:10px!important}'
def page(q,l):
    T={}
    if ROW[q].get('v'):T={q:json.load(open(V+q[:3]+'.json')).get(q)}
    row={k:v for k,v in ROW[q].items() if k!='v'}
    return '<!doctype html><html><head><meta charset="utf-8"><style>'+FF+'html,body{margin:0;background:#e6ebf3}</style></head><body><div id="h"></div><script>try{localStorage.clear()}catch(e){}</script><script>'+rd('books/five/player.js')+'</script><script>'+rd('books/five/'+q[:3]+'.js')+'</script><script>window.P=FM.mount(document.getElementById("h"),{film:1,list:['+json.dumps(row)+'],lang:"'+l+'",times:'+json.dumps(T)+',fonts:'+FONTS+'});(function(){var r=document.getElementById("h").shadowRoot,s=document.createElement("style");s.textContent='+json.dumps(CSS)+';r.appendChild(s);r.querySelector(".shell").classList.add("fullv")})()</script></body></html>'
def pcm(f):return subprocess.run(['ffmpeg','-v','error','-i',f,'-f','s16le','-ac','1','-ar',str(SR),'-'],capture_output=True,check=True).stdout
def film(pg,cdp,key,out):
    q,l=key[:-3],key[-2:];pg.set_content(page(q,l),wait_until='load');pg.evaluate("document.fonts.ready.then(()=>new Promise(r=>setTimeout(r,250)))");D=pg.evaluate("P.steps()");voice=bool(ROW[q].get('v'));A=bytearray();plan=[]
    for k,d in enumerate(D):
        lead=(1.0 if voice else 2.0) if k==0 else 0;tail=2.5 if k==len(D)-1 else .8 if voice else 1.8
        if voice:b=pcm('%s%s-%s%d.mp3'%(V,q,l,k+1));c=len(b)/2/SR
        else:b=b'';c=d
        n=round((lead+c+tail)*FPS);plan.append((k,lead,c,n));w=bytearray(round(n/FPS*SR)*2);o=round(lead*SR)*2;w[o:o+len(b)]=b;A+=w[:round(n/FPS*SR)*2]
    t0=time.time();tmp=out+'.wav.raw';open(tmp,'wb').write(A)
    ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate',str(FPS),'-i','-','-f','s16le','-ar',str(SR),'-ac','1','-i',tmp,'-c:v','libx264','-preset',os.environ.get('PRE','veryfast'),'-crf',os.environ.get('CRF','29'),'-tune','stillimage','-g',str(FPS*20),'-pix_fmt','yuv420p','-vf','scale=out_range=tv:out_color_matrix=bt709','-c:a','aac','-b:a','48k' if voice else '8k','-movflags','+faststart','-metadata','title='+ROW[q][l],out],stdin=subprocess.PIPE)
    last=None;shots=tot=0
    for k,lead,c,n in plan:
        for j in range(n):
            x=max(0,min(c,j/FPS-lead));ch=pg.evaluate("([k,c,d])=>P.film(k,c,d)",[k,x,1/FPS]);tot+=1
            if ch or last is None:last=base64.b64decode(cdp.send('Page.captureScreenshot',{'format':'jpeg','quality':92,'optimizeForSpeed':True})['data']);shots+=1
            ff.stdin.write(last)
    ff.stdin.close();r=ff.wait();os.remove(tmp);assert r==0,key
    print('%s %5.1f s  %4.2f MB  pictures %d of %d  in %.0f s'%(key,tot/FPS,os.path.getsize(out)/1e6,shots,tot,time.time()-t0),flush=True)
def main():
    from playwright.sync_api import sync_playwright
    out=sys.argv[1].rstrip('/')+'/';os.makedirs(out,exist_ok=True);want=sys.argv[2:];ALL=[q['id']+'-'+l for q in IDX for l in('en','ta')]
    J=[k for k in ALL if 'all' in want or 'missing' in want or k in want or k[:3] in want or k[:-3] in want]
    part,of=map(int,os.environ.get('PART','0/1').split('/'));J=J[part::of];limit=float(os.environ.get('LIMIT','1e9'));t0=time.time()
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--disable-frame-rate-limit','--disable-gpu-vsync']);pg=b.new_page(viewport={'width':1280,'height':720});cdp=pg.context.new_cdp_session(pg);pg.on('pageerror',lambda e:print('ERROR',e,flush=True))
        for k in J:
            f=out+k+'.mp4'
            if 'all' not in want and k in want or not os.path.exists(f):
                if time.time()-t0>limit:print('time is up');break
                film(pg,cdp,k,f+'.part.mp4');os.replace(f+'.part.mp4',f)
        else:print('all done')
        b.close()
if __name__=='__main__':main()
