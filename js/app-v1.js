(function(){
"use strict";
var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
/* mobile nav */
var burger=$(".burger"),mnav=$(".mnav");
if(burger&&mnav){burger.addEventListener("click",function(){mnav.classList.toggle("open")})}
/* toast */
var toast=document.createElement("div");toast.className="toast";document.body.appendChild(toast);
var toastT=null;
function showToast(msg){toast.textContent=msg;toast.classList.add("show");clearTimeout(toastT);toastT=setTimeout(function(){toast.classList.remove("show")},2400)}
function copyText(txt,msg){
  function done(){showToast(msg||"Copied")}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done,function(){fallback()})}else{fallback()}
  function fallback(){var ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand("copy")}catch(e){}ta.remove();done()}
}
$$("[data-copy]").forEach(function(el){el.addEventListener("click",function(){copyText(el.getAttribute("data-copy"),el.getAttribute("data-copy-msg")||"Copied")})});
/* reveal */
if("IntersectionObserver" in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
  $$(".reveal").forEach(function(el){io.observe(el)});
}else{$$(".reveal").forEach(function(el){el.classList.add("in")})}
/* live Ink block, read only public RPC */
var blockEls=$$("[data-ink-block]");
if(blockEls.length){
  fetch("https://rpc-gel.inkonchain.com",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({jsonrpc:"2.0",id:1,method:"eth_blockNumber",params:[]})})
  .then(function(r){return r.json()})
  .then(function(j){var n=parseInt(j.result,16);if(n>0){blockEls.forEach(function(el){el.textContent=n.toLocaleString("en-US")})}})
  .catch(function(){blockEls.forEach(function(el){el.textContent="syncing"})});
}
/* axis canvas */
var axis=$("#axisCanvas");
if(axis){
  var ctx=axis.getContext("2d"),W=axis.width,H=axis.height,cx=W/2,cy=H/2,t0=performance.now();
  var nodes=[{r:.34,a:2.6,label:"SNIPER CHECK",s:15},{r:.55,a:3.6,label:"POOL AUDIT",s:12},{r:.78,a:5.5,label:"LAUNCH SIM",s:19},{r:.92,a:6.0,label:"HOLDERS",s:11}];
  function draw(now){
    var t=(now-t0)/1000;ctx.clearRect(0,0,W,H);
    var R=Math.min(W,H)*.46;
    ctx.strokeStyle="rgba(255,255,255,.13)";ctx.lineWidth=1;
    [0.3,0.55,0.8,1].forEach(function(f){ctx.beginPath();ctx.arc(cx,cy,R*f,0,Math.PI*2);ctx.stroke()});
    ctx.beginPath();ctx.moveTo(cx,cy-R*1.06);ctx.lineTo(cx,cy+R*1.06);ctx.moveTo(cx-R*1.14,cy);ctx.lineTo(cx+R*1.14,cy);ctx.stroke();
    for(var i=0;i<70;i++){var sx=(Math.sin(i*127.1)*.5+.5)*W,sy=(Math.cos(i*311.7)*.5+.5)*H;ctx.fillStyle="rgba(255,255,255,"+(0.12+0.3*Math.abs(Math.sin(t+i)))+")";ctx.fillRect(sx,sy,2,2)}
    var grad=ctx.createLinearGradient(cx-R,cy+R*.8,cx+R,cy-R*.8);
    grad.addColorStop(0,"#7c3aed");grad.addColorStop(1,"#a3e635");
    ctx.strokeStyle=grad;ctx.lineWidth=5;ctx.lineCap="round";ctx.beginPath();
    for(var k=0;k<=60;k++){var f=k/60;var x=cx-R*1.08+f*R*2.2;var y=cy+R*.82-Math.pow(f,1.35)*R*1.72+Math.sin(f*5+t*.7)*7;k===0?ctx.moveTo(x,y):ctx.lineTo(x,y)}
    ctx.stroke();
    nodes.forEach(function(n,idx){
      var ang=n.a+t*(0.12+idx*0.035);
      var x=cx+Math.cos(ang)*R*n.r,y=cy+Math.sin(ang)*R*n.r*.92;
      ctx.beginPath();ctx.arc(x,y,n.s+Math.sin(t*2+idx)*2,0,Math.PI*2);
      ctx.fillStyle="#0b0916";ctx.fill();ctx.strokeStyle="#a78bfa";ctx.lineWidth=2.5;ctx.stroke();
      ctx.fillStyle="#cfc9ee";ctx.font="600 15px 'Space Mono',monospace";ctx.textAlign="center";
      ctx.fillText(n.label,x,y-n.s-14);
    });
    var pulse=30+Math.sin(t*2.4)*4;
    ctx.beginPath();ctx.arc(cx,cy,pulse,0,Math.PI*2);ctx.fillStyle="#a3e635";ctx.fill();
    ctx.beginPath();ctx.arc(cx,cy,12,0,Math.PI*2);ctx.fillStyle="#07060d";ctx.fill();
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}
/* liquidity map canvas */
var map=$("#mapCanvas");
if(map){
  var mctx=map.getContext("2d"),MW=map.width,MH=map.height,mt0=performance.now();
  var pools=[
    {x:.2,y:.68,r:34,label:"HOOKIT CORE",c:"#a3e635"},
    {x:.42,y:.4,r:52,label:"LAUNCH POOLS",c:"#a78bfa"},
    {x:.66,y:.62,r:42,label:"NFT FLOORS",c:"#7c3aed"},
    {x:.83,y:.3,r:28,label:"STABLE ROUTES",c:"#a3e635"},
    {x:.55,y:.82,r:24,label:"NEW PAIRS",c:"#a78bfa"}
  ];
  function mdraw(now){
    var t=(now-mt0)/1000;mctx.clearRect(0,0,MW,MH);
    mctx.strokeStyle="rgba(255,255,255,.07)";
    for(var gx=0;gx<MW;gx+=64){mctx.beginPath();mctx.moveTo(gx,0);mctx.lineTo(gx,MH);mctx.stroke()}
    for(var gy=0;gy<MH;gy+=64){mctx.beginPath();mctx.moveTo(0,gy);mctx.lineTo(MW,gy);mctx.stroke()}
    pools.forEach(function(p,i){
      pools.forEach(function(q,j){
        if(j<=i)return;
        mctx.strokeStyle="rgba(167,139,250,.28)";mctx.lineWidth=1.4;mctx.beginPath();
        mctx.moveTo(p.x*MW,p.y*MH);
        mctx.quadraticCurveTo((p.x+q.x)/2*MW,(p.y+q.y)/2*MH-46,q.x*MW,q.y*MH);mctx.stroke();
        var f=(t*.14+i*.23+j*.11)%1;
        var bx=(1-f)*(1-f)*p.x*MW+2*(1-f)*f*((p.x+q.x)/2*MW)+f*f*q.x*MW;
        var by=(1-f)*(1-f)*p.y*MH+2*(1-f)*f*((p.y+q.y)/2*MH-46)+f*f*q.y*MH;
        mctx.beginPath();mctx.arc(bx,by,3.4,0,Math.PI*2);mctx.fillStyle="#a3e635";mctx.fill();
      });
    });
    pools.forEach(function(p,i){
      var rr=p.r+Math.sin(t*1.8+i*1.7)*4;
      var g=mctx.createRadialGradient(p.x*MW,p.y*MH,2,p.x*MW,p.y*MH,rr*2.1);
      g.addColorStop(0,p.c+"55");g.addColorStop(1,"transparent");
      mctx.fillStyle=g;mctx.beginPath();mctx.arc(p.x*MW,p.y*MH,rr*2.1,0,Math.PI*2);mctx.fill();
      mctx.beginPath();mctx.arc(p.x*MW,p.y*MH,rr,0,Math.PI*2);
      mctx.fillStyle="rgba(11,9,22,.9)";mctx.fill();mctx.strokeStyle=p.c;mctx.lineWidth=2.4;mctx.stroke();
      mctx.beginPath();mctx.arc(p.x*MW,p.y*MH,6,0,Math.PI*2);mctx.fillStyle=p.c;mctx.fill();
      mctx.fillStyle="#e9e4ff";mctx.font="600 15px 'Space Mono',monospace";mctx.textAlign="center";
      mctx.fillText(p.label,p.x*MW,p.y*MH+rr+26);
    });
    requestAnimationFrame(mdraw);
  }
  requestAnimationFrame(mdraw);
  $$(".pool").forEach(function(row){
    row.addEventListener("click",function(){
      $$(".pool").forEach(function(r){r.classList.remove("on")});
      row.classList.add("on");
      var out=$("#poolDetail");
      if(out){out.textContent=row.getAttribute("data-detail")}
    });
  });
}
/* rehearsal simulator */
var sim=$("#simForm");
if(sim){
  var fields={liq:$("#simLiq"),supply:$("#simSupply"),dev:$("#simDev"),sniper:$("#simSniper")};
  function fmt(n){return n.toLocaleString("en-US")}
  function run(){
    var liq=parseFloat(fields.liq.value),supply=parseFloat(fields.supply.value),dev=parseFloat(fields.dev.value),sniper=parseFloat(fields.sniper.value);
    $("#outLiq").textContent=liq.toFixed(2)+" ETH";
    $("#outSupply").textContent=fmt(supply)+"M";
    $("#outDev").textContent=dev.toFixed(1)+"%";
    $("#outSniper").textContent=sniper+" wallets";
    var depth=Math.min(100,Math.log10(liq*100+1)*38);
    var spread=Math.max(0,100-dev*7);
    var sniperRisk=Math.min(100,sniper*2.6+(liq<0.5?26:liq<2?12:0));
    var exit=Math.min(100,depth*.72+spread*.28);
    var score=Math.round(depth*.34+spread*.3+(100-sniperRisk)*.22+exit*.14);
    score=Math.max(4,Math.min(98,score));
    $("#scoreNum").textContent=score;
    var ring=$("#scoreRing"),C=2*Math.PI*54;
    ring.style.strokeDasharray=C;ring.style.strokeDashoffset=C*(1-score/100);
    ring.style.stroke=score>=72?"#a3e635":score>=48?"#a78bfa":"#f472b6";
    var v=$("#verdictText"),vs=$("#verdictSub");
    if(score>=72){v.textContent="Launch shape holds.";vs.textContent="REHEARSAL VERDICT · STRONG"}
    else if(score>=48){v.textContent="Launchable, fix weak spots first.";vs.textContent="REHEARSAL VERDICT · MIXED"}
    else{v.textContent="Pool shape breaks under pressure.";vs.textContent="REHEARSAL VERDICT · RISKY"}
    function bar(id,val){var el=$(id);el.style.width=Math.round(val)+"%";el.parentElement.previousElementSibling.querySelector("output").textContent=Math.round(val)+"/100"}
    bar("#barDepth",depth);bar("#barSpread",spread);bar("#barSniper",100-sniperRisk);bar("#barExit",exit);
  }
  Object.keys(fields).forEach(function(k){fields[k].addEventListener("input",run)});
  $("#runSim").addEventListener("click",function(){run();showToast("Rehearsal complete · proof ready")});
  run();
}
/* catalog search, filter, stack */
var cards=$$("[data-tool]");
if(cards.length){
  var search=$("#toolSearch"),chips=$$(".chip[data-filter]"),activeFilter="all",stack=new Set();
  try{JSON.parse(localStorage.getItem("straxis-stack")||"[]").forEach(function(x){stack.add(x)})}catch(e){}
  function paintStack(){
    cards.forEach(function(c){
      var btn=c.querySelector(".addbtn"),name=c.getAttribute("data-tool");
      if(btn){var on=stack.has(name);btn.classList.toggle("on",on);btn.textContent=on?"In stack ✓":"Add to stack"}
    });
    var bar=$("#stackBar");
    if(bar){
      bar.classList.toggle("show",stack.size>0);
      $("#stackCount").textContent=stack.size;
      $("#stackNames").textContent=Array.from(stack).join(", ");
    }
    try{localStorage.setItem("straxis-stack",JSON.stringify(Array.from(stack)))}catch(e){}
  }
  function applyFilter(){
    var q=search?search.value.trim().toLowerCase():"";
    var visible=0;
    cards.forEach(function(c){
      var ok=(activeFilter==="all"||c.getAttribute("data-cat")===activeFilter)&&(!q||c.textContent.toLowerCase().indexOf(q)>-1);
      c.style.display=ok?"":"none";if(ok)visible++;
    });
    var empty=$("#toolEmpty");if(empty)empty.style.display=visible?"none":"block";
  }
  if(search)search.addEventListener("input",applyFilter);
  chips.forEach(function(ch){ch.addEventListener("click",function(){
    chips.forEach(function(x){x.classList.remove("on")});ch.classList.add("on");
    activeFilter=ch.getAttribute("data-filter");applyFilter();
  })});
  cards.forEach(function(c){
    var btn=c.querySelector(".addbtn");
    if(btn)btn.addEventListener("click",function(){
      var name=c.getAttribute("data-tool");
      stack.has(name)?stack.delete(name):stack.add(name);
      paintStack();
      showToast(stack.has(name)?name+" added to agent stack":name+" removed");
    });
  });
  var copyCfg=$("#copyConfig");
  if(copyCfg)copyCfg.addEventListener("click",function(){
    var cfg={mcpServers:{straxis:{url:"https://mcp.straxis.xyz",tools:Array.from(stack),payment:"outcome-paid",network:"ink"}}};
    copyText(JSON.stringify(cfg,null,2),"MCP config copied");
  });
  paintStack();applyFilter();
}
/* manifest builder */
var manifest=$("#manifestForm");
if(manifest){
  function build(){
    var data={
      name:$("#mfName").value.trim()||"my-ink-tool",
      version:"1.0.0",
      category:$("#mfCat").value,
      description:$("#mfDesc").value.trim()||"Outcome-paid MCP tool for Ink agents.",
      endpoint:"https://mcp.straxis.xyz/tools/"+($("#mfName").value.trim()||"my-ink-tool").toLowerCase().replace(/[^a-z0-9]+/g,"-"),
      pricing:{model:"per-result",currency:"USDC",amount:parseFloat($("#mfPrice").value||"0.25")},
      proof:{type:$("#mfProof").value,required:true},
      network:"ink"
    };
    $("#manifestOut").textContent=JSON.stringify(data,null,2);
    return data;
  }
  $$("input,select,textarea",manifest).forEach(function(el){el.addEventListener("input",build);el.addEventListener("change",build)});
  $("#copyManifest").addEventListener("click",function(){copyText(JSON.stringify(build(),null,2),"Manifest copied")});
  $("#downloadManifest").addEventListener("click",function(){
    var blob=new Blob([JSON.stringify(build(),null,2)],{type:"application/json"});
    var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="straxis-manifest.json";a.click();
    setTimeout(function(){URL.revokeObjectURL(a.href)},800);
    showToast("Manifest downloaded");
  });
  build();
}
/* waitlist + generic local forms */
$$("form[data-local]").forEach(function(form){
  form.addEventListener("submit",function(ev){
    ev.preventDefault();
    var key="straxis-"+form.getAttribute("data-local");
    var data={};new FormData(form).forEach(function(v,k){data[k]=v});
    data.at=new Date().toISOString();
    try{
      var list=JSON.parse(localStorage.getItem(key)||"[]");list.push(data);
      localStorage.setItem(key,JSON.stringify(list));
    }catch(e){}
    var ok=form.querySelector(".success");if(ok)ok.classList.add("show");
    showToast("Saved on this device");
    form.reset();
  });
});
})();
