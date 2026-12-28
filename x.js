var X={
T:e=>e?e.textContent.replace(/\s+/g,' ').trim():'',
/* date de parution : retenue seulement s'il y a UNE seule date non future dans la ligne (les autres sont des échéances) */
date:(s,now=new Date())=>{let p=n=>String(n).padStart(2,'0'),max=now.getFullYear()+'-'+p(now.getMonth()+1)+'-'+p(now.getDate()),d=new Set();
for(let m of s.matchAll(/(?<!\d)(?:(\d{1,2})[\/.-](\d{1,2})[\/.-](20\d\d)|(20\d\d)[\/.-](\d{1,2})[\/.-](\d{1,2}))(?!\d)/g)){let v=m[3]?m[3]+'-'+p(m[2])+'-'+p(m[1]):m[4]+'-'+p(m[5])+'-'+p(m[6]),t=new Date(v+'T12:00:00Z');if(!isNaN(t)&&t.toISOString().startsWith(v)&&v<=max)d.add(v)}
return d.size==1?[...d][0]:''},
clean:s=>{let g='[\\u0640\\p{M}\\p{Cf}]*',w=x=>[...x].join(g),
/* باوسم, seul ou avec و ف ب ك ل ال بال كال لل (بالباوسم, الباوسم, للباوسم…) */
ar=new RegExp('(?<![\\p{L}\\p{M}])(?:[وف]'+g+')?(?:(?:'+w('بال')+'|'+w('كال')+'|'+w('ال')+'|'+w('لل')+'|[بكل])'+g+')?'+w('باوسم')+g+'(?![\\p{L}])','gu'),
/* Baosem, adresse du site, et un article arabe collé devant (بالـ BAOSEM) */
fr=/(?:(?<!\p{L})[وف]?(?:بال|كال|ال|لل)[\u0640 ]*)?(?:https?:\/\/)?(?:www\.)?baosem(?:\.com\S*)?/giu,
r=s.replace(fr,'').replace(ar,'');
return r===s?s:r.replace(/\(\s*\)|«\s*»/g,'').replace(/[ \t]{2,}/g,' ').trim()},
list(){let o=[];document.querySelectorAll('tr.row_appels').forEach(r=>{let c=r.querySelectorAll('td'),a=r.querySelector('a[href*="/abonne/offre/"]');if(!a||c.length<4)return;let s=c[2].querySelector('a'),n=X.T(c[3]).replace(/’/g,"'");
if(s&&/[\u0621-\u064A]/.test(s.textContent)&&n.startsWith("Avis d'appel d'offres")&&n.includes('NATIONAL & INTERNATIONAL'))o.push([X.T(r),a.href,X.date(X.T(r))])});
let n=document.querySelector('ul.pagination a[rel=next]');return{o:o,next:n?n.href:'',url:location.href}},
offer(){let b=document.querySelector('#div-placarde'),c=document.querySelector('#view-placard');if(b&&!c){let r=b.querySelector('div[dir=rtl i]');c=r&&r.parentElement}if(!b||!c)return null;
let f=re=>{let x=[...b.querySelectorAll('b')].find(e=>re.test(e.textContent));if(!x)return'';let s=x.querySelector('span');for(let n=x.nextElementSibling;!s&&n;n=n.nextElementSibling)if(n.tagName=='SPAN')s=n;return X.clean(X.T(s))};
c=c.cloneNode(true);let ref=[];c.querySelectorAll('div[style*=absolute]').forEach(d=>{let t=d.textContent.trim();if(/^\d+$/.test(t)){ref.push(t);d.remove()}});
c.querySelectorAll('script,style,img').forEach(e=>e.remove());c.querySelectorAll('br').forEach(e=>e.replaceWith('\n'));c.querySelectorAll('tr').forEach(r=>r.replaceWith([...r.cells].map(X.T).join(' | ')+'\n'));c.querySelectorAll('p,div,li').forEach(e=>e.append('\n'));
let logo='',i=b.querySelector('.logo_annonceur img');if(i&&i.naturalWidth){try{let k=document.createElement('canvas');k.width=i.naturalWidth;k.height=i.naturalHeight;k.getContext('2d').drawImage(i,0,0);logo=k.toDataURL('image/png').split(',')[1]}catch(e){}}
return{societe:X.clean(X.T(b.querySelector('.view-mail-hrd h2,.view-mail-hrd h5'))),objet:f(/objet/i),numero:f(/appel d.offre/i),texte:X.clean(c.textContent).replace(/\n\s*\n+/g,'\n').trim(),ref:ref.join(' '),logo:logo}}};
