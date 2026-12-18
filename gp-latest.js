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
