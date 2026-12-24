const projects = [
{"id": "syspulse", "filter": "systems", "title": "SysPulse – Smart System Performance Monitor", "category": "Systems monitoring", "description": "A Python-based monitoring dashboard for live CPU, RAM, disk and per-core usage, with process statistics, performance charts, usage alerts and CSV export.", "points": ["Collects local performance readings using Python and psutil, and exposes them as JSON through a local HTTP server.", "Refreshes CPU and memory graphs approximately every two seconds. Includes per-core meters, a searchable top-process table, uptime and customizable threshold alerts.", "Supports session CSV export; the GitHub Pages demo uses clearly labeled simulated data. The live application was tested on a MacBook and the backend tested on Linux."], "tags": ["Python", "psutil", "HTML", "CSS", "JavaScript", "JSON", "HTTP APIs"], "icon": "⌁", "tone": "#79e7f3", "glow": "#1d466d", "links": [{"label": "GitHub source", "url": "https://github.com/likhitha5748/SysPulse"}, {"label": "Public demo", "url": "https://likhitha5748.github.io/SysPulse/"}]},
{ id:"iot",title:"IoT Water Tank Usage and Abnormal Consumption Monitor", category:"IoT", description:"An ESP32-based monitoring system that uses an ultrasonic sensor to measure water level, a current sensor to monitor motor status, and Wi-Fi to provide remote access to tank information.", points:["Monitor water level and distinguish filling from emptying.","Track motor ON/OFF status and detect unusual water loss, including possible leaks.","Provide LED and buzzer warnings for high water levels and display status through an online dashboard."],tags:["ESP32","Ultrasonic sensor","Current sensor","Wi-Fi dashboard"] },
{ id:"security",filter:"security",title:"CYBERSAFEHER", category:"Cybersecurity", description:"A security-focused system designed to help protect women from online threats.", points:["Applies ethical hacking and cryptography concepts.","Focuses on digital safety and protection from online threats."],tags:["Cybersecurity","Cryptography"], icon:"◇",tone:"#bfa3ff",glow:"#4a2d79"},
{ id:"women",filter:"ai",title:"Women's Safety and Hygiene Using Machine Learning",category:"Machine learning",description:"A Python-based machine learning solution addressing women's safety and hygiene awareness.",points:["Explores machine learning for a social-impact use case.","Uses Python to develop the academic solution."],tags:["Python","Machine Learning"],icon:"✚",tone:"#ffafd9",glow:"#683958"},
{ id:"vehicle",filter:"ai",title:"Detecting Vehicles to Prevent Accidents",category:"Vehicle detection",description:"An automated vehicle detection system aimed at improving road safety and reducing accidents.",points:["Explores automated vehicle detection.","Focuses on identifying vehicles as a road-safety application."],tags:["Vehicle detection","Road safety"],icon:"⌖",tone:"#79ebf5",glow:"#225767"},
{ id:"travel",filter:"web",title:"YatraGo",category:"Web development",description:"A travel planning web application that helps users organize trips.",points:["Built with web technologies.","Designed to support travel planning and user-friendly navigation."],tags:["HTML","CSS","JavaScript"],icon:"✈",tone:"#9eceff",glow:"#294b85",links:[{label:"Live website",url:"https://likhitha5748.github.io/YantraGo/"}]},
{ id:"expense",filter:"web",title:"Smart Expense Tracker",category:"Web development",description:"A budget management web application for recording expenses and managing personal budgets.",points:["Helps track expenses and manage personal budgets.","Focuses on practical personal finance organization."],tags:["Web application","Expense tracking"],icon:"▥",tone:"#89e2c2",glow:"#255d53",links:[{label:"Live website",url:"https://likhitha5748.github.io/smart-expense-tracker/"}]},
{ id:"laugh",filter:"mobile",title:"LaughOutLoud",category:"Mobile development",description:"An Android application developed using Kotlin.",points:["Uses Kotlin for Android application development.","Explores mobile software development."],tags:["Kotlin","Android"],icon:"☺",tone:"#e5bb86",glow:"#6a4d32"}
];
const grid=document.querySelector("#project-grid");
function el(tag,cls,text){let node=document.createElement(tag);if(cls)node.className=cls;if(text)node.textContent=text;return node}
function renderLinks(p, container){
  container.replaceChildren();
  for(const link of p.links || []){const a=el("a","project-link",link.label);a.href=link.url;a.target="_blank";a.rel="noopener noreferrer";container.append(a)}
}
function renderProjects(filter="all"){
  grid.replaceChildren();
  for(const p of projects.filter(p=>p.filter&&(filter==="all"||p.filter===filter))){
    const card=el("article","project-card"),art=el("div","project-art"),symbol=el("span","art-icon",p.icon),body=el("div","project-body"),tags=el("div","chips"),btn=el("button","text-link details-btn","View project details");
    art.style.setProperty("--tone",p.tone);art.style.setProperty("--glow",p.glow);art.setAttribute("aria-hidden","true");art.append(symbol);
    p.tags.forEach(t=>tags.append(el("span","",t)));btn.dataset.project=p.id;btn.type="button";body.append(el("div","eyebrow",p.category),el("h3","",p.title),el("p","",p.description),tags,btn);if(p.links?.length){const links=el("div","project-links");renderLinks(p,links);body.append(links)}card.append(art,body);grid.append(card)
  }
}
renderProjects();
document.querySelector(".filter").addEventListener("click",e=>{const btn=e.target.closest("button[data-filter]");if(!btn)return;document.querySelectorAll(".filter button").forEach(b=>{b.classList.toggle("active",b===btn);b.setAttribute("aria-pressed",String(b===btn))});renderProjects(btn.dataset.filter)});
const dlg=document.querySelector("#project-dialog");let opener;
document.addEventListener("click",e=>{let btn=e.target.closest(".details-btn");if(!btn)return;let p=projects.find(x=>x.id===btn.dataset.project);if(!p)return;opener=btn;document.querySelector("#dialog-category").textContent=p.category;document.querySelector("#dialog-title").textContent=p.title;document.querySelector("#dialog-description").textContent=p.description;document.querySelector("#dialog-points").replaceChildren(...p.points.map(x=>el("li","",x)));document.querySelector("#dialog-chips").replaceChildren(...p.tags.map(x=>el("span","",x)));renderLinks(p,document.querySelector("#dialog-links"));dlg.showModal();document.querySelector("#close-dialog").focus()});
document.querySelector("#close-dialog").addEventListener("click",()=>dlg.close());dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});dlg.addEventListener("close",()=>opener?.focus());
const menu=document.querySelector(".menu"),nav=document.querySelector("#navlinks");menu.addEventListener("click",()=>{let open=menu.getAttribute("aria-expanded")==="true";menu.setAttribute("aria-expanded",!open);nav.classList.toggle("open",!open)});nav.addEventListener("click",e=>{if(e.target.closest("a")){menu.setAttribute("aria-expanded","false");nav.classList.remove("open")}});
document.querySelector("#copy-email").addEventListener("click",async()=>{const s=document.querySelector("#copy-status");try{await navigator.clipboard.writeText("allalakshmilikitha@gmail.com");s.textContent="Email address copied."}catch{s.textContent="Select and copy the email address above."}});
if("IntersectionObserver" in window){const links=[...nav.querySelectorAll("a")];const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle("active",a.hash==="#"+e.target.id))})},{rootMargin:"-20% 0px -65% 0px"});links.forEach(a=>{const s=document.querySelector(a.hash);if(s)obs.observe(s)})}
// 3D geometry, projected in perspective on a canvas; responsive and pointer-controlled.
(function(){
 const canvas=document.querySelector("#orb"),ctx=canvas.getContext("2d");if(!ctx)return;const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
 let W=0,H=0,dpr=1,mouseX=0,mouseY=0,smoothX=0,smoothY=0;let running=true;
 const stars=Array.from({length:95},(_,i)=>({x:((i*71.13)%100)/100,y:((i*43.73+21)%100)/100,r:.35+((i*13)%10)/14,alpha:.12+(i%7)/15}));
 function resize(){const r=canvas.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);if(reduce)draw(0)}
 
 canvas.parentElement.addEventListener("pointermove",e=>{if(reduce)return;const r=canvas.getBoundingClientRect();mouseX=(e.clientX-r.left)/r.width-.5;mouseY=(e.clientY-r.top)/r.height-.5});canvas.parentElement.addEventListener("pointerleave",()=>{mouseX=0;mouseY=0});
 const N=42,M=21,geom=[];for(let i=0;i<=M;i++){let lat=-Math.PI/2+i*Math.PI/M;let row=[];for(let j=0;j<N;j++){let lon=j*2*Math.PI/N;let r=1+.045*Math.sin(lon*5+lat*8)*Math.cos(lat*8);row.push([r*Math.cos(lat)*Math.cos(lon),r*Math.sin(lat),r*Math.cos(lat)*Math.sin(lon)])}geom.push(row)}
 function draw(time){
  if(!W||!H)return;let t=reduce?0:time*.00035;smoothX+=(mouseX-smoothX)*.045;smoothY+=(mouseY-smoothY)*.045;
  let R=Math.min(W,H)*.29,cx=W*.51,cy=H*.49;ctx.clearRect(0,0,W,H);
  let grad=ctx.createRadialGradient(cx,cy,0,cx,cy,R*1.85);grad.addColorStop(0,"#38317a77");grad.addColorStop(.45,"#42318d29");grad.addColorStop(1,"#21194000");ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);
  for(const s of stars){ctx.beginPath();ctx.fillStyle="rgba(162,189,255,"+s.alpha+")";ctx.arc(s.x*W,s.y*H,s.r,0,2*Math.PI);ctx.fill()}
  function project([x,y,z],extra=0){let a=t+smoothX*1.1+extra,b=-.25+smoothY*.7;let x1=x*Math.cos(a)-z*Math.sin(a),z1=x*Math.sin(a)+z*Math.cos(a);let y1=y*Math.cos(b)-z1*Math.sin(b),z2=y*Math.sin(b)+z1*Math.cos(b);let k=3.8/(3.8-z2);return [cx+x1*R*k,cy+y1*R*k,z2,k]}
  function path(points,stroke,width=.6){ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}
  const points=geom.map(row=>row.map(v=>project(v)));
  // Back-facing lattice first, followed by luminous front facets.
  let cells=[];for(let i=0;i<M;i++)for(let j=0;j<N;j++){let a=points[i][j],b=points[i][(j+1)%N],c=points[i+1][(j+1)%N],d=points[i+1][j];cells.push({p:[a,b,c,d],z:(a[2]+b[2]+c[2]+d[2])/4,i,j})}
  cells.sort((a,b)=>a.z-b.z);
  for(const cell of cells){const {p,z,i,j}=cell;let front=z>0;const hue=200+55*(Math.sin(i*.29+j*.14)*.5+.5);ctx.beginPath();p.forEach((q,k)=>k?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();ctx.fillStyle=front?"hsla("+hue+",74%,53%,"+(.025+.15*z)+")":"rgba(58,71,174,.032)";ctx.fill();ctx.strokeStyle=front?"hsla("+hue+",94%,72%,"+(.26+.42*z)+")":"rgba(113,121,235,.10)";ctx.lineWidth=front?.7:.45;ctx.stroke();if(front&&(i+j)%4===0){path([p[0],p[2]],"rgba(146,178,255,.23)",.55)}}
  points.forEach((row,i)=>row.forEach((p,j)=>{if(p[2]>.25&&(i+j)%3===0){ctx.beginPath();ctx.fillStyle="rgba(181,219,255,"+(.25+.45*p[2])+")";ctx.arc(p[0],p[1],1.1+p[2]*.65,0,2*Math.PI);ctx.fill()}}));
  const orbit=(r,tilt,phase,color)=>{const segments=180;let pts=[];for(let i=0;i<=segments;i++){let a=(i/segments)*Math.PI*2;let x=r*Math.cos(a),z=r*Math.sin(a),y=z*Math.sin(tilt);z*=Math.cos(tilt);pts.push(project([x,y,z],phase))}for(let i=0;i<segments;i++){let a=pts[i],b=pts[i+1],alpha=(a[2]+b[2])/2>0?.72:.21;path([a,b],color.replace("ALPHA",alpha),.9)}let k=(Math.floor(time*.012+phase*80)%segments+segments)%segments,p=pts[k];ctx.shadowBlur=15;ctx.shadowColor="#83eeff";ctx.beginPath();ctx.fillStyle="#d9fdff";ctx.arc(p[0],p[1],3,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0};
  orbit(1.35,.9,.5,"rgba(117,233,253,ALPHA)");orbit(1.47,-.96,1.9,"rgba(187,145,255,ALPHA)");
  ctx.beginPath();ctx.strokeStyle="#a1a3ed22";ctx.setLineDash([4,8]);ctx.arc(cx,cy,R*1.72,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
  if(!reduce&&running)raf=requestAnimationFrame(draw);
 }
 let raf=0;new ResizeObserver(resize).observe(canvas);resize();if(!reduce)raf=requestAnimationFrame(draw);else draw(0);
 document.addEventListener("visibilitychange",()=>{if(reduce)return;if(document.hidden){running=false;cancelAnimationFrame(raf)}else if(!running){running=true;raf=requestAnimationFrame(draw)}});
})();
