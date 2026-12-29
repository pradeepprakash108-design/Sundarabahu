// node books-src/rev_index.js  -> writes public/books/rev/index.json from the group files (public/books/rev/rNN.js) and the PDF files
const fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto'),P=path.join(__dirname,'../public/books'),D=P+'/rev';
// the groups of the question bank, in its own order: [file, marks, English name, Tamil name]
const GROUPS=[['r16',3,'Differences','வேறுபடுத்துக']];
const w={},c={window:w,document:{},console};vm.createContext(c);vm.runInContext(fs.readFileSync(P+'/five/player.js','utf8')+';var FM=window.FM;',c);
const out=GROUPS.map(([f,m,en,ta])=>{const a=new Set(Object.keys(w.FM.scenes));vm.runInContext(fs.readFileSync(D+'/'+f+'.js','utf8'),c);
 const q=Object.keys(w.FM.scenes).filter(x=>!a.has(x)).map(id=>{const s=w.FM.scenes[id];
  s.steps.forEach((z,i)=>z.a.forEach(l=>{if(l.pr&&(l.pr.en.length!==2||l.pr.ta.length!==2))console.log('not two columns',id,i+1);if(l.en!==undefined&&!l.ta)console.log('no Tamil',id,i+1,l.en)}));
  return {id,u:s.u,en:s.q.en,ta:s.q.ta}});
 const pdf={};for(const l of['en','ta']){const x=D+'/'+f+'-'+l+'.pdf';if(fs.existsSync(x))pdf[l]=[fs.statSync(x).size,crypto.createHash('md5').update(fs.readFileSync(x)).digest('hex').slice(0,8)]}
 return {id:f,m,en,ta,pdf,q}});
fs.writeFileSync(D+'/index.json',JSON.stringify(out,null,1)+'\n');console.log(out.map(g=>g.id+' '+g.en+' '+g.q.length+' questions, PDF '+Object.keys(g.pdf)).join('\n'));
