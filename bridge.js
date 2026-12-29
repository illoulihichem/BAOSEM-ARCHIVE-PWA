'use strict';
/* Remplace la partie Java (M.java) : même interface "A", stockage IndexedDB */
(function(){
var db,H=[],K={},pdf=true,word=true,redo=false;
function rq(r){return new Promise(function(y,n){r.onsuccess=function(){y(r.result)};r.onerror=function(){n(r.error)}})}
function st(s,m){return db.transaction(s,m||'readonly').objectStore(s)}
function put(s,k,v){return rq(st(s,'readwrite').put(v,k))}
function get(s,k){return rq(st(s).get(k))}
function saveH(){return put('kv','h',H)}
function savePrefs(){return put('kv','p',K)}
var enc=new TextEncoder();
/* ZIP sans compression (Word et archives) */
var CT=[];for(var i=0;i<256;i++){var c=i;for(var j=0;j<8;j++)c=c&1?0xedb88320^(c>>>1):c>>>1;CT[i]=c>>>0}
function crc(d){var c=-1;for(var i=0;i<d.length;i++)c=CT[(c^d[i])&255]^(c>>>8);return(c^-1)>>>0}
function le(a){var o=[];a.forEach(function(x){for(var i=0;i<x[1];i++)o.push((x[0]>>>(8*i))&255)});return new Uint8Array(o)}
function zipFile(files,type){var parts=[],dir=[],off=0,size=0;files.forEach(function(f){var n=enc.encode(f[0]),d=typeof f[1]==='string'?enc.encode(f[1]):f[1],c=crc(d),
 m=[[20,2],[0x800,2],[0,2],[0,2],[33,2],[c,4],[d.length,4],[d.length,4],[n.length,2],[0,2]],h=le([[0x04034b50,4]].concat(m)),
 e=le([[0x02014b50,4],[20,2]].concat(m,[[0,2],[0,2],[0,2],[0,4],[off,4]]));parts.push(h,n,d);dir.push(e,n);off+=h.length+n.length+d.length;size+=e.length+n.length});
 return new Blob(parts.concat(dir,[le([[0x06054b50,4],[0,4],[files.length,2],[files.length,2],[size,4],[off,4],[0,2]])]),{type:type})}
function b64(s){return Uint8Array.from(atob(s),function(c){return c.charCodeAt(0)})}
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function ltr(s){return s.replace(/[A-Za-z0-9]+(?:[ \/\\._&+:'-]+[A-Za-z0-9]+)*/g,function(v){return/[A-Za-z]/.test(v)?'\u202A'+v+'\u202C':v})}
function title(s){s=String(s).replace(/[\\\/:*?"<>|\s\p{Cc}\p{Cf}]+/gu,' ').replace(/^[ .]+|[ .]+$/g,'');if(s.length>80){var c=s.lastIndexOf(' ',80);s=s.slice(0,c>40?c:80).trim()}return s||'عرض'}
function layout(o){var l=[];if(o.societe.trim())l.push(['T',o.societe.trim()]);l.push(['H','الموضوع : '+o.objet.trim()]);if(o.numero.trim())l.push(['H','رقم العرض : '+o.numero.trim()]);
 l.push(['S','ـــــــــــــــــــــــــــــــــــــــ']);o.texte.split('\n').forEach(function(s){if(s.trim())l.push(['B',s.trim()])});if(o.ref.trim())l.push(['R',o.ref.trim()]);return l}
function image(src){return new Promise(function(y){var i=new Image();i.onload=function(){y(i)};i.onerror=function(){y(null)};i.src=src})}
async function makePages(lines,logo){var S=2.5,pages=[],c,x,y;await Promise.all([document.fonts.load('500 12px Cairo','ع'),document.fonts.load('800 12px Cairo','ع')]);
 function page(){c=document.createElement('canvas');c.width=595*S;c.height=842*S;x=c.getContext('2d');x.scale(S,S);x.fillStyle='#fff';x.fillRect(0,0,595,842);x.fillStyle='#000';x.direction='rtl';y=48}
 function flush(){pages.push(c.toDataURL('image/jpeg',.9))}
 page();if(logo){var m=await image('data:image/png;base64,'+logo);if(m){var w=Math.min(200,70*m.width/m.height);x.drawImage(m,297-w/2,40,w,w*m.height/m.width);y=130}}
 lines.forEach(function(l){var k=l[0],size=k==='T'?16.2:k==='H'?13.8:k==='R'?10.2:12,mid='THS'.indexOf(k)>=0,font=(k==='T'||k==='H'?'800 ':'500 ')+size+'px Cairo, Manrope, sans-serif',h=size*1.75,row=[];
  x.font=font;function out(){if(y+h>794){flush();page()}x.font=font;x.textAlign=mid?'center':'right';x.fillText(ltr(row.join(' ')),mid?297:547,y+size);y+=h;row=[]}
  l[1].split(/\s+/).forEach(function(word){if(row.length&&x.measureText(row.concat(word).join(' ')).width>499)out();row.push(word)});if(row.length)out()});
 flush();return pages}
function makePdf(pages){var parts=[],off=0,xr=[];function w(d){if(typeof d==='string')d=enc.encode(d);parts.push(d);off+=d.length}
 function obj(n,d,s){xr[n]=off;w(n+' 0 obj\n'+d);if(s){w('\nstream\n');w(s);w('\nendstream')}w('\nendobj\n')}
 w('%PDF-1.4\n');obj(1,'<</Type/Catalog/Pages 2 0 R>>');obj(2,'<</Type/Pages/Count '+pages.length+'/Kids['+pages.map(function(p,i){return(3+i*3)+' 0 R'}).join(' ')+']>>');
 pages.forEach(function(p,i){var n=3+i*3,d=b64(p.split(',')[1]),cmd='q 595 0 0 842 0 0 cm /I Do Q';
  obj(n,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</I '+(n+2)+' 0 R>>>>/Contents '+(n+1)+' 0 R>>');obj(n+1,'<</Length '+cmd.length+'>>',cmd);
  obj(n+2,'<</Type/XObject/Subtype/Image/Width 1487/Height 2105/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+d.length+'>>',d)});
 var at=off;w('xref\n0 '+xr.length+'\n0000000000 65535 f \n');for(var n=1;n<xr.length;n++)w(String(xr[n]).padStart(10,'0')+' 00000 n \n');
 w('trailer\n<</Size '+xr.length+'/Root 1 0 R>>\nstartxref\n'+at+'\n%%EOF');return new Blob(parts,{type:'application/pdf'})}
async function makeDocx(lines,logo){var R='http://schemas.openxmlformats.org/officeDocument/2006/relationships',P='http://schemas.openxmlformats.org/package/2006/relationships',W='http://schemas.openxmlformats.org/',body='',f=[];
 var m=logo&&await image('data:image/png;base64,'+logo);if(m){var cy=731520,cx=Math.round(cy*m.width/m.height),ext='cx="'+cx+'" cy="'+cy+'"';
  f.push(['word/logo.png',b64(logo)],['word/_rels/document.xml.rels','<Relationships xmlns="'+P+'"><Relationship Id="i" Type="'+R+'/image" Target="logo.png"/></Relationships>']);
  body='<w:p><w:pPr><w:jc w:val="center"/></w:pPr><w:r><w:drawing><wp:inline><wp:extent '+ext+'/><wp:docPr id="1" name="logo"/><a:graphic><a:graphicData uri="'+W+'drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="1" name="l"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="i"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext '+ext+'/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>'}
 lines.forEach(function(l){var k=l[0],size=k==='T'?32:k==='H'?28:k==='R'?20:24;body+='<w:p><w:pPr><w:spacing w:after="'+(k==='S'?240:100)+'"/><w:jc w:val="'+(k==='B'||k==='R'?'right':'center')+'"/></w:pPr><w:r><w:rPr>'+(k==='T'||k==='H'?'<w:b/><w:bCs/>':'')+'<w:sz w:val="'+size+'"/><w:szCs w:val="'+size+'"/><w:rtl/></w:rPr><w:t xml:space="preserve">\u202B'+esc(ltr(l[1]))+'\u202C</w:t></w:r></w:p>'});
 f.push(['[Content_Types].xml','<Types xmlns="'+W+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'],
 ['_rels/.rels','<Relationships xmlns="'+P+'"><Relationship Id="d" Type="'+R+'/officeDocument" Target="word/document.xml"/></Relationships>'],
 ['word/document.xml','<w:document xmlns:w="'+W+'wordprocessingml/2006/main" xmlns:r="'+R+'" xmlns:wp="'+W+'drawingml/2006/wordprocessingDrawing" xmlns:a="'+W+'drawingml/2006/main" xmlns:pic="'+W+'drawingml/2006/picture"><w:body>'+body+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134"/></w:sectPr></w:body></w:document>']);
 return zipFile(f,'application/vnd.openxmlformats-officedocument.wordprocessingml.document')}

/* Import des annonces collectées sur baosem.com */
async function importData(text){var data;try{data=JSON.parse(text);if(!data.baosemArchive)throw 0}catch(e){say('ERREUR : le presse-papiers ne contient pas de collecte BAOSEM.');return}
 var made=0,i=0,num='';before={};H.forEach(function(h){before[h.key]=1});
 for(var o of data.items){num=o.num;i++;prog('offer',num,i,data.items.length,0,made);try{
  if(!arabe(o.objet,o.texte))continue;
  var old=H.findIndex(function(h){return h.key===o.key});if(old>=0&&!redo)continue;
  var source=o.objet;if(K['ren_'+o.key])o.objet=K['ren_'+o.key];
  var name=title(o.objet),lines=layout(o),d=new Date(),e={key:o.key,baosem:num,societe:o.societe,objet:o.objet,numero:o.numero,parution:o.parution,date:day(d)+' '+d.toTimeString().slice(0,5)},id=o.key+'-'+Date.now();
  if(pdf){var src={lines:lines,logo:o.logo};var pg=await makePages(lines,o.logo);e.pdf='pdf:'+id;await put('files',e.pdf,{name:name+'.pdf',blob:makePdf(pg),view:{pages:pg},src:src})}
  if(word){e.word='doc:'+id;await put('files',e.word,{src:{lines:lines,logo:o.logo},name:name+'.docx',blob:await makeDocx(lines,o.logo),view:{logo:o.logo,paras:lines.map(function(l){return{c:'THS'.indexOf(l[0])>=0,t:l[1]}})}})}
  if(o.objet!==source)e.original=source;if(old>=0)H.splice(old,1);H.push(e);await saveH();made++;say('OK : '+name+(o.logo?'':' (sans logo)'))}catch(err){say('ERREUR : '+err)}}
 say('Terminé : '+made+' offre(s).');prog('end',num,0,0,0,made);draw()}

function arabes(s){return(s.normalize('NFKC').match(/[\u0621-\u064A\u0671-\u06D3]/g)||[]).length}
function arabe(objet,texte){return arabes(objet)>0||arabes(texte)>=100}
/* document téléchargé avant cette version : relu depuis le Word enregistré */
function fromView(v){if(!v||!v.paras)return null;return{logo:v.logo,lines:v.paras.map(function(p,i){var t=p.t.replace(/[\u202A-\u202E]/g,'');return[/^(الموضوع|رقم العرض)/.test(t)?'H':/^ـ+$/.test(t)?'S':p.c?'T':i===v.paras.length-1&&/^[\d ]+$/.test(t)?'R':'B',t]})}}
async function rename(key,name){try{var e=H.find(function(h){return h.key===key});name=name.replace(/\s+/g,' ').trim();if(!e||!name)return 0;
 var original=e.original||e.objet,rec={},src=null,full=false;for(var k of['pdf','word'])if(e[k]){rec[k]=await get('files',e[k]);if(rec[k]&&rec[k].src)src=rec[k].src}
 if(!src&&rec.word)src=fromView(rec.word.view);
 if(src)src.lines.forEach(function(l){if(l[0]==='H'&&l[1].indexOf('الموضوع')===0){l[1]='الموضوع : '+name;full=true}});
 for(k in rec){var f=rec[k];if(!f)continue;f.name=title(name)+(k==='pdf'?'.pdf':'.docx');
  if(full){f.src=src;if(k==='pdf'){var pg=await makePages(src.lines,src.logo);f.blob=makePdf(pg);f.view={pages:pg}}else{f.blob=await makeDocx(src.lines,src.logo);f.view={logo:src.logo,paras:src.lines.map(function(l){return{c:'THS'.indexOf(l[0])>=0,t:l[1]}})}}}}
 for(k in rec)if(rec[k])await put('files',e[k],rec[k]);
 e.objet=name;if(name===original){delete e.original;delete K['ren_'+key]}else{e.original=original;K['ren_'+key]=name}
 await saveH();await savePrefs();return full?1:2}catch(err){say('ERREUR renommage : '+err);return 0}}

async function files(ids,names){var out=[];for(var i=0;i<ids.length;i++){var f=await get('files',ids[i]);if(!f)throw new Error('absent');out.push(new File([f.blob],title(names[i])+(ids.length>1?' ('+(i+1)+')':'')+f.name.slice(f.name.lastIndexOf('.')),{type:f.blob.type}))}return out}
/* iOS exige un toucher direct pour partager : bouton de confirmation si le premier essai est refusé */
function send(data){if(!navigator.canShare||!navigator.canShare(data)){download(data.files[0]);return}
 navigator.share(data).catch(function(e){if(e.name==='NotAllowedError')openSheet(function(s){btn('btn primary',s,'share',L().share,function(){closeSheet();navigator.share(data).catch(function(){})})})})}
function download(f){var a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click()}
function shareOne(u,name){files([u],[name]).then(function(f){send({files:f})}).catch(function(){say('Fichier introuvable.')})}

/* Favori Safari : s'exécute sur baosem.com avec la session de l'utilisateur */
async function collector(){
 if(!/(^|\.)baosem\.com$/.test(location.hostname)){alert('Ouvrez d’abord baosem.com et connectez-vous.');return}
 var nums=(prompt('Numéros BAOSEM',new URL(location.href).searchParams.get('baosem')||'')||'').split(/[^0-9]+/).filter(Boolean);if(!nums.length)return;
 var box=document.createElement('div');box.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#fff;color:#000;font:18px sans-serif;padding:60px 20px;text-align:center';document.body.appendChild(box);
 var fr=document.createElement('iframe');fr.style.cssText='position:fixed;left:-2000px;width:1000px;height:1400px';document.body.appendChild(fr);
 var wait=function(ms){return new Promise(function(y){setTimeout(y,ms)})},items=[],errors=0;
 async function sha(s){var h=await crypto.subtle.digest('SHA-1',new TextEncoder().encode(s));return Array.from(new Uint8Array(h)).map(function(b){return b.toString(16).padStart(2,'0')}).join('').slice(0,12)}
 async function load(u){await new Promise(function(y){fr.onload=y;fr.src=u;setTimeout(y,20000)});await wait(1500);X.D=fr.contentDocument;X.U=fr.contentWindow.location.href}
 for(var num of nums){var url=location.origin+'/abonne/index/all?baosem='+num+'&Type%5B%5D=93&nature%5B%5D=1',seen={},todo=[];
  try{while(url&&!seen[url]){seen[url]=1;box.textContent='N° '+num+' : recherche…';await load(url);if(/login|index\/last/.test(X.U))throw new Error('Connectez-vous à BAOSEM puis relancez.');var r=X.list();todo=todo.concat(r.o);url=r.next;await wait(2500)}
   /* clé de chaque ligne ; deux annonces différentes peuvent avoir une ligne identique */
   var links={},file=[];for(var r_ of todo){var key=await sha(r_[0]);if(links[key]&&links[key]!==r_[1])key=await sha(r_[0]+r_[1]);else if(links[key])continue;links[key]=r_[1];r_.key=key;file.push(r_)}
   /* d'abord les lignes à objet arabe ; les autres seulement si aucune version arabe de la même annonce n'est trouvée */
   var ar=file.filter(function(t){return t[4]==='ar'}),autres=file.filter(function(t){return t[4]!=='ar'}).reverse(),vus={},faits={},n=0,total=ar.length;
   ar.forEach(function(t){vus[t[3]]=1});autres.forEach(function(t){if(!t[3]||!vus[t[3]]){total++;vus[t[3]]=1}});
   for(var row of ar.concat(autres)){if(row[4]!=='ar'&&row[3]&&faits[row[3]])continue;n++;box.textContent='N° '+num+' : offre '+n+' / '+Math.max(n,total);
    var o=null,bon=false;for(var t=0;t<3&&!bon;t++){await load(row[1]);o=X.offer();if(!o){await wait(5000);continue}bon=X.AR(o.objet)>0||X.AR(o.texte)>=100;if(!bon&&o.texte.length>=600)break}
    if(!o){errors++;continue}if(!bon){if(o.image)errors++;continue}
    faits[row[3]]=1;o.key=row.key;o.num=num;o.parution=row[2];items.push(o);await wait(2500)}
  }catch(e){alert('N° '+num+' : '+e.message)}}
 fr.remove();box.textContent=items.length+' offre(s) collectée(s)'+(errors?', '+errors+' en échec':'')+'. ';
 function button(label,fn){var b=document.createElement('button');b.textContent=label;b.style.cssText='display:block;width:100%;margin-top:20px;padding:18px;font-size:18px';b.onclick=fn;box.appendChild(b)}
 button('Copier pour BAOSEM Archive',function(){navigator.clipboard.writeText(JSON.stringify({baosemArchive:1,items:items})).then(function(){alert('Copié. Ouvrez BAOSEM Archive et touchez « Coller la collecte ».')})});
 button('Fermer',function(){box.remove()})}
var bookmarklet='';
fetch('x.js').then(function(r){return r.text()}).then(function(x){x=x.replace(/document\.querySelector/g,'X.D.querySelector').replace('url:location.href','url:X.U');bookmarklet='javascript:'+encodeURIComponent('(function(){'+x+'\n('+collector.toString()+')()})()')});
function copy(s){navigator.clipboard.writeText(s).then(function(){toast('Copié')})}
var waiting=false,importing=false;
function isData(s){return/^\s*\{\s*"baosemArchive"/.test(s)}
function take(s){if(importing)return;if(!isData(s)){toast('Collecte non reconnue : recopiez-la dans Safari.');return}waiting=false;importing=true;closeSheet();go('new');importData(s).finally(function(){importing=false})}
function collectSheet(first){openSheet(function(s){el('h3','',s,'BAOSEM');
 if(first){btn('btn primary',s,'login','1 · Ouvrir BAOSEM',function(){waiting=true;window.open('https://baosem.com/abonne/index/all?baosem='+first+'&Type%5B%5D=93&nature%5B%5D=1','_blank')})}
 el('p','hint',s,'Dans Safari : connectez-vous, touchez le favori Collecte, puis « Copier pour BAOSEM Archive ».');
 var zone;btn('btn primary',s,'down','2 · Coller la collecte',function(){var no=function(){toast('Appuyez longuement dans le cadre ci-dessous, puis Coller.');zone.focus()};
  navigator.clipboard&&navigator.clipboard.readText?navigator.clipboard.readText().then(take,no):no()});
 zone=el('textarea','field',s);zone.rows=2;zone.placeholder='Ou appuyez longuement ici, puis Coller';
 zone.onpaste=function(e){var t=e.clipboardData.getData('text');if(t){e.preventDefault();take(t)}};zone.oninput=function(){if(isData(zone.value))take(zone.value)};
 btn('btn text',s,'docs','Copier le script (favori)',function(){copy(bookmarklet)})})}
/* au retour de Safari, la fenêtre de collage est reconstruite */
document.addEventListener('visibilitychange',function(){if(!document.hidden&&waiting)setTimeout(function(){collectSheet('')},400)});

window.A={
 prefs:function(){return JSON.stringify({lang:K.lang||'fr',theme:K.theme||'auto',systemDark:matchMedia('(prefers-color-scheme: dark)').matches,version:'3.3 PWA'})},
 setPref:function(k,v){K[k]=v;savePrefs()},
 chrome:function(d){var c=d?'#0a0a0c':'#f2f2f4',m=document.querySelector('meta[name=theme-color]')||document.head.appendChild(Object.assign(document.createElement('meta'),{name:'theme-color'}));m.content=c;document.documentElement.style.background=c},
 history:function(){return JSON.stringify(H)},
 rename:function(k,n){rename(k,n).then(renamed)},
 start:function(n,p,w,again){pdf=p;word=w;redo=again;K.job=[p,w,again];savePrefs();collectSheet(n.split(/[^0-9]+/).filter(Boolean)[0])},
 clear:function(){H.forEach(function(h){h.masque=true});saveH()},
 getDate:function(n){return K['date_'+n]||''},
 setDate:function(n,d){K['date_'+n]=d;savePrefs()},
 view:function(u){return get('files',u).then(function(f){var v=f?f.view:{};return v.pages?{pages:v.pages.map(function(x){return x.slice(x.indexOf(',')+1)})}:v})},
 open:function(u){get('files',u).then(function(f){send({files:[new File([f.blob],f.name,{type:f.blob.type})]})})},
 share:shareOne,
 whatsapp:function(list,text){var a=JSON.parse(list);if(!a.length){location.href='https://wa.me/?text='+encodeURIComponent(text);return}
  files(a.map(function(x){return x[0]}),a.map(function(x){return x[1]})).then(function(f){send({files:f})}).catch(function(){say('Fichier supprimé, envoi annulé.')})},
 zip:async function(v){var n=v.trim(),out=[],csv='\ufeffDate;N° appel d\'offres;Société;Objet\n',c=0;
  for(var e of H.filter(function(h){return h.baosem===n})){csv+=['date','numero','societe','objet'].map(function(k){var s=String(e[k]).replace(/"/g,'""');return'"'+(/^[=+@-]/.test(s)?"'":'')+s+'"'}).join(';')+';\n';
   for(var k of['pdf','word'])if(e[k]){var f=await get('files',e[k]);if(f)out.push([k+'/'+(++c)+(k==='pdf'?'.pdf':'.docx'),new Uint8Array(await f.blob.arrayBuffer())])}}
  if(!c){say('Aucun document pour ce numéro.');return}out.push(['journal.csv',csv]);send({files:[new File([zipFile(out)],'Baosem '+n+'.zip',{type:'application/zip'})]})}};

/* Sauvegarde complète */
async function backup(){var keys=await rq(st('files').getAllKeys()),out=[['data.json',JSON.stringify({h:H,p:K})]];
 var all_=[];for(var k of keys){var f=await get('files',k);all_.push({k:k,name:f.name,type:f.blob.type,view:f.view,src:f.src,data:await new Promise(function(y){var r=new FileReader();r.onload=function(){y(r.result)};r.readAsDataURL(f.blob)})})}
 send({files:[new File([JSON.stringify({h:H,p:K,files:all_})],'baosem-sauvegarde.json',{type:'application/json'})]})}
async function restore(file){var d=JSON.parse(await file.text());for(var f of d.files)await put('files',f.k,{name:f.name,view:f.view,src:f.src,blob:await(await fetch(f.data)).blob()});
 d.h.forEach(function(e){if(!H.some(function(h){return h.key===e.key}))H.push(e)});Object.assign(K,d.p);await saveH();await savePrefs();location.reload()}
function extras(){var w=$('waBtn');var c=btn('btn ghost',w.parentNode,'down','Coller la collecte',function(){collectSheet('')});w.parentNode.insertBefore(c,w);
 var card=document.querySelector('#v-set .rows');
 btn('row',card,'share','Sauvegarder les données',backup);
 var inp=el('input','',card);inp.type='file';inp.accept='.json';inp.hidden=true;inp.onchange=function(){restore(inp.files[0])};
 btn('row',card,'down','Restaurer une sauvegarde',function(){inp.click()});
 btn('row',card,'login','Script BAOSEM / coller la collecte',function(){collectSheet('')});
 Object.assign(S.fr,{st2d:'Sur BAOSEM dans Safari, lancez le favori, puis collez la collecte.',st3d:'PDF et Word dans l’onglet Documents.',storageD:'Dans l’application (iPhone)',clearD:'Les fichiers restent dans la sauvegarde.'});
 Object.assign(S.ar,{st2d:'في باوسم عبر سفاري، شغّل المفضلة ثم الصق النتائج.',st3d:'ملفات PDF و Word في تبويب الوثائق.',storageD:'داخل التطبيق (آيفون)'});
 applyLang();draw();matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(e){sys(e.matches)})}

var open=indexedDB.open('baosem',1);open.onupgradeneeded=function(){open.result.createObjectStore('kv');open.result.createObjectStore('files')};
rq(open).then(async function(d){db=d;H=await get('kv','h')||[];K=await get('kv','p')||{};if(K.job){pdf=K.job[0];word=K.job[1];redo=K.job[2]}
 var s=document.createElement('script');s.src='app.js';s.onload=extras;document.body.appendChild(s)});
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
})();
