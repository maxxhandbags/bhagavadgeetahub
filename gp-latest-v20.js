/* Guru Prasad latest-issue banner. Shows newest issue on top of the front page.
   To add a new issue, upload 4 files named: guruprasad-YYYY-MM.html, Guru-Prasad-YYYY-MM-Hindi.pdf, gp-cover-YYYY-MM.jpg (no code change). */
(function(){
var MN=["January","February","March","April","May","June","July","August","September","October","November","December"];
function pad(n){return n<10?"0"+n:""+n}
function mk(y,m){return {y:y,m:m,key:y+"-"+pad(m),name:MN[m-1]+" "+y,html:"guruprasad-"+y+"-"+pad(m)+".html",pdf:"Guru-Prasad-"+y+"-"+pad(m)+"-Hindi.pdf",cover:"gp-cover-"+y+"-"+pad(m)+".jpg"}}
var known=[mk(2026,11),mk(2026,12)];
var oct={name:"October 2026",html:"guruprasad.html",pdf:"Guru-Prasad-Oct-2026-Hindi.pdf"};
var now=new Date(),cy=now.getFullYear(),cm=now.getMonth()+1,probe=[];
for(var y=2026,m=11;y*12+m<=cy*12+cm+1&&probe.length<60;){ if(!(y===2026&&m<=12)) probe.push(mk(y,m)); m++; if(m>12){m=1;y++} }
function exists(i){return fetch(i.html,{method:"HEAD",cache:"no-cache"}).then(function(r){return r.ok}).catch(function(){return false})}
function render(issues){
 if(document.getElementById("gp-latest"))return;
 issues.sort(function(a,b){return b.key<a.key?-1:1});
 var L=issues[0],older=issues.slice(1);
 var st=document.createElement("style");
 st.textContent="#gp-latest{max-width:1100px;margin:22px auto;padding:0 14px;font-family:Georgia,serif}#gp-latest .gpb{position:relative;overflow:hidden;border-radius:22px;padding:22px 18px;background:linear-gradient(120deg,#ff5e98 0%,#ff9a3c 45%,#ffd23f 100%);box-shadow:0 10px 30px #e0457b55;color:#4a1330;display:flex;gap:20px;align-items:center;flex-wrap:wrap;justify-content:center}#gp-latest .gpb:before{content:'\\0950';position:absolute;right:-10px;top:-40px;font-size:230px;color:#ffffff30;line-height:1;pointer-events:none}#gp-latest .gpc{width:min(46vw,200px);flex:0 0 auto;border-radius:12px;border:4px solid #fff;box-shadow:0 8px 20px #0003;display:block;background:#fff}#gp-latest .gpt{flex:1 1 260px;min-width:0;text-align:center;position:relative}#gp-latest .gpn{display:inline-block;background:#fff;color:#d6246e;font:900 13px system-ui,sans-serif;letter-spacing:1.5px;padding:5px 14px;border-radius:99px;box-shadow:0 3px 8px #0002}#gp-latest h2{margin:10px 0 4px;font-size:clamp(25px,6.5vw,40px);line-height:1.15;color:#3b0d2a;text-shadow:0 2px 0 #fff8}#gp-latest p{margin:4px 0 12px;font:600 15px/1.5 system-ui,sans-serif;color:#5a1d3b}#gp-latest .gpa{display:inline-block;margin:5px;padding:13px 22px;border-radius:99px;background:#fff;color:#c2185b;text-decoration:none;font:800 16px system-ui,sans-serif;box-shadow:0 5px 14px #0003;border:2px solid #fff}#gp-latest .gpa.p{background:#b4136a;color:#fff}#gp-latest .gpo{text-align:center;margin-top:10px;font:600 14px system-ui,sans-serif;color:#7d6272}#gp-latest .gpo a{color:#b4457a;font-weight:800;margin:0 6px;white-space:nowrap}";
 document.head.appendChild(st);
 var sec=document.createElement("section");sec.id="gp-latest";
 var h='<div class="gpb"><img class="gpc" src="'+L.cover+'" alt="Guru Prasad '+L.name+' cover" onerror="this.style.display=\'none\'"><div class="gpt"><span class="gpn">&#10024; NEW ISSUE &#10024;</span><h2>Guru Prasad &middot; '+L.name+'</h2><p>Monthly magazine of Geeta Ashram, Delhi Cantt<br>Now with a full English translation</p><a class="gpa p" href="'+L.html+'">&#128214; Read in English</a><a class="gpa" href="'+L.pdf+'" target="_blank" rel="noopener">&#128196; Hindi PDF (original)</a></div></div>';
 h+='<div class="gpo">Earlier issues: ';
 older.forEach(function(o){h+='<a href="'+o.html+'">'+o.name+'</a>'});
 h+='<a href="'+oct.html+'">'+oct.name+'</a></div>';
 sec.innerHTML=h;
 var anchor=document.getElementById("bgh-news")||document.querySelector(".tiles");
 if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(sec,anchor);
 else{var hd=document.querySelector("header");if(hd&&hd.parentNode)hd.parentNode.insertBefore(sec,hd.nextSibling);else document.body.insertBefore(sec,document.body.firstChild)}
}
function go(){
 Promise.all(probe.map(function(i){return exists(i).then(function(ok){return ok?i:null})})).then(function(r){
  render(known.concat(r.filter(Boolean)));
 }).catch(function(){render(known)});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();
/* Small Share buttons under each banner */
(function(){
var SITE="https://bhagavadgeetahub.org/";
var map=[["gp-latest",null],["gjd-reg","gjd-register.html"],["bgh-news","#bgh-news"],["gpshop","books.html"],["gpbook","geeta-listen.html"],["gpchal","https://youtu.be/v9vYkb1CmbE"],["gpaud","geeta-audiobook.html"],["gpshm","https://youtube.com/@geetadhamshmirog"],["audiobook","audiobook.html"],["gallery","gurudev-album.html"],["listen","geeta-listen.html"]];
function css(){if(document.getElementById("bgh-sharecss"))return;var s=document.createElement("style");s.id="bgh-sharecss";s.textContent=".bgh-sh{text-align:center;margin:8px 0 4px}.bgh-sh button{font:800 13px system-ui,sans-serif;padding:7px 16px;border-radius:99px;border:2px solid #f4a6c6;background:#fff;color:#b4457a;cursor:pointer}.bgh-sh button:active{background:#ffe9f1}";document.head.appendChild(s)}
function title(el){var h=el.querySelector("h2,h3,.t");return h?h.textContent.replace(/\s+/g," ").trim():"Bhagavad Geeta Hub"}
function url(el,id,t){if(id==="gp-latest"){var a=el.querySelector("a.gpa.p");if(a)return SITE+a.getAttribute("href")}if(!t)return SITE;if(/^https?:/.test(t))return t;if(t.charAt(0)==="#")return SITE+t;return SITE+t}
function share(el,id,t){var u=url(el,id,t),t=title(el)+" - Bhagavad Geeta Hub",x=t+"\n"+u;
 if(navigator.share){navigator.share({title:t,text:t,url:u}).catch(function(){})}
 else window.open("https://wa.me/?text="+encodeURIComponent(x),"_blank")}
function add(){css();var oc=document.getElementById("gpcards");if(oc&&oc.parentNode)oc.parentNode.removeChild(oc);map.forEach(function(m){var id=m[0],el=document.getElementById(id);if(!el||el.querySelector(".bgh-sh"))return;
 var d=document.createElement("div");d.className="bgh-sh";var b=document.createElement("button");b.type="button";b.innerHTML="&#128228; Share";b.onclick=function(){share(el,id,m[1])};d.appendChild(b);
 if(id==="gp-latest"){el.appendChild(d)}else el.appendChild(d)})}
var n=0,iv=setInterval(function(){add();if(++n>12)clearInterval(iv)},700);
window.addEventListener("load",function(){setTimeout(add,500)});
})();
/* Gurudev Janmotsav 2027 registration banner, just under the Guru Prasad banner */
(function(){
function add(){if(document.getElementById("gjd-reg"))return;
 var g=document.getElementById("gp-latest");if(!g||!g.parentNode)return;
 var end=new Date(2027,2,24);if(new Date()>=end)return;
 var s=document.createElement("section");s.id="gjd-reg";s.style.cssText="max-width:1100px;margin:14px auto;padding:0 14px;font-family:Georgia,serif";
 s.innerHTML='<div style="border-radius:20px;padding:20px 16px;text-align:center;background:linear-gradient(160deg,#1c2a6b,#3a1f7a 55%,#b4457a);border:3px solid #ffd23f;box-shadow:0 8px 24px #3a1f7a55"><div style="display:inline-block;background:#ffd23f;color:#3b1200;font:800 12px system-ui,sans-serif;letter-spacing:.12em;padding:6px 14px;border-radius:99px">&#10024; REGISTRATION OPEN &middot; पंजीकरण शुरू &#10024;</div><div style="font:800 clamp(24px,6.5vw,36px)/1.2 Georgia,serif;color:#ffd23f;margin:8px 0 2px">Gurudev Janmotsav 2027</div><div style="font:800 clamp(20px,5.5vw,30px)/1.3 system-ui,sans-serif;color:#ffd23f;margin:0 0 4px">गुरुदेव जन्मोत्सव 2027</div><div style="font:700 15px/1.5 system-ui,sans-serif;color:#fff">20&ndash;23 March 2027 &middot; Geeta Dham, Tinwari, Jodhpur</div><div style="font:700 15px/1.5 system-ui,sans-serif;color:#fff">20&ndash;23 मार्च 2027 &middot; गीता धाम, तिंवरी, जोधपुर</div><div style="margin:10px 0 4px"><a href="gjd-register.html?lang=en" style="display:inline-block;margin:6px 4px;padding:14px 24px;border-radius:99px;font:800 17px system-ui,sans-serif;text-decoration:none;border:3px solid #ffd23f;box-shadow:0 6px 18px #0005;background:#fff;color:#7a1a52">&#128221; Register Now (English)</a><a href="gjd-register.html?lang=hi" style="display:inline-block;margin:6px 4px;padding:14px 24px;border-radius:99px;font:800 17px system-ui,sans-serif;text-decoration:none;border:3px solid #ffd23f;box-shadow:0 6px 18px #0005;background:#ffd23f;color:#3b1200">&#128221; अभी पंजीकरण करें (हिन्दी)</a></div><div style="font:600 13px system-ui,sans-serif;color:#ffe9f2">Details / विवरण: <a href="guruprasad-2026-12.html" style="color:#ffe08a">Guru Prasad, December 2026</a></div></div>';
 g.parentNode.insertBefore(s,g.nextSibling)}
var n=0,iv=setInterval(function(){add();if(++n>14)clearInterval(iv)},600);
window.addEventListener("load",function(){setTimeout(add,400)});
})();
/* Name fix: always "Shree 108 Swami Harihar Ji Maharaj" */
(function(){
var RE=/\b1008\b/g;
function fix(root){
 try{
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,L=[];
  while(n=w.nextNode()){if(n.nodeValue&&n.nodeValue.indexOf("1008")>-1)L.push(n)}
  L.forEach(function(t){t.nodeValue=t.nodeValue.replace(RE,"108")});
  (root.querySelectorAll?root.querySelectorAll("[alt],[title],[aria-label]"):[]).forEach(function(e){["alt","title","aria-label"].forEach(function(a){var v=e.getAttribute(a);if(v&&v.indexOf("1008")>-1)e.setAttribute(a,v.replace(RE,"108"))})});
 }catch(x){}
}
function all(){fix(document.body);document.title=document.title.replace(RE,"108");
 document.querySelectorAll("meta[content]").forEach(function(m){var v=m.getAttribute("content");if(v&&v.indexOf("1008")>-1)m.setAttribute("content",v.replace(RE,"108"))})}
var n=0,iv=setInterval(function(){all();if(++n>20)clearInterval(iv)},700);
window.addEventListener("load",function(){setTimeout(all,300)});
})();
/* Gurudev 2027 calendar, newest item, on top of the front page (below the photos) */
(function(){
var MSGE="Jai Shri Krishna &middot; Jai Gurudev &#128591;<br>Happy New Year 2027. Here is Gurudev's 2027 calendar &mdash; His Holiness Shree 108 Swami Harihar Ji Maharaj, with Bhagavad Geeta verses for every month. You can print it at home, 8x10 landscape, one month per page.";
var B="https://bhagavadgeetahub.org/";
var L={en:{page:"gurudev-calendar-2027.html",img:"gcal27k-01.jpg",pdf:"Gurudev-Calendar-2027-Ready%20%281%29.pdf",title:"English Calendar",all:"&#128197; See all 12 months",pr:"&#128424; Print",sv:"&#128190; Save PDF",sh:"&#128228; Share English calendar",t:"Gurudev 2027 Calendar - Bhagavad Geeta Hub"},
hi:{page:"gurudev-calendar-2027-hindi.html",img:"hcal27-01.jpg",pdf:"Gurudev-Calendar-2027-Hindi-Print.pdf",title:"&#2361;&#2367;&#2344;&#2381;&#2342;&#2368; &#2325;&#2376;&#2354;&#2375;&#2306;&#2337;&#2352; (Hindi)",all:"&#128197; See all 12 months / &#2360;&#2349;&#2368; 12 &#2350;&#2361;&#2368;&#2344;&#2375;",pr:"&#128424; Print / &#2346;&#2381;&#2352;&#2367;&#2306;&#2335;",sv:"&#128190; Save PDF / PDF &#2360;&#2361;&#2375;&#2332;&#2375;&#2306;",sh:"&#128228; Share / &#2360;&#2366;&#2333;&#2366; &#2325;&#2352;&#2375;&#2306;",t:"&#2327;&#2369;&#2352;&#2369;&#2342;&#2375;&#2357; &#2325;&#2376;&#2354;&#2375;&#2306;&#2337;&#2352; 2027 (&#2361;&#2367;&#2306;&#2342;&#2368;)"}};
function card(k,b){var c=L[k];return '<div style="flex:1 1 320px;max-width:520px;background:#00000026;border-radius:16px;padding:14px 10px"><div style="font:800 22px Georgia,serif;color:#ffd88a;margin-bottom:8px">'+c.title+'</div><a href="'+c.page+'"><img src="'+c.img+'" alt="'+c.title.replace(/&#\d+;/g,"")+'" style="width:100%;height:auto;border-radius:12px;border:3px solid #ffd88a;box-shadow:0 8px 22px #0006"></a><div style="margin-top:10px"><a href="'+c.page+'" style="'+b+'background:#ffd88a;color:#3a1f0d;border-color:#ffd88a">'+c.all+'</a></div><div><a href="'+c.page+'#print" style="'+b+'background:#fff;color:#c2185b">'+c.pr+'</a><a href="'+c.pdf+'" download style="'+b+'background:#fff;color:#c2185b">'+c.sv+'</a></div><div><button type="button" data-k="'+k+'" class="gcal27s" style="'+b+'background:#c2185b;color:#fff">'+c.sh+'</button></div></div>'}
function add(){if(document.getElementById("gcal27"))return;
 var a=document.getElementById("memories")||document.getElementById("gp-latest")||document.getElementById("bgh-news")||document.querySelector(".tiles");
 if(!a||!a.parentNode)return;
 var s=document.createElement("section");s.id="gcal27";s.style.cssText="max-width:1100px;margin:22px auto;padding:0 14px;font-family:Georgia,serif";
 var b="display:inline-block;margin:5px;padding:12px 18px;border-radius:99px;border:2px solid #fff;font:800 15px system-ui,sans-serif;text-decoration:none;cursor:pointer;";
 s.innerHTML='<div style="border-radius:22px;padding:20px 12px;background:linear-gradient(150deg,#3a1f0d,#7a3a12 55%,#c2185b);box-shadow:0 10px 28px #7a3a1255;text-align:center;color:#fff"><div style="display:inline-block;background:#ffd88a;color:#3a1f0d;font:900 12px system-ui,sans-serif;letter-spacing:.12em;padding:6px 14px;border-radius:99px">&#127881; HAPPY NEW YEAR 2027 &#127881;</div><div style="font:800 clamp(25px,7vw,38px)/1.2 Georgia,serif;color:#ffd88a;margin:8px 0">Gurudev 2027 Calendar</div><p style="max-width:680px;margin:0 auto 14px;font:600 16px/1.6 Georgia,serif;color:#fff4e6">'+MSGE+'</p><div style="display:flex;flex-wrap:wrap;gap:14px;justify-content:center">'+card("en",b)+card("hi",b)+'</div></div>';
 a.parentNode.insertBefore(s,a);
 var bs=s.querySelectorAll(".gcal27s");for(var i=0;i<bs.length;i++)bs[i].onclick=function(){var c=L[this.getAttribute("data-k")],u=B+c.page,t=c.t.replace(/&#(\d+);/g,function(m,d){return String.fromCharCode(d)});if(navigator.share)navigator.share({title:t,text:t,url:u}).catch(function(){});else window.open("https://wa.me/?text="+encodeURIComponent(t+"\n"+u),"_blank")}}
var n=0,iv=setInterval(function(){add();if(++n>15)clearInterval(iv)},500);
window.addEventListener("load",function(){setTimeout(add,300)});
})();
;(function(){
var PAGE="suggestion-box.html",URL="https://bhagavadgeetahub.org/"+PAGE+"?v=3";
function add(){if(document.getElementById("bgh-sugg"))return;
 var a=document.getElementById("gcal27")||document.getElementById("memories")||document.getElementById("gp-latest")||document.getElementById("bgh-news")||document.querySelector(".tiles");
 if(!a||!a.parentNode)return;
 var s=document.createElement("section");s.id="bgh-sugg";s.style.cssText="max-width:1100px;margin:22px auto;padding:0 14px;font-family:Georgia,serif";
 var b="display:inline-block;margin:5px;padding:12px 18px;border-radius:99px;border:2px solid #fff;font:800 15px system-ui,sans-serif;text-decoration:none;cursor:pointer;";
 s.innerHTML='<div style="border-radius:22px;padding:20px 14px;background:linear-gradient(150deg,#1c2a6b,#3a1f7a 55%,#b4457a);box-shadow:0 10px 28px #3a1f7a55;text-align:center;color:#fff"><div style="font:800 clamp(25px,7vw,36px)/1.2 Georgia,serif;color:#ffd23f">&#128591; Suggestion Box</div><div style="font:700 18px Georgia,serif;color:#ffe9f2;margin-top:2px">&#2360;&#2369;&#2333;&#2366;&#2357; &#2346;&#2375;&#2335;&#2368;</div><p style="max-width:640px;margin:10px auto 12px;font:600 16px/1.6 Georgia,serif;color:#fff4e6">Your suggestions and appeals for improvement at the Geeta Ashrams, and for the projects and activities of Geeta Dham. Write in English or Hindi.</p><div><a href="'+PAGE+'#ashram" style="'+b+'background:#ffd23f;color:#3b1200;border-color:#ffd23f">Geeta Ashram: Appeal for Improvements</a></div><div><a href="'+PAGE+'#dham" style="'+b+'background:#fff;color:#7a3a12">Geeta Dham: Projects &amp; Activities</a></div><div><a href="https://wa.me/?text=Jai%20Shri%20Krishna.%20Help%20us%20improve%20our%20projects.%20Offering%20your%20suggestion%20is%20a%20form%20of%20service%20to%20Gurudev%20and%20his%20mission.%20Share%20your%20suggestion%20here%3A%0Ahttps%3A%2F%2Fbhagavadgeetahub.org%2Fsuggestion-box.html%3Fv%3D3" target="_blank" rel="noopener" style="'+b+'background:#25D366;color:#fff;border-color:#25D366">&#128172; WhatsApp</a><a href="mailto:?subject=HELP%20US%20IMPROVE%20%7C%20Suggestion%20Box&body=Jai%20Shri%20Krishna.%20Help%20us%20improve%20our%20projects.%20Offering%20your%20suggestion%20is%20a%20form%20of%20service%20to%20Gurudev%20and%20his%20mission.%20Share%20your%20suggestion%20here%3A%0A%0Ahttps%3A%2F%2Fbhagavadgeetahub.org%2Fsuggestion-box.html%3Fv%3D3%0A%0AJai%20Shri%20Krishna%20%C2%B7%20Jai%20Gurudev" style="'+b+'background:#fff;color:#3a1f7a">&#9993; Email</a><button type="button" id="bghsuggs" style="'+b+'background:#b4457a;color:#fff">&#128228; Share / &#2360;&#2366;&#2333;&#2366; &#2325;&#2352;&#2375;&#2306;</button></div></div>';
 a.parentNode.insertBefore(s,a);
 document.getElementById("bghsuggs").onclick=function(){var t="Suggestion Box - Geeta Ashrams and Geeta Dham";if(navigator.share)navigator.share({title:t,text:t,url:URL}).catch(function(){});else window.open("https://wa.me/?text="+encodeURIComponent(t+"\n"+URL),"_blank")}}
var n=0,iv=setInterval(function(){add();if(++n>20)clearInterval(iv)},500);
window.addEventListener("load",function(){setTimeout(add,400)});
})();
