'use strict';
var S={
fr:{home:'Accueil',dl:'Télécharger',docs:'Documents',settings:'Réglages',archived:'Documents archivés',newDl:'Nouveau téléchargement',numbers:'Numéros',today:'Aujourd’hui',week:'7 derniers jours',folders:'Dossiers par numéro',recent:'Derniers documents',all:'Tout voir',
how:'Comment ça marche',st1:'Saisissez les numéros',st1d:'Un ou plusieurs numéros BAOSEM.',st2:'Connectez-vous',st2d:'Sur le site BAOSEM, puis touchez « Je suis connecté ».',st3:'Retrouvez vos fichiers',st3d:'PDF et Word dans Téléchargements/BAOSEM.',
numLabel:'Numéros BAOSEM',numPh:'Ex. 2588, 2589',pdfD:'Lecture et envoi',docD:'Modifiable',start:'Se connecter et télécharger',zip:'Compresser en ZIP et partager',clear:'Effacer',journal:'Journal',noLog:'Les messages du traitement apparaîtront ici.',source:'Annonces issues de BAOSEM, édition et publicité.',
search:'Rechercher : numéro, société, objet',anyDate:'Toutes les dates',everyNum:'Tous',share:'Partager',none:'Aucun document',noneD:'Lancez un téléchargement pour remplir votre archive.',nomatch:'Aucun résultat',nomatchD:'Essayez un autre mot, une autre date ou un autre numéro.',reset:'Effacer les filtres',
appearance:'Apparence',auto:'Auto',light:'Clair',dark:'Sombre',language:'Langue',storage:'Emplacement des fichiers',storageD:'Téléchargements/BAOSEM/',clearH:'Effacer l’historique',clearD:'Les fichiers restent sur le téléphone.',confirm:'Effacer l’historique ?',confirmD:'La liste des documents sera vidée. Les fichiers PDF, Word et ZIP restent sur le téléphone.',yes:'Confirmer (les fichiers restent)',no:'Annuler',cleared:'Historique effacé',
company:'Société',number:'Numéro BAOSEM',offer:'N° d’appel d’offres',date:'Date',needNum:'Saisissez au moins un numéro BAOSEM.',needFmt:'Choisissez PDF, Word ou les deux.',oneNum:'Saisissez un seul numéro pour le ZIP.',zipping:'Préparation du ZIP…',
again:'Refaire aussi les offres déjà téléchargées',pStart:'Connexion à BAOSEM',pStartD:'Identifiez-vous sur le site',pList:'Recherche des offres',pOffer:'Téléchargement des offres',pEnd:'Traitement terminé',pEndD:'{n} offre(s) enregistrée(s)',keep:'Gardez l’application ouverte',queue:'{n} numéro(s) en attente',running:'En cours',docsN:'{n} document(s)',last:'Dernier ajout : {d}',nothing:'Votre archive est prête à être remplie.',
see:'Voir',openWith:'Ouvrir avec une autre application',noFile:'Fichier introuvable ou illisible.',wa:'Envoyer sur WhatsApp',waBtn:'WhatsApp',format:'Quel format voulez-vous envoyer ?',pickFmt:'Choisissez PDF ou Word.',parution:'Date de parution',dFound:'Date trouvée sur BAOSEM. Vérifiez-la.',dSaved:'Date déjà utilisée pour ce numéro.',dToday:'Date non trouvée : date d’aujourd’hui, à vérifier.',dMixed:'Dates différentes dans cette sélection : vérifiez.',message:'Message',offers:'Offres à envoyer',send1:'1 · Envoyer les fichiers ({n})',send2:'2 · Envoyer le message',waHelp:'Dans WhatsApp, choisissez le groupe puis Envoyer. Revenez ici pour envoyer le message.',noSel:'Cochez au moins une offre.',part:'1 · Envoyer les fichiers : lot {n}',close:'Fermer',rename:'Renommer',renameD:'Écrivez l’objet en arabe. Le titre, le nom des fichiers PDF et Word et la ligne « الموضوع » seront mis à jour. Les retouches faites à la main dans Word ne sont pas conservées.',original:'Titre d’origine',restore:'Reprendre le titre d’origine',save:'Enregistrer',renaming:'Renommage…',renOk:'Titre modifié',renPart:'Titre modifié, mais pas le texte du PDF. Retéléchargez avec « Refaire aussi ».',renKo:'Renommage impossible',needName:'Écrivez un titre.'},
ar:{home:'الرئيسية',dl:'تحميل',docs:'الوثائق',settings:'الإعدادات',archived:'الوثائق المؤرشفة',newDl:'تحميل جديد',numbers:'الأعداد',today:'اليوم',week:'آخر 7 أيام',folders:'ملفات حسب العدد',recent:'أحدث الوثائق',all:'عرض الكل',
how:'طريقة الاستعمال',st1:'أدخل الأرقام',st1d:'رقم واحد أو عدة أرقام باوسم.',st2:'سجّل الدخول',st2d:'في موقع باوسم، ثم اضغط «أنا متصل».',st3:'استرجع ملفاتك',st3d:'ملفات PDF و Word في التنزيلات/BAOSEM.',
numLabel:'أرقام باوسم',numPh:'مثال: 2588، 2589',pdfD:'للقراءة والإرسال',docD:'قابل للتعديل',start:'تسجيل الدخول والتحميل',zip:'ضغط ومشاركة',clear:'مسح',journal:'السجل',noLog:'ستظهر هنا رسائل المعالجة.',source:'الإعلانات من باوسم للنشر والإشهار.',
search:'بحث: الرقم، الشركة، الموضوع',anyDate:'كل التواريخ',everyNum:'الكل',share:'مشاركة',none:'لا توجد وثائق',noneD:'ابدأ تحميلاً لملء أرشيفك.',nomatch:'لا توجد نتائج',nomatchD:'جرّب كلمة أو تاريخاً أو رقماً آخر.',reset:'إزالة عوامل التصفية',
appearance:'المظهر',auto:'تلقائي',light:'فاتح',dark:'داكن',language:'اللغة',storage:'مكان الملفات',storageD:'Download/BAOSEM/',clearH:'مسح السجل',clearD:'تبقى الملفات على الهاتف.',confirm:'مسح السجل؟',confirmD:'ستُفرغ قائمة الوثائق. تبقى ملفات PDF و Word و ZIP على الهاتف.',yes:'تأكيد (تبقى الملفات)',no:'إلغاء',cleared:'تم مسح السجل',
company:'الشركة',number:'رقم باوسم',offer:'رقم العرض',date:'التاريخ',needNum:'أدخل رقم باوسم واحداً على الأقل.',needFmt:'اختر PDF أو Word أو كليهما.',oneNum:'أدخل رقماً واحداً لملف ZIP.',zipping:'جارٍ إعداد ملف ZIP…',
again:'إعادة إنشاء العروض المحمّلة سابقاً أيضاً',pStart:'الاتصال بباوسم',pStartD:'سجّل الدخول في الموقع',pList:'البحث عن العروض',pOffer:'تحميل العروض',pEnd:'انتهت المعالجة',pEndD:'العروض المحفوظة: {n}',keep:'أبقِ التطبيق مفتوحاً',queue:'أرقام في الانتظار: {n}',running:'قيد المعالجة',docsN:'الوثائق: {n}',last:'آخر إضافة: {d}',nothing:'أرشيفك جاهز لاستقبال الوثائق.',
see:'عرض',openWith:'فتح بتطبيق آخر',noFile:'الملف غير موجود أو لا يمكن قراءته.',wa:'إرسال عبر واتساب',waBtn:'واتساب',format:'ما هي الصيغة التي تريد إرسالها؟',pickFmt:'اختر PDF أو Word.',parution:'تاريخ الصدور',dFound:'تاريخ وُجد في باوسم. تحقّق منه.',dSaved:'تاريخ استُعمل من قبل لهذا العدد.',dToday:'لم يُعثر على التاريخ: تاريخ اليوم، تحقّق منه.',dMixed:'تواريخ مختلفة في هذا الاختيار: تحقّق.',message:'الرسالة',offers:'العروض المراد إرسالها',send1:'1 · إرسال الملفات ({n})',send2:'2 · إرسال الرسالة',waHelp:'في واتساب اختر المجموعة ثم أرسل. ارجع إلى هنا لإرسال الرسالة.',noSel:'اختر عرضاً واحداً على الأقل.',part:'1 · إرسال الملفات: الدفعة {n}',close:'إغلاق',rename:'إعادة التسمية',renameD:'اكتب الموضوع بالعربية. سيتم تحديث العنوان واسم ملفي PDF و Word وسطر «الموضوع». التعديلات اليدوية في Word لا تُحفظ.',original:'العنوان الأصلي',restore:'استرجاع العنوان الأصلي',save:'حفظ',renaming:'جارٍ إعادة التسمية…',renOk:'تم تغيير العنوان',renPart:'تغيّر العنوان دون نص PDF. أعد التحميل مع خيار «إعادة إنشاء العروض».',renKo:'تعذّرت إعادة التسمية',needName:'اكتب عنواناً.'}};

var $=function(id){return document.getElementById(id)};
var all=function(q){return Array.prototype.slice.call(document.querySelectorAll(q))};
var P={lang:'fr',theme:'auto',systemDark:false,version:''};
try{Object.assign(P,JSON.parse(A.prefs()))}catch(e){}
var VIEWS=['home','new','docs','set'],view='home',H=[],raw=null,logs=[],job=null,numSel='',limit=30,splashing=true,sheetOpen=false;
var L=function(){return S[P.lang]};
function t(k,v){return L()[k].replace(/\{\w\}/,v)}
function el(tag,cls,parent,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;if(parent)parent.appendChild(e);return e}
function icon(id,parent){var s=document.createElementNS('http://www.w3.org/2000/svg','svg'),u=document.createElementNS('http://www.w3.org/2000/svg','use');u.setAttribute('href','#i-'+id);s.appendChild(u);if(parent)parent.appendChild(s);return s}
function btn(cls,parent,ic,text,fn){var b=el('button',cls+' tap',parent);if(ic)icon(ic,b);if(text!==undefined)el('span','',b,text);b.onclick=fn;return b}
function day(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function nice(s){var p=s.slice(0,10).split('-');return p[2]+'/'+p[1]+'/'+p[0]+s.slice(10)}
function nums(){return n.value.split(/[^0-9]+/).filter(Boolean)}
var n=$('n'),q=$('q'),d=$('d'),pdf=$('pdf'),doc=$('doc'),log=$('log');

/* theme & language */
function isDark(){return P.theme==='dark'||(P.theme==='auto'&&P.systemDark)}
function applyTheme(){var dk=isDark();document.documentElement.dataset.theme=dk?'dark':'light';
 var b=$('themeBtn');b.textContent='';icon(dk?'sun':'moon',b);
 all('#segTheme button').forEach(function(x){x.classList.toggle('on',x.dataset.v===P.theme)});
 if(!splashing)A.chrome(dk)}
function setPref(k,v){P[k]=v;A.setPref(k,v)}
function setTheme(v){var r=$('themeBtn').getBoundingClientRect(),h=document.documentElement.style;h.setProperty('--tx',(r.left+r.width/2)+'px');h.setProperty('--ty',(r.top+r.height/2)+'px');var go=function(){setPref('theme',v);applyTheme()};document.startViewTransition?document.startViewTransition(go):go()}
function setLang(v){setPref('lang',v);applyLang();draw()}
function applyLang(){var T=L();document.documentElement.lang=P.lang;document.documentElement.dir=P.lang==='ar'?'rtl':'ltr';
 all('[data-s]').forEach(function(e){e.textContent=T[e.dataset.s]});
 n.placeholder=T.numPh;q.placeholder=T.search;$('langBtn').textContent=P.lang==='fr'?'ع':'FR';$('langBtn').setAttribute('aria-label',P.lang==='fr'?'العربية':'Français');
 all('#segLang button').forEach(function(x){x.classList.toggle('on',x.dataset.v===P.lang)});
 movePill();renderProgress()}
function sys(dark){P.systemDark=dark;applyTheme()}

/* navigation */
function movePill(){var i=VIEWS.indexOf(view),s=P.lang==='ar'?-1:1;$('pill').style.left=s>0?'6px':'auto';$('pill').style.right=s>0?'auto':'6px';$('pill').style.transform='translateX('+(i*100*s)+'%)';
 all('#nav button').forEach(function(b){b.classList.toggle('on',b.dataset.go===view)})}
function go(v){if(v===view){$('v-'+v).scrollTo({top:0,behavior:'smooth'});return}
 var dir=(VIEWS.indexOf(v)>VIEWS.indexOf(view)?1:-1)*(P.lang==='ar'?-1:1),a=$('v-'+view),b=$('v-'+v);
 if(document.activeElement)document.activeElement.blur();
 a.style.setProperty('--from',(-44*dir)+'px');b.style.setProperty('--from',(44*dir)+'px');
 void b.offsetWidth;a.classList.remove('active','enter');b.classList.add('active','enter');b.scrollTop=0;view=v;movePill();
 if(v==='home')chartKey='';
 draw();shade();setTimeout(function(){b.classList.remove('enter')},800)}

/* rendering */
var counts={};
function countTo(id,v){var e=$(id),from=counts[id]||0;if(from===v){e.textContent=v;return}counts[id]=v;var t0=performance.now();
 (function f(now){var k=Math.min(1,Math.max(0,(now-t0)/700));if(counts[id]!==v)return;e.textContent=Math.round(from+(v-from)*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)}
function load(){var s=A.history();if(s===raw)return;raw=s;try{H=JSON.parse(s).filter(function(h){return!h.masque}).reverse()}catch(e){H=[]}}
function folders(){var m={},o=[];H.forEach(function(h){if(!m[h.baosem]){m[h.baosem]={num:h.baosem,n:0};o.push(m[h.baosem])}m[h.baosem].n++});return o}
function share(u,name){A.share(u,name)}
function card(h,parent){var a=el('article','doc',parent),m=el('button','main tap',a);m.onclick=function(){detail(h)};
 el('h3','',m,h.objet).dir='auto';el('div','soc',m,h.societe).dir='auto';
 var meta=el('div','meta',m);el('span','no',meta,'N° '+h.baosem).dir='auto';if(h.numero)el('span','',meta,h.numero).dir='auto';el('span','',meta,nice(h.date)).dir='ltr';
 var acts=el('div','acts',a);[['PDF',h.pdf,'pdf'],['Word',h.word,'word']].forEach(function(x){if(x[1])btn('',acts,'eye',x[0],function(){preview(x[1],x[2],h.objet)}).setAttribute('aria-label',L().see+' '+x[0])});
 btn('wa',acts,'send',L().waBtn,function(){sendSheet([h])});
 var r=btn('ren',acts,'edit',undefined,function(){renameSheet(h)});r.title=L().rename;r.setAttribute('aria-label',L().rename)}
var chartKey='';
function renderChart(){var days=[],now=new Date(),i;for(i=6;i>=0;i--){var x=new Date(now.getFullYear(),now.getMonth(),now.getDate()-i);days.push({d:x,k:day(x),n:0})}
 H.forEach(function(h){days.forEach(function(x){if(h.date.indexOf(x.k)===0)x.n++})});
 var key=P.lang+days.map(function(x){return x.n}).join();if(key===chartKey)return;chartKey=key;
 var max=Math.max.apply(null,days.map(function(x){return x.n}))||1,c=$('chart'),sum=0;c.textContent='';
 days.forEach(function(x,j){sum+=x.n;var col=el('div','col'+(x.n?' has':'')+(j===6?' now':''),c);col.style.setProperty('--i',j);el('b','',col,x.n||'');el('i','',col).style.height=Math.round(x.n/max*74)+'px';
  el('span','',col,x.d.toLocaleDateString(P.lang==='ar'?'ar-DZ':'fr-FR',{weekday:'short'}).replace('.',''))});
 $('weekTotal').textContent=t('docsN',sum)}
function renderHome(){var F=folders(),today=day(new Date());
 countTo('hTotal',H.length);countTo('sNum',F.length);countTo('sDay',H.filter(function(h){return h.date.indexOf(today)===0}).length);
 $('hSub').textContent=H.length?t('last',nice(H[0].date)):L().nothing;
 $('homeData').hidden=!H.length;$('homeEmpty').hidden=!!H.length;
 if(!H.length)return;
 renderChart();
 var sp=$('split');sp.textContent='';[['PDF',H.filter(function(h){return h.pdf}).length],['Word',H.filter(function(h){return h.word}).length]].forEach(function(a){var s=el('span','',sp);s.dir='ltr';el('b','',s,a[1]);s.appendChild(document.createTextNode(a[0]))});
 var f=$('folders'),sl=f.scrollLeft;f.textContent='';
 F.forEach(function(x){var c=el('div','folder',f),o=btn('open',c,'folder',undefined,function(){numSel=x.num;limit=30;go('docs')});el('b','',o,'N° '+x.num).dir='auto';el('small','',o,t('docsN',x.n));
  btn('zip',c,'zip','ZIP',function(){zip(x.num)})});
 f.scrollLeft=sl;
 var r=$('recent');r.textContent='';H.slice(0,3).forEach(function(h){card(h,r)})}
function filtered(){var s=q.value.toLowerCase();return H.filter(function(h){return(!numSel||h.baosem===numSel)&&(h.baosem+' '+h.numero+' '+h.societe+' '+h.objet+' '+(h.original||'')).toLowerCase().indexOf(s)>=0&&h.date.indexOf(d.value)===0})}
function renderDocs(){var F=folders(),nf=$('numFilter'),sl=nf.scrollLeft;
 if(numSel&&!F.some(function(x){return x.num===numSel}))numSel='';
 nf.textContent='';if(F.length>1||numSel){[{num:''}].concat(F).forEach(function(x){var c=btn('chip'+(x.num===numSel?' on':''),nf,null,x.num?'N° '+x.num:L().everyNum,function(){numSel=x.num;limit=30;renderDocs()});c.dir='auto'})}
 nf.scrollLeft=sl;
 $('qx').hidden=!q.value;$('dx').hidden=!d.value;$('dTxt').textContent=d.value?nice(d.value):L().anyDate;
 var R=filtered(),ls=$('ls');ls.textContent='';$('count').textContent=H.length?t('docsN',R.length):'';
 if(!R.length){var e=el('div','empty',ls);icon(H.length?'search':'docs',e);el('b','',e,H.length?L().nomatch:L().none);el('div','',e,H.length?L().nomatchD:L().noneD);
  btn('btn primary',e,null,H.length?L().reset:L().newDl,function(){if(!H.length)return go('new');q.value=d.value=numSel='';renderDocs()});return}
 R.slice(0,limit).forEach(function(h){card(h,ls)})}
function renderChips(){var c=$('chips'),v=nums();if(c.dataset.v===v.join())return;c.dataset.v=v.join();c.textContent='';v.forEach(function(x){el('span','chip',c,'N° '+x).dir='auto'})}
function renderLog(){log.textContent='';if(!logs.length){el('p','',log,L().noLog);return}
 logs.forEach(function(s){var c=/^OK/.test(s)?'ok':/^ERREUR|redirige/.test(s)?'err':/^(Ignorée|Doublon)|supprimé/.test(s)?'warn':'';var r=el('div',c,log);el('i','',r);var m=/^(OK : )(.*)$/.exec(s),x=el('span','',r,m?m[1]:s);if(m)el('bdi','',x,m[2]);else x.dir='auto'})}
function draw(){load();renderHome();renderDocs();renderChips();renderLog();$('ver').textContent=P.version?'BAOSEM Archive '+P.version:'BAOSEM Archive'}

/* job progress (called by Android) */
var before=null;
function prog(stage,num,i,total,left,made){job={stage:stage,num:num,i:i,total:total,left:left,made:made};renderProgress();
 if(stage==='end'&&before){load();var fresh=H.filter(function(h){return!before[h.key]});before=null;if(made>0&&fresh.length){closeViewer();sendSheet(fresh.reverse())}}}
function busy(){return!!job&&job.stage!=='end'}
function renderProgress(){var b=busy();document.body.classList.toggle('busy',b);var g=document.querySelector('.globe');b?g.pauseAnimations():g.unpauseAnimations();$('startBtn').disabled=b;$('homeBusy').hidden=!b;$('progress').hidden=!job;if(!job)return;
 var j=job,ring=document.querySelector('.ring'),pct=j.stage==='end'?1:j.stage==='offer'&&j.total?(j.i-1)/j.total:0,wait=j.stage==='start'||j.stage==='list';
 ring.classList.toggle('wait',wait);$('arc').style.strokeDashoffset=213.6*(1-(wait?.25:pct));
 $('pct').textContent=j.stage==='end'?'✓':j.stage==='offer'?j.i+'/'+j.total:'';
 $('pTitle').textContent=L()[{start:'pStart',list:'pList',offer:'pOffer',end:'pEnd'}[j.stage]];
 var sub=j.stage==='end'?t('pEndD',j.made):'N° '+j.num+' — '+(j.stage==='start'?L().pStartD:L().keep);
 if(b&&j.left>0)sub+=' · '+t('queue',j.left);
 $('pSub').textContent=sub;
 $('homeBusy').querySelector('span').textContent=$('pTitle').textContent+' — N° '+j.num}

/* messages */
var toastT;
function toast(s){var e=$('toast');e.textContent=s;e.classList.add('show');clearTimeout(toastT);toastT=setTimeout(function(){e.classList.remove('show')},3200)}
function say(s){logs.unshift(s);if(logs.length>300)logs.pop();if(/^(ERREUR|Saisissez|Aucun document|Numéro BAOSEM|Terminé|Fichier)/.test(s))toast(s);renderLog()}

/* actions */
function start(){if(busy())return;if(!nums().length){toast(L().needNum);n.focus();return}if(!pdf.checked&&!doc.checked){toast(L().needFmt);return}n.blur();load();before={};H.forEach(function(h){before[h.key]=$('again').checked?0:1});A.start(n.value,pdf.checked,doc.checked,$('again').checked);$('again').checked=false}
function zip(v){if(!/^\d+$/.test(v.trim())){toast(L().oneNum);return}toast(L().zipping);setTimeout(function(){A.zip(v)},120)}

/* bottom sheet */
var sheet=$('sheet'),scrim=$('scrim'),closeT;
function openSheet(build){clearTimeout(closeT);sheet.textContent='';el('div','grip',sheet);build(sheet);sheet.hidden=scrim.hidden=false;void sheet.offsetWidth;sheet.classList.add('open');scrim.classList.add('open');sheetOpen=true}
function closeSheet(){sheet.classList.remove('open');scrim.classList.remove('open');sheetOpen=false;closeT=setTimeout(function(){sheet.hidden=scrim.hidden=true},380)}
function detail(h){openSheet(function(s){el('h3','',s,h.objet).dir='auto';var dl=el('dl','',s);
 [[L().company,h.societe],[L().number,h.baosem],[L().offer,h.numero],[L().date,nice(h.date)],[L().original,h.original]].forEach(function(x){if(!x[1])return;var r=el('div','',dl);el('dt','',r,x[0]);el('dd','',r,x[1]).dir='auto'});
 [['PDF',h.pdf,'pdf'],['Word',h.word,'word']].forEach(function(x){if(x[1])btn('btn ghost',s,'eye',L().see+' '+x[0],function(){closeSheet();preview(x[1],x[2],h.objet)})});
 btn('btn primary',s,'send',L().wa,function(){sendSheet([h])});
 btn('btn ghost',s,'edit',L().rename,function(){renameSheet(h)});
 [['PDF',h.pdf],['Word',h.word]].forEach(function(x){if(x[1])btn('btn text',s,'share',L().share+' '+x[0],function(){share(x[1],h.objet)})})})}

/* renommage manuel (objet resté en français) */
function renameSheet(h){openSheet(function(s){el('h3','',s,L().rename);el('p','',s,L().renameD);
 var f=el('textarea','field',s);f.rows=3;f.dir='auto';f.value=h.objet;
 var ok=btn('btn primary',s,'check',L().save,function(){var v=f.value.replace(/\s+/g,' ').trim();if(!v){toast(L().needName);return}if(v===h.objet){closeSheet();return}
  ok.disabled=true;toast(L().renaming);setTimeout(function(){A.rename(h.key,v)},120)});
 if(h.original){var o=el('p','hint',s,L().original+' : ');el('bdi','',o,h.original);btn('btn ghost',s,null,L().restore,function(){f.value=h.original})}
 btn('btn text',s,null,L().no,closeSheet)})}
function renamed(code){if(code)closeSheet();else{var b=sheet.querySelector('.primary');if(b)b.disabled=false}draw();toast(L()[['renKo','renOk','renPart'][code]])}

/* aperçu dans l'application */
var viewer=$('viewer'),vOpen=false;
function closeViewer(){viewer.hidden=true;$('vBody').textContent='';vOpen=false}
function preview(u,kind,title){var b=$('vBody');b.textContent='';b.classList.remove('zoom');$('vTitle').textContent=title;$('vClose').setAttribute('aria-label',L().close);
 $('vOpenWith').textContent=L().openWith;$('vOpenWith').onclick=function(){A.open(u)};viewer.hidden=false;vOpen=true;el('i','spin',b);
 A.view(u,kind).then(function(r){if(!vOpen)return;b.textContent='';
  if(r.pages)r.pages.forEach(function(p){var i=el('img','page',b);i.src='data:image/jpeg;base64,'+p;i.onclick=function(){b.classList.toggle('zoom')}});
  else if(r.paras){var s=el('div','sheetdoc',b);s.dir='rtl';if(r.logo)el('img','dlogo',s).src='data:image/png;base64,'+r.logo;r.paras.forEach(function(x){var e=el('p','',s,x.t||'\u00a0');if(x.c)e.style.textAlign='center'})}
  else el('p','verr',b,L().noFile)})}

/* envoi WhatsApp : format au choix, puis fichiers, puis message daté */
function message(d){return 'اعلانات المناقصات الدولية ليوم '+d.replace(/-/g,'/')}
function dateFor(list){var saved=[],found=[];list.forEach(function(h){var s=A.getDate(h.baosem);if(s&&saved.indexOf(s)<0)saved.push(s);if(h.parution&&found.indexOf(h.parution)<0)found.push(h.parution)});
 if(saved.length===1)return[saved[0],'dSaved'];
 if(found.length===1&&list.every(function(h){return h.parution}))return[found[0],'dFound'];
 return[day(new Date()),found.length>1?'dMixed':'dToday']}
/* un envoi par numéro BAOSEM : chaque numéro a sa date de parution */
function sendSheet(all_,cur){var ns=[];all_.forEach(function(h){if(ns.indexOf(h.baosem)<0)ns.push(h.baosem)});cur=cur||ns[0];
 var list=all_.filter(function(h){return h.baosem===cur});
 openSheet(function(s){var fmt='',sel=list.map(function(){return true}),part=0,edited=false,df=dateFor(list);
 el('h3','',s,L().wa+' · N° '+cur);
 if(ns.length>1){var ch=el('div','hscroll chips',s);ns.forEach(function(x){btn('chip'+(x===cur?' on':''),ch,null,'N° '+x,function(){sendSheet(all_,x)}).dir='auto'})}el('p','',s,L().format);
 var seg=el('div','seg',s),bs={};[['pdf','PDF'],['word','Word']].forEach(function(x){var c=list.filter(function(h){return h[x[0]]}).length;
  bs[x[0]]=btn('',seg,null,x[1]+' ('+c+')',function(){fmt=x[0];part=0;update()});bs[x[0]].disabled=!c});
 el('label','flabel',s,L().parution);var date=el('input','field',s);date.type='date';date.value=df[0];var hint=el('small','hint',s,L()[df[1]]);
 el('label','flabel',s,L().message);var msg=el('textarea','field',s);msg.rows=2;msg.dir='rtl';msg.value=message(df[0]);
 msg.oninput=function(){edited=true};date.onchange=function(){if(!date.value)date.value=df[0];if(!edited)msg.value=message(date.value)};
 el('label','flabel',s,L().offers);var box=el('div','picks',s);
 list.forEach(function(h,i){var l=el('label','',box),c=el('input','',l);c.type='checkbox';c.checked=true;c.onchange=function(){sel[i]=c.checked;part=0;update()};el('span','',l,h.objet).dir='auto'});
 function files(){return list.filter(function(h,i){return sel[i]&&h[fmt]}).map(function(h){return[h[fmt],h.objet]})}
 function remember(){list.forEach(function(h,i){if(sel[i])A.setDate(h.baosem,date.value)})}
 var one=btn('btn primary',s,'send','',function(){if(!fmt){toast(L().pickFmt);return}var f=files();if(!f.length){toast(L().noSel);return}
  remember();A.whatsapp(JSON.stringify(f.slice(part*30,part*30+30)),'');part=(part+1)%Math.ceil(f.length/30);update()});
 btn('btn ghost',s,'send',L().send2,function(){remember();A.whatsapp('[]',msg.value)});
 el('p','hint',s,L().waHelp);
 function update(){for(var k in bs)bs[k].classList.toggle('on',k===fmt);var n=fmt?files().length:0;
  one.querySelector('span').textContent=n>30?t('part',(part+1)+' / '+Math.ceil(n/30)):t('send1',n)}
 update()})}
function askClear(){openSheet(function(s){el('h3','',s,L().confirm);el('p','',s,L().confirmD);
 btn('btn dangerbtn',s,'trash',L().yes,function(){A.clear();n.value=q.value=d.value=numSel='';logs=[];if(!busy())job=null;closeSheet();renderProgress();draw();toast(L().cleared)});
 btn('btn ghost',s,null,L().no,closeSheet)})}

/* Android back button */
function back(){if(splashing){endSplash();return true}if(vOpen){closeViewer();return true}if(sheetOpen){closeSheet();return true}if(view!=='home'){go('home');return true}return false}

/* events */
function shade(){$('top').classList.toggle('scrolled',$('v-'+view).scrollTop>6)}
VIEWS.forEach(function(v){$('v-'+v).addEventListener('scroll',shade,{passive:true})});
document.addEventListener('pointerdown',function(e){var b=e.target.closest('.tap');if(!b||b.disabled)return;var r=b.getBoundingClientRect(),s=Math.max(r.width,r.height)*2,i=el('i','rip',b);
 i.style.width=i.style.height=s+'px';i.style.left=(e.clientX-r.left-s/2)+'px';i.style.top=(e.clientY-r.top-s/2)+'px';setTimeout(function(){i.remove()},600)},{passive:true});
all('[data-go]').forEach(function(b){b.addEventListener('click',function(){go(b.dataset.go)})});
all('#segTheme button').forEach(function(b){b.onclick=function(){setTheme(b.dataset.v)}});
all('#segLang button').forEach(function(b){b.onclick=function(){setLang(b.dataset.v)}});
$('themeBtn').onclick=function(){setTheme(isDark()?'light':'dark')};
$('langBtn').onclick=function(){setLang(P.lang==='fr'?'ar':'fr')};
$('startBtn').onclick=start;
$('zipBtn').onclick=function(){zip(n.value)};
$('waBtn').onclick=function(){var v=nums();load();var l=H.filter(function(h){return!v.length||v.indexOf(h.baosem)>=0});if(!v.length&&H.length)l=H.filter(function(h){return h.baosem===H[0].baosem});if(!l.length){toast(L().none);return}sendSheet(l.slice().reverse())};
$('vClose').onclick=closeViewer;
$('clearBtn').onclick=$('clearRow').onclick=askClear;
scrim.onclick=closeSheet;
n.oninput=renderChips;
n.onkeydown=function(e){if(e.key==='Enter')n.blur()};
q.oninput=d.onchange=function(){limit=30;renderDocs()};
$('qx').onclick=function(){q.value='';renderDocs()};
$('dx').onclick=function(){d.value='';renderDocs()};
all('input:not([type=checkbox]):not([type=date])').forEach(function(i){i.onfocus=function(){document.body.classList.add('typing')};i.onblur=function(){setTimeout(function(){document.body.classList.remove('typing')},150)}});
window.addEventListener('resize',function(){if(window.innerHeight>560&&document.activeElement&&document.activeElement.blur&&window.innerHeight>=screen.height*.75)document.body.classList.remove('typing')});
new IntersectionObserver(function(x){if(x[0].isIntersecting&&view==='docs'&&filtered().length>limit){limit+=30;renderDocs()}},{root:$('v-docs'),rootMargin:'300px'}).observe($('more'));
document.addEventListener('visibilitychange',function(){if(!document.hidden)draw()});

function endSplash(){if(!splashing)return;splashing=false;var s=$('splash');s.classList.add('out');applyTheme();setTimeout(function(){s.remove()},600);
 var v=$('v-home');v.classList.add('enter');chartKey='';counts={};draw();setTimeout(function(){v.classList.remove('enter')},800)}
$('splash').onclick=endSplash;
setTimeout(endSplash,2400);
applyTheme();applyLang();draw();
