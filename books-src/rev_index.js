// node books-src/rev_index.js  -> writes public/books/rev/index.json from the group files (public/books/rev/rNN.js) and the PDF files
const fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto'),P=path.join(__dirname,'../public/books'),D=P+'/rev';
// the groups of the question bank, in its own order: [file, marks, English name, Tamil name, questions]
// questions: numbers of the file itself (n = rNN-qn) or full names from other files (r10-q6, u02-q6). Without a list: all questions of the file.
const GROUPS=[
['r01',2,'Laws','விதிகள்',[1,2,3,4,5,6,7,8,9,'r10-q6','r10-q5',11,12,13,14]],
['r02',2,'Effects','விளைவுகள்'],
['r03',2,'Conditions','நிபந்தனைகள்',[1,2,3]],
['r04',2,'Limitations','வரம்புகள்',['r03-q4','r03-q5']],
['r05',2,'Power / Capacity','திறன் / மின்தேக்குத்திறன்',[1,2,3,4,5,6,7]],
['r06',2,'One ...','ஒரு ...',['r06-q1','r06-q2','r06-q3','r06-q4','r06-q5','r06-q6','r06-q7']],
['r07',2,'Define','வரையறு'],
['r08',2,'What is ...?','என்றால் என்ன?',[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,'r05-q1',40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62]],
['r09',2,'Why?','ஏன்?'],
['r10',3,'Laws','விதிகள்',[1,2,'u02-q5',3,4,5,6,'u08-q5']],
['r11',3,'Derive','வருவி',['u01-q10','u02-q1']],
['r12',3,'Relations','தொடர்புகள்',[1,2]],
['r13',3,'Power','திறன்',['u04-q16',1]],
['r14',3,'How?','எவ்வாறு?',['u04-q10',1,'u02-q4',2,3]],
['r15',3,'Properties','பண்புகள்',['u03-q14','u05-q6',1,'u09-q6',2,3,4,'u08-q14','u09-q5']],
['r16',3,'Differences','வேறுபடுத்துக'],
['r17',3,'Uses','பயன்கள்',[1,2,3,4,5,6,7,'u08-q15',8,9,10,11,12,13,14]],
['r18',3,'De Broglie','டி ப்ராய்',[1,2,'u08-q11']],
['r19',3,'Merits and demerits','நன்மைகள், குறைகள்'],
['r20',3,'Paired concepts','இணைக் கருத்துகள்',['u01-q20','u02-q3',1,2,'u04-q8','u01-q18','u01-q9','u01-q5','u03-q4']],
['r21',5,'Circuits','சுற்றுகள்',['u02-q6','u02-q7','u04-q19','u04-q18']],
['r22',5,'Comparison and calculation','ஒப்பிடுதல், கணக்கிடுதல்',['u02-q8','r21-q1']],
['r23',5,'Principle, construction, working','தத்துவம், அமைப்பு, செயல்பாடு',['u01-q22','u03-q8','u04-q13','u04-q15','u08-q12']],
['r24',5,'Microscopes','நுண்ணோக்கிகள்',['u07-q12','u07-q13']],
['r25',5,'Experiments','சோதனைகள்',['u07-q4','u08-q13','u09-q1','u09-q2']],
['r26',5,'Equations','சமன்பாடுகள்',['u06-q1','u06-q8','u08-q8','u05-q1']],
['r27',5,'Form','வடிவம்',['u02-q1']],
['r28',5,'Prove','நிரூபி',['u04-q9','u04-q23']],
['r29',5,'Types','வகைகள்',['u05-q8','u05-q9','r21-q3','u09-q4']],
['r30',5,'Radius','ஆரம்',['u06-q3','r21-q2']],
['r31',5,'Applications of laws','விதிகளின் பயன்பாடுகள்',['u01-q11','u03-q2','u03-q3','u01-q4','u01-q7','u03-q12','u03-q16','u03-q13']],
['r32',5,'How?','எவ்வாறு?',['u04-q11','u10-q10','u10-q9']],
['r33',5,'Parts','பகுதிகள்',['u10-q14','u09-q15']],
['r34',5,'Rectifiers','அலைதிருத்திகள்',['u10-q3','u10-q4']],
['r35',5,'Laws and derivations','விதிகளும் வருவித்தலும்',['u09-q10','u02-q1','u07-q6','u07-q7','u07-q8','u06-q9','u06-q6','u01-q17','u04-q7']],
['r36',5,'Energy','ஆற்றல்',['u04-q23','u09-q3']],
['r37',5,'Theorem','தேற்றம்',['u10-q12']]];
const w={},c={window:w,document:{},console};vm.createContext(c);vm.runInContext(fs.readFileSync(P+'/five/player.js','utf8')+';var FM=window.FM;',c);
vm.runInContext(fs.readFileSync(D+'/kit.js','utf8')+';var RK=window.RK;',c);
const five=JSON.parse(fs.readFileSync(P+'/five/index.json','utf8')),done=new Set(),bad=[];
function load(k){if(done.has(k))return;done.add(k);vm.runInContext(fs.readFileSync((k[0]==='u'?P+'/five/':D+'/')+k+'.js','utf8'),c)}
const used=new Set(),out=GROUPS.map(([f,m,en,ta,L])=>{if(fs.existsSync(D+'/'+f+'.js'))load(f);
 const ids=(L||Object.keys(w.FM.scenes).filter(x=>x.startsWith(f+'-'))).map(x=>typeof x==='number'?f+'-q'+x:x);
 const q=ids.map(id=>{load(id.slice(0,3));used.add(id);if(id[0]==='u'){const z=five.find(x=>x.id===id);if(!z)bad.push(id);return z}
  const s=w.FM.scenes[id];if(!s){bad.push(id);return {id}}
  s.steps.forEach((z,i)=>{if(!z.n.ta||(z.n.en===z.n.ta&&/[a-z]{4}/.test(z.n.en)))console.log('no Tamil heading',id,i+1,z.n.en);z.a.forEach(l=>{if(l.pr&&(l.pr.en.length!==2||l.pr.ta.length!==2))console.log('not two columns',id,i+1);if(l.en!==undefined&&(!l.ta||(l.en===l.ta&&/[a-z]{4}/.test(l.en.replace(/\$[^$]*\$/g,'')))))console.log('no Tamil',id,i+1,l.en)});z.tip.forEach(l=>{if(l.en&&(!l.ta||l.en===l.ta))console.log('no Tamil tip',id,i+1)})});
  return {id,u:s.u,en:s.q.en,ta:s.q.ta}});
 const pdf={};for(const l of['en','ta']){const x=D+'/'+f+'-'+l+'.pdf';if(fs.existsSync(x))pdf[l]=[fs.statSync(x).size,crypto.createHash('md5').update(fs.readFileSync(x)).digest('hex').slice(0,8)]}
 return {id:f,m,en,ta,pdf,q}});
if(bad.length)console.log('NOT FOUND',bad);Object.keys(w.FM.scenes).filter(x=>x[0]==='r'&&!used.has(x)).forEach(x=>console.log('not in any group',x));
fs.writeFileSync(D+'/index.json','[\n'+out.map(x=>JSON.stringify(x)).join(',\n')+'\n]\n');console.log(out.map(g=>g.id+' '+g.m+' '+g.en+' '+g.q.length+(Object.keys(g.pdf).length<2?' (no PDF)':'')).join('\n'));
