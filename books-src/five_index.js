// node books-src/five_index.js  -> writes public/books/five/index.json from the lesson files
const fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto'),D=path.join(__dirname,'../public/books/five');
// a short mark that changes when the clips change, so a browser may keep the clips it has
function mark(id){const h=crypto.createHash('md5');fs.readdirSync(D+'/voice').filter(f=>f.startsWith(id+'-')).sort().forEach(f=>h.update(fs.readFileSync(D+'/voice/'+f)));return h.digest('hex').slice(0,8)}
// size of the English and the Tamil video, and a mark that changes when they change (videos: five_film.py, five_videos.py)
function vid(id){const F=['en','ta'].map(l=>D+'/video/'+id+'-'+l+'.mp4');if(!F.every(f=>fs.existsSync(f)))return {};const h=crypto.createHash('md5');F.forEach(f=>h.update(fs.readFileSync(f)));return {d:[...F.map(f=>fs.statSync(f).size),h.digest('hex').slice(0,8)]}}
const w={};const c={window:w,document:{},console};c.FM=undefined;vm.createContext(c);
vm.runInContext(fs.readFileSync(D+'/player.js','utf8')+';var FM=window.FM;',c);
let out=[];for(let u=1;u<12;u++){const f=D+'/u'+String(u).padStart(2,'0')+'.js';if(!fs.existsSync(f))continue;const vf=D+'/voice/u'+String(u).padStart(2,'0')+'.json',V=fs.existsSync(vf)?JSON.parse(fs.readFileSync(vf,'utf8')):{};const a=new Set(Object.keys(w.FM.scenes));vm.runInContext(fs.readFileSync(f,'utf8'),c);
 let k=Object.keys(w.FM.scenes).filter(x=>!a.has(x));k.sort((x,y)=>+x.split('q')[1]-+y.split('q')[1]);
 for(const id of k){const s=w.FM.scenes[id];out.push(Object.assign({id,u,en:s.q.en,ta:s.q.ta},V[id]?{v:mark(id)}:{},vid(id)));let t=0;s.steps.forEach((q,i)=>{t+=q.dur;if(!q.n.en||!q.n.ta)console.log('no heading',id,i+1);q.a.forEach(l=>{if(l.en!==undefined&&(!l.ta||(l.en===l.ta&&/[a-z]{3}/.test(l.en))))console.log('no Tamil',id,i+1,l.en)});q.tip.forEach(l=>{if(l.en&&!l.ta)console.log('no Tamil tip',id,i+1)})});if(process.argv[2])console.log(id,s.steps.length+' steps',Math.round(t)+' s')}}
fs.writeFileSync(D+'/index.json','[\n'+out.map(x=>JSON.stringify(x)).join(',\n')+'\n]\n');console.log(out.length,'questions,',out.filter(x=>x.d).length,'with videos,',Math.round(out.reduce((s,x)=>s+(x.d?x.d[0]+x.d[1]:0),0)/1e6)+' MB');
