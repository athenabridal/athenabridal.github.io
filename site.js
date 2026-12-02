/* ATHENA Luxury Bridal — shared site script (no build step) */
(function(){
"use strict";
var D=window.ATHENA_DATA;
var WA="https://wa.me/201226901143";
var IG="https://www.instagram.com/athenaweddingcairo/";

var T={
en:{
 nav:{home:"Home",wedding:"Wedding",engagement:"Engagement",evening:"Evening",lace:"Lace",design:"Design",appointments:"Appointments"},
 langBtn:"العربية",langLabel:"Switch to Arabic",menu:"Menu",
 eyebrow:"Luxury Bridal · Cairo",tag:"Crafted for the once-in-a-lifetime.",
 heroNote:"Athena: the Greek goddess of wisdom and craft.",
 ctaCollections:"Discover the collections",ctaWa:"Message us on WhatsApp",
 houseEyebrow:"The House",houseTitle:"A Cairo atelier for one-of-one gowns.",
 houseBody:"ATHENA is a Cairo house of bridal, engagement and evening couture. Every gown is chosen for its lace, its cut and its beadwork, and shown here as it is: crystal by crystal, flower by flower.",
 houseQuote:"A gown should feel inevitable, as if it had always been hers.",
 colEyebrow:"The Collections",colTitle:"Three moments, one house.",explore:"Explore",
 tiles:{wedding:["Wedding","Gowns for the day itself."],engagement:["Engagement","Colour, crystal and presence."],evening:["Evening","Short corset dresses."],lace:["Lace","Our laces, near and far."],design:["Design","Silhouettes, sleeves and backs."]},
 detEyebrow:"Inside the gown",detTitle:"The details no one sees.",detBody:"Most of our gowns carry an inner support band, stitched into the lining. No one sees it, but you feel it: the gown stays in place all night, especially when it is strapless.",
 bridesEyebrow:"ATHENA brides",bridesTitle:"Worn, not just shown.",
 fabEyebrow:"Fabrics",fabTitle:"The cloth comes first.",
 fabBody:"We source duchess satin, silk chiffon, embroidered tulle and sequin tulle in small runs, each chosen for how it falls, how it catches the light and how it feels.",
 conEyebrow:"Appointments",conTitle:"Begin with a message.",
 conBody:"Every ATHENA gown starts with a conversation. Message us on WhatsApp about the gown you love, or follow the house on Instagram.",
 conBtn:"Message on WhatsApp",city:"Cairo, Egypt",
 steps:[["Choose","Note the number of the gown you love: it appears on every gown."],["Message","Send it to us on WhatsApp with your date and any question."],["Meet","We reply personally and arrange your visit to the showroom."]],
 pages:{
  wedding:["The Collection","Wedding Dresses","Gowns for the day itself: lace, crystal and long, considered lines."],
  engagement:["The Collection","Engagement Dresses","Colour, crystal and presence for the evening you say yes."],
  evening:["The Collection","Evening Dresses","Short corset dresses in lace, sculpted for the evening."],
  lace:["The Lace Atelier","Lace","Eight laces, seen from a distance and up close. Tap a lace to look closer."],
  design:["Design your gown","Design","Choose a silhouette, a sleeve and a back, and we will bring them together."],
  appointments:["Appointments","Begin with a message.","A private visit to the showroom, arranged around you."]
 },
 silhouette:"Silhouette",all:"All",gowns:function(n){return n===1?"1 gown":n+" gowns";},
 clear:"Clear",empty:"No gowns in this style yet.",
 ask:"Ask about this gown",askText:function(id,t){return "Hello ATHENA, I would like to ask about gown "+id+" ("+t+").";},
 lookbook:"Ask for the full lookbook",lookbookText:"Hello ATHENA, I would like to receive the full lookbook.",
 close:"Close",prev:"Previous",next:"Next",
 laceKind:"French lace",laceSize:"Piece 3 m × 1.5 m",far:"From afar",near:"Up close",laceAsk:"Ask about this lace",
 laceAskText:function(t){return "Hello ATHENA, I would like to ask about the lace "+t+".";},
 sheets:{sil:["Silhouettes","Fourteen cuts, from A-line to mini."],sleeve:["Sleeves","Forty sleeve designs on two sheets."],back:["Backs","Twenty back designs."],modest:["Modest","Fourteen modest silhouettes for hijabi brides."],sketch:["From the sketchbook","Every piece begins on paper."]},
 designAsk:"Design yours with us",designAskText:"Hello ATHENA, I would like to design a gown: silhouette no. __, sleeve no. __, back no. __.",
 footer:"Luxury Bridal · Cairo · © 2026 ATHENA",waLabel:"WhatsApp ATHENA",
 meta:{home:"ATHENA Luxury Bridal",wedding:"Wedding Dresses · ATHENA",engagement:"Engagement Dresses · ATHENA",evening:"Evening Dresses · ATHENA",lace:"Lace · ATHENA",design:"Design your gown · ATHENA",appointments:"Appointments · ATHENA"}
},
ar:{
 nav:{home:"الرئيسية",wedding:"الزفاف",engagement:"الخطوبة",evening:"السهرة",lace:"الدانتيل",design:"صمّمي فستانك",appointments:"المواعيد"},
 langBtn:"English",langLabel:"التبديل إلى الإنجليزية",menu:"القائمة",
 eyebrow:"أزياء زفاف فاخرة · القاهرة",tag:"صُنع للحظة العمر.",
 heroNote:"أثينا: إلهة الحكمة والحِرَف في الأساطير الإغريقية.",
 ctaCollections:"اكتشفي المجموعات",ctaWa:"راسلينا على واتساب",
 houseEyebrow:"عن الدار",houseTitle:"أتيليه في القاهرة لفساتين لا تتكرر.",
 houseBody:"أثينا دار قاهرية لأزياء الزفاف والخطوبة والسهرة. كل فستان يُختار لدانتيله وقصّته وتطريزه، ويُعرض هنا كما هو: حبة كريستال بعد حبة، ووردة بعد وردة.",
 houseQuote:"الفستان الحقيقي يبدو وكأنه خُلق لها منذ البداية.",
 colEyebrow:"المجموعات",colTitle:"ثلاث لحظات، ودار واحدة.",explore:"اكتشفي",
 tiles:{wedding:["الزفاف","فساتين لليوم الأهم."],engagement:["الخطوبة","ألوان وكريستال وحضور لافت."],evening:["السهرة","فساتين كورسيه قصيرة."],lace:["الدانتيل","دانتيلنا من بعيد ومن قريب."],design:["صمّمي فستانك","القصّات والأكمام والظهر."]},
 detEyebrow:"من داخل الفستان",detTitle:"تفاصيل لا يراها أحد.",detBody:"معظم فساتيننا فيها حزام داخلي مخيّط في البطانة. لا يراه أحد، لكنكِ تشعرين به: يبقى الفستان ثابتاً طوال الليلة، خصوصاً الفساتين بلا أكتاف.",
 bridesEyebrow:"عرائس أثينا",bridesTitle:"فساتين تُلبَس، لا تُعرَض فقط.",
 fabEyebrow:"الأقمشة",fabTitle:"القماش أولاً.",
 fabBody:"نختار الساتان الدوتشيس والشيفون الحريري والتول المطرز وتول الترتر بكميات صغيرة، وكل قطعة تُختار لانسدالها وانعكاس الضوء عليها وملمسها.",
 conEyebrow:"المواعيد",conTitle:"ابدئي برسالة.",
 conBody:"يبدأ كل فستان من أثينا بحديث معكِ. راسلينا على واتساب عن الفستان الذي أعجبك، أو تابعي الدار على إنستغرام.",
 conBtn:"راسلينا على واتساب",city:"القاهرة، مصر",
 steps:[["اختاري","احفظي رقم الفستان الذي أعجبك، فهو مكتوب على كل فستان."],["راسلينا","أرسليه لنا على واتساب مع موعد مناسبتك وأي سؤال."],["نلتقي","نردّ عليكِ شخصياً ونرتّب زيارتك لصالة العرض."]],
 pages:{
  wedding:["المجموعة","فساتين الزفاف","فساتين لليوم الأهم: دانتيل وكريستال وخطوط طويلة مدروسة."],
  engagement:["المجموعة","فساتين الخطوبة","ألوان وكريستال وحضور لليلة الخطوبة."],
  evening:["المجموعة","فساتين السهرة","فساتين كورسيه قصيرة من الدانتيل، مصمّمة للسهرة."],
  lace:["أتيليه الدانتيل","الدانتيل","ثمانية أنواع من الدانتيل، من بعيد ومن قريب. اضغطي على أي نوع لتشاهديه عن قرب."],
  design:["صمّمي فستانك","صمّمي فستانك","اختاري القصّة والكمّ والظهر، ونحن نجمعها في فستان واحد."],
  appointments:["المواعيد","ابدئي برسالة.","زيارة خاصة للمعرض، بالموعد الذي يناسبك."]
 },
 silhouette:"القصّة",all:"الكل",gowns:function(n){return n+" فستان";},
 clear:"إلغاء",empty:"لا توجد فساتين بهذه القصّة حالياً.",
 ask:"اسألي عن هذا الفستان",askText:function(id,t){return "مرحباً أثينا، أودّ الاستفسار عن الفستان "+id+" ("+t+").";},
 lookbook:"اطلبي الكتالوج الكامل",lookbookText:"مرحباً أثينا، أودّ الحصول على الكتالوج الكامل.",
 close:"إغلاق",prev:"السابق",next:"التالي",
 laceKind:"دانتيل فرنسي",laceSize:"القطعة 3 م × 1.5 م",far:"من بعيد",near:"من قريب",laceAsk:"اسألي عن هذا الدانتيل",
 laceAskText:function(t){return "مرحباً أثينا، أودّ الاستفسار عن الدانتيل "+t+".";},
 sheets:{sil:["القصّات","أربع عشرة قصّة، من قصّة A إلى القصير."],sleeve:["الأكمام","أربعون تصميماً للأكمام على لوحتين."],back:["الظهر","عشرون تصميماً للظهر."],modest:["المحتشم","أربع عشرة قصّة محتشمة للعرائس المحجبات."],sketch:["من دفتر الرسم","كل قطعة تبدأ على الورق."]},
 designAsk:"صمّمي فستانك معنا",designAskText:"مرحباً أثينا، أودّ تصميم فستان: القصّة رقم __، الكمّ رقم __، الظهر رقم __.",
 footer:"أزياء زفاف فاخرة · القاهرة · © 2026 ATHENA",waLabel:"واتساب أثينا",
 meta:{home:"ATHENA Luxury Bridal",wedding:"فساتين الزفاف · ATHENA",engagement:"فساتين الخطوبة · ATHENA",evening:"فساتين السهرة · ATHENA",lace:"الدانتيل · ATHENA",design:"صمّمي فستانك · ATHENA",appointments:"المواعيد · ATHENA"}
}};

var PAGES=["home","wedding","engagement","evening","lace","design","appointments"];
var HREF={home:"index.html",wedding:"wedding.html",engagement:"engagement.html",evening:"evening.html",lace:"lace.html",design:"design.html",appointments:"appointments.html"};
var STYLES=["Ball gown","A-line","Mermaid","Cape","Long sleeve","Off-shoulder","Strapless","Short"];

function getLang(){
 try{var q=new URLSearchParams(location.search).get("lang");if(q==="ar"||q==="en"){localStorage.setItem("athena-lang",q);return q;}
 var s=localStorage.getItem("athena-lang");if(s==="ar"||s==="en")return s;}catch(e){}
 return "en";
}
var lang=getLang(),L=T[lang],page=document.body.getAttribute("data-page")||"home";
var filter=null;

function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function wa(text){return WA+"?text="+encodeURIComponent(text);}
function $(id){return document.getElementById(id);}
var WA_ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3z"/></svg>';

function header(){
 var links=PAGES.map(function(p){return '<a href="'+HREF[p]+'"'+(p===page?' class="on" aria-current="page"':'')+'>'+esc(L.nav[p])+'</a>';}).join("");
 return '<header class="hdr"><div class="wrap bar">'+
  '<a class="brand" href="index.html" aria-label="ATHENA"><img src="'+D.hero.mark+'" alt="" width="89" height="34"><span class="ltr">ATHENA</span></a>'+
  '<nav class="nav" aria-label="Main">'+links+'</nav>'+
  '<div class="hdr-actions"><button class="lang" type="button" id="langBtn" aria-label="'+esc(L.langLabel)+'">'+esc(L.langBtn)+'</button>'+
  '<button class="burger" type="button" id="burger" aria-label="'+esc(L.menu)+'" aria-expanded="false"><b></b><b></b><b></b></button></div></div>'+
  '<div class="drawer" id="drawer">'+links+'</div></header>';
}
function footer(){
 var links=PAGES.map(function(p){return '<a href="'+HREF[p]+'">'+esc(L.nav[p])+'</a>';}).join("");
 return '<footer class="ftr"><div class="wrap"><img src="'+D.hero.lockup+'" alt="ATHENA · Crafted for the once-in-a-lifetime" width="195" height="110" loading="lazy">'+
  '<nav aria-label="Footer">'+links+'</nav>'+
  '<p><a href="'+IG+'" target="_blank" rel="noopener" class="ltr">@athenaweddingcairo</a></p><small>'+esc(L.footer)+'</small></div></footer>'+
  '<a class="wa" href="'+wa(lang==="ar"?"مرحباً أثينا":"Hello ATHENA")+'" target="_blank" rel="noopener" aria-label="'+esc(L.waLabel)+'">'+WA_ICON+'</a>';
}
function phead(p){var x=L.pages[p];return '<section class="phead"><div class="wrap"><p class="eyebrow">'+esc(x[0])+'</p><h1>'+esc(x[1])+'</h1><div class="rule"><i></i></div><p>'+esc(x[2])+'</p></div></section>';}
function contactSec(){
 return '<section class="sec dark contact" id="contact"><div class="wrap fade"><p class="eyebrow">'+esc(L.conEyebrow)+'</p><h2>'+esc(L.conTitle)+'</h2><p class="lead" style="margin-inline:auto">'+esc(L.conBody)+'</p>'+
  '<div class="cta"><a class="btn btn-gold" href="'+wa(lang==="ar"?"مرحباً أثينا":"Hello ATHENA")+'" target="_blank" rel="noopener">'+esc(L.conBtn)+'</a></div>'+
  '<a class="ig ltr" href="'+IG+'" target="_blank" rel="noopener">Instagram · @athenaweddingcairo</a><p class="city">'+esc(L.city)+'</p></div></section>';
}

/* ---------- pages ---------- */
function home(){
 var g=function(id){for(var i=0;i<D.gowns.length;i++)if(D.gowns[i].id===id)return D.gowns[i].img;};
 var tiles=[["wedding",g("W08")],["engagement",g("No. 28")],["evening",g("A01")],["lace",D.laces[0].far],["design",D.sheets.sleeve1]];
 var th=tiles.map(function(t){var x=L.tiles[t[0]];return '<a class="tile fade" href="'+HREF[t[0]]+'"><img src="'+t[1]+'" alt="'+esc(x[0])+'" loading="lazy"><div class="t"><b>'+esc(x[0])+'</b><span>'+esc(x[1])+'</span><br><em>'+esc(L.explore)+'</em></div></a>';}).join("");
 var br=D.brides.map(function(s,i){return '<figure data-i="'+i+'"><img src="'+s+'" alt="'+esc(L.bridesEyebrow)+'" loading="lazy"></figure>';}).join("");
 return '<section class="hero"><div class="ph"><img src="a-w1-563VUASV.jpg" alt="ATHENA Luxury Bridal" fetchpriority="high"></div><div class="in">'+
  '<p class="eyebrow">'+esc(L.eyebrow)+'</p><h1 class="ltr">ATHENA</h1><div class="rule"><i></i></div><p class="tag">'+esc(L.tag)+'</p><p class="note">'+esc(L.heroNote)+'</p>'+
  '<div class="cta"><a class="btn btn-gold" href="#collections">'+esc(L.ctaCollections)+'</a><a class="btn btn-line" href="'+wa(lang==="ar"?"مرحباً أثينا":"Hello ATHENA")+'" target="_blank" rel="noopener">'+esc(L.ctaWa)+'</a></div></div></section>'+
  '<section class="sec center"><div class="wrap fade"><p class="eyebrow">'+esc(L.houseEyebrow)+'</p><h2>'+esc(L.houseTitle)+'</h2><p class="lead">'+esc(L.houseBody)+'</p><p class="quote">'+esc(L.houseQuote)+'</p></div></section>'+
  '<section class="sec alt" id="collections"><div class="wrap"><div class="center fade"><p class="eyebrow">'+esc(L.colEyebrow)+'</p><h2>'+esc(L.colTitle)+'</h2></div><div class="tiles">'+th+'</div></div></section>'+
  '<section class="sec"><div class="wrap"><div class="center fade"><p class="eyebrow">'+esc(L.bridesEyebrow)+'</p><h2>'+esc(L.bridesTitle)+'</h2></div><div class="strip" id="brides">'+br+'</div></div></section>'+
  '<section class="sec dark center"><div class="wrap fade"><p class="eyebrow">'+esc(L.fabEyebrow)+'</p><h2>'+esc(L.fabTitle)+'</h2><p class="lead">'+esc(L.fabBody)+'</p><div class="chips ltr">'+
  ["Duchess Satin","Silk Chiffon","Embroidered Tulle","Sequin Tulle","Crystal Beadwork"].map(function(f){return '<span>'+f+'</span>';}).join("")+'</div></div></section>'+contactSec();
}
function collection(cat){
 return phead(cat)+'<section class="sec" style="padding-top:34px"><div class="wrap"><div id="filters" class="filters" role="toolbar" aria-label="'+esc(L.silhouette)+'"></div><p class="count" id="count"></p><div class="grid" id="grid"></div>'+
  '<div class="cta" style="margin-top:40px"><a class="btn btn-line" style="color:var(--ink)" href="'+wa(L.lookbookText)+'" target="_blank" rel="noopener">'+esc(L.lookbook)+'</a></div></div></section>'+
  (cat==="wedding"?'<section class="sec alt"><div class="wrap"><div class="center"><p class="eyebrow">'+esc(L.bridesEyebrow)+'</p><h2>'+esc(L.bridesTitle)+'</h2></div><div class="strip" id="brides">'+D.brides.map(function(s,i){return '<figure data-i="'+i+'"><img src="'+s+'" alt="'+esc(L.bridesEyebrow)+'" loading="lazy"></figure>';}).join("")+'</div></div></section>'+'<section class="sec"><div class="wrap"><div class="center"><p class="eyebrow">'+esc(L.detEyebrow)+'</p><h2>'+esc(L.detTitle)+'</h2><p class="lead">'+esc(L.detBody)+'</p></div><figure class="detail"><img src="a-band-detail.jpg" alt="'+esc(L.detEyebrow)+'" loading="lazy"></figure></div></section>':'')+contactSec();
}
function lacePage(){
 var h=D.laces.map(function(l,i){return '<button class="lace" type="button" data-i="'+i+'"><div class="pair"><img src="'+l.far+'" alt="'+esc(l.title)+' · '+esc(L.far)+'" loading="lazy"><img src="'+l.close+'" alt="'+esc(l.title)+' · '+esc(L.near)+'" loading="lazy"></div><div class="cap"><div class="k">'+esc(L.laceKind)+'</div><div class="nm ltr">'+esc(l.title)+'</div><div class="sz">'+esc(L.laceSize)+'</div></div></button>';}).join("");
 return phead("lace")+'<section class="sec" style="padding-top:40px"><div class="wrap"><div class="lace-grid">'+h+'</div></div></section>'+contactSec();
}
function designPage(){
 var s=D.sheets,S=L.sheets;
 function sh(id,k,imgs){return '<div class="sheet fade" id="'+id+'"><p class="eyebrow">'+String(Object.keys(S).indexOf(k)+1).padStart(2,"0")+'</p><h3>'+esc(S[k][0])+'</h3><p>'+esc(S[k][1])+'</p><div class="imgs'+(imgs.length>1?" two":"")+'">'+imgs.map(function(x){return '<img src="'+x+'" alt="'+esc(S[k][0])+'" loading="lazy" data-zoom>';}).join("")+'</div></div>';}
 var jump=["sil","sleeve","back","modest","sketch"].map(function(k){return '<a href="#'+k+'">'+esc(S[k][0])+'</a>';}).join("");
 return phead("design").replace('</p></div></section>','</p><div class="jump">'+jump+'</div></div></section>')+
  '<section class="sec"><div class="wrap">'+sh("sil","sil",[s.sil])+sh("sleeve","sleeve",[s.sleeve1,s.sleeve2])+sh("back","back",[s.back])+sh("modest","modest",[s.modest])+sh("sketch","sketch",[s.sketch])+
  '<div class="cta"><a class="btn btn-gold" href="'+wa(L.designAskText)+'" target="_blank" rel="noopener">'+esc(L.designAsk)+'</a></div></div></section>'+contactSec();
}
function apptPage(){
 var st=L.steps.map(function(x,i){return '<div><b>'+["I","II","III"][i]+'</b><strong style="display:block;color:#f1e6cf;font-weight:500;margin-bottom:4px">'+esc(x[0])+'</strong><span>'+esc(x[1])+'</span></div>';}).join("");
 return phead("appointments")+'<section class="sec dark contact" style="padding-top:20px"><div class="wrap"><p class="lead" style="margin-inline:auto">'+esc(L.conBody)+'</p><div class="steps">'+st+'</div>'+
  '<div class="cta" style="margin-top:34px"><a class="btn btn-gold" href="'+wa(lang==="ar"?"مرحباً أثينا":"Hello ATHENA")+'" target="_blank" rel="noopener">'+esc(L.conBtn)+'</a></div>'+
  '<a class="ig ltr" href="'+IG+'" target="_blank" rel="noopener">Instagram · @athenaweddingcairo</a><p class="city">'+esc(L.city)+'</p></div></section>';
}

/* ---------- collection grid ---------- */
var list=[],shown=[];
function renderGrid(){
 shown=list.filter(function(g){return !filter||g.styles.indexOf(filter)>-1;});
 $("count").textContent=L.gowns(shown.length);
 $("grid").innerHTML=shown.length?shown.map(function(g,i){return '<button class="card" type="button" data-i="'+i+'"><div class="ph"><img src="'+g.img+'" alt="'+esc(g.title)+'" loading="lazy"></div><div class="cap ltr" style="text-align:left"><div class="no">'+esc(g.id)+'</div><div class="nm">'+esc(g.title)+'</div><div class="cl">'+esc(g.color)+'</div></div></button>';}).join(""):'<p>'+esc(L.empty)+'</p>';
 var f='<button class="chip'+(filter?"":" on")+'" type="button" data-s="">'+esc(L.all)+'</button>'+STYLES.filter(function(s){return list.some(function(g){return g.styles.indexOf(s)>-1;});}).map(function(s){return '<button class="chip ltr'+(filter===s?" on":"")+'" type="button" data-s="'+esc(s)+'">'+esc(s)+'</button>';}).join("");
 $("filters").innerHTML=f;
}

/* ---------- lightbox ---------- */
var lb,lbItems=[],lbIdx=0,lbKind="gown",lastFocus=null;
function buildLB(){
 lb=document.createElement("div");lb.className="lb";lb.setAttribute("role","dialog");lb.setAttribute("aria-modal","true");
 lb.innerHTML='<div class="top"><span class="ct" id="lbCt"></span><button class="x" type="button" id="lbX" aria-label="'+esc(L.close)+'">&times;</button></div><div class="stage" id="lbStage"></div><div class="bot" id="lbBot"></div>';
 document.body.appendChild(lb);
 $("lbX").onclick=closeLB;
 lb.addEventListener("click",function(e){if(e.target===lb||e.target.id==="lbStage")closeLB();});
 var x0=null;lb.addEventListener("touchstart",function(e){x0=e.touches[0].clientX;},{passive:true});
 lb.addEventListener("touchend",function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50){var fwd=dx<0;if(lang==="ar")fwd=!fwd;step(fwd?1:-1);}x0=null;});
 document.addEventListener("keydown",function(e){if(!lb.classList.contains("open"))return;if(e.key==="Escape")closeLB();var r=lang==="ar"?-1:1;if(e.key==="ArrowRight")step(r);if(e.key==="ArrowLeft")step(-r);});
}
function openLB(items,i,kind){lastFocus=document.activeElement;lbItems=items;lbIdx=i;lbKind=kind;drawLB();lb.classList.add("open");document.body.classList.add("lock");$("lbX").focus();}
function closeLB(){lb.classList.remove("open");document.body.classList.remove("lock");if(lastFocus)lastFocus.focus();}
function step(d){if(lbItems.length<2)return;lbIdx=(lbIdx+d+lbItems.length)%lbItems.length;drawLB();}
function drawLB(){
 var it=lbItems[lbIdx],st=$("lbStage"),bot=$("lbBot");
 $("lbCt").textContent=(lbIdx+1)+" / "+lbItems.length;
 var nav=lbItems.length>1?'<button class="nv pv" type="button" aria-label="'+esc(L.prev)+'">&#8249;</button><button class="nv nx" type="button" aria-label="'+esc(L.next)+'">&#8250;</button>':"";
 if(lbKind==="lace"){
  st.className="stage pair";
  st.innerHTML=nav+'<figure><img src="'+it.far+'" alt="'+esc(it.title)+'"><figcaption>'+esc(L.far)+'</figcaption></figure><figure><img src="'+it.close+'" alt="'+esc(it.title)+'"><figcaption>'+esc(L.near)+'</figcaption></figure>';
  bot.innerHTML='<div class="no">'+esc(L.laceKind)+'</div><div class="nm ltr">'+esc(it.title)+'</div><div class="cl">'+esc(L.laceSize)+'</div><a class="btn btn-gold" href="'+wa(L.laceAskText(it.title))+'" target="_blank" rel="noopener">'+esc(L.laceAsk)+'</a>';
 }else if(lbKind==="img"){
  st.className="stage";st.innerHTML=nav+'<img src="'+it.src+'" alt="'+esc(it.alt||"ATHENA")+'">';bot.innerHTML="";
 }else{
  st.className="stage";st.innerHTML=nav+'<img src="'+it.img+'" alt="'+esc(it.title)+'">';
  bot.innerHTML='<div class="ltr"><div class="no">'+esc(it.id)+'</div><div class="nm">'+esc(it.title)+'</div><div class="cl">'+esc(it.color)+' · '+esc(it.styles.join(" · "))+'</div></div><a class="btn btn-gold" href="'+wa(L.askText(it.id,it.title))+'" target="_blank" rel="noopener">'+esc(L.ask)+'</a>';
 }
 var p=st.querySelector(".pv"),n=st.querySelector(".nx");if(p){p.onclick=function(e){e.stopPropagation();step(-1);};n.onclick=function(e){e.stopPropagation();step(1);};}
}

/* ---------- boot ---------- */
function setMeta(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
 document.title=L.meta[page]||"ATHENA Luxury Bridal";
}
function boot(){
 setMeta();
 var main;
 if(page==="home")main=home();
 else if(page==="lace")main=lacePage();
 else if(page==="design")main=designPage();
 else if(page==="appointments")main=apptPage();
 else main=collection(page);
 document.body.innerHTML=header()+'<main id="main">'+main+'</main>'+footer(); document.body.style.background="";
 buildLB();
 $("langBtn").onclick=function(){var n=lang==="ar"?"en":"ar";try{localStorage.setItem("athena-lang",n);}catch(e){}var u=new URL(location.href);u.searchParams.delete("lang");location.replace(u.pathname+u.search+u.hash);};
 $("burger").onclick=function(){var d=$("drawer"),o=d.classList.toggle("open");this.setAttribute("aria-expanded",o);};
 if(["wedding","engagement","evening"].indexOf(page)>-1){
  list=D.gowns.filter(function(g){return g.cat===page;});renderGrid();
  $("grid").addEventListener("click",function(e){var c=e.target.closest(".card");if(c)openLB(shown,+c.getAttribute("data-i"),"gown");});
  $("filters").addEventListener("click",function(e){var c=e.target.closest(".chip");if(!c)return;filter=c.getAttribute("data-s")||null;renderGrid();});
 }
 if(page==="lace")document.querySelector(".lace-grid").addEventListener("click",function(e){var c=e.target.closest(".lace");if(c)openLB(D.laces,+c.getAttribute("data-i"),"lace");});
 var br=$("brides");if(br){var bi=D.brides.map(function(s){return{src:s,alt:L.bridesEyebrow};});br.addEventListener("click",function(e){var f=e.target.closest("figure");if(f)openLB(bi,+f.getAttribute("data-i"),"img");});}
 if(page==="design"){var z=[].slice.call(document.querySelectorAll("[data-zoom]")),zi=z.map(function(x){return{src:x.getAttribute("src"),alt:x.alt};});z.forEach(function(x,i){x.onclick=function(){openLB(zi,i,"img");};});}
 var fades=document.querySelectorAll(".fade");
 if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target);}});},{rootMargin:"0px 0px -8% 0px"});fades.forEach(function(f){io.observe(f);});}
 else fades.forEach(function(f){f.classList.add("in");});
 setTimeout(function(){fades.forEach(function(f){if(f.getBoundingClientRect().top<innerHeight)f.classList.add("in");});},1200);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
