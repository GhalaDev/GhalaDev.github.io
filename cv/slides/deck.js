/* Qabas decks: navigation, step-by-step builds and animated diagrams.
   A slide's steps are its [data-step] elements and ul.pts li, revealed one per press.
   A slide with data-anim="name" is driven by ANIM[name]: {steps, set(k)}. */
(function(){
const S=[...document.querySelectorAll('#stage>section')],st=document.getElementById('stage');
const NS='http://www.w3.org/2000/svg';
function E(tag,attrs,parent,txt){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(txt!=null)e.textContent=txt;if(parent)parent.appendChild(e);return e}
const OR='#FF6A1A',AM='#FFB547',INK='#F3F1E7',MU='#A3A3A3',SF='#1B1B1B',SF2='#262626';

const ANIM={
/* convolution: a 3x3 kernel slides over a 5x5 input and fills a 3x3 output */
conv(root){
 const I=[[1,0,2,1,0],[0,1,3,1,1],[2,1,0,0,2],[1,3,1,2,0],[0,1,2,1,1]],K=[[1,0,-1],[1,0,-1],[1,0,-1]];
 const s=E('svg',{viewBox:'0 0 1664 560',width:1664,height:560},root),c=86;
 const g0=E('g',{transform:'translate(0,60)'},s);
 I.forEach((r,y)=>r.forEach((v,x)=>{E('rect',{x:x*c,y:y*c,width:c-4,height:c-4,rx:8,fill:SF2},g0);E('text',{x:x*c+c/2-2,y:y*c+c/2+12,'text-anchor':'middle','font-size':34,fill:INK,'font-family':'IBM Plex Mono'},g0,v)}));
 E('text',{x:0,y:-18,fill:MU,'font-size':26},g0,'Input 5×5');
 const win=E('rect',{x:0,y:0,width:3*c-4,height:3*c-4,rx:10,fill:'none',stroke:OR,'stroke-width':6,style:'transition:transform .45s'},g0);
 const gk=E('g',{transform:'translate(560,60)'},s);E('text',{x:0,y:-18,fill:MU,'font-size':26},gk,'Kernel 3×3: vertical edges');
 K.forEach((r,y)=>r.forEach((v,x)=>{E('rect',{x:x*c,y:y*c,width:c-4,height:c-4,rx:8,fill:v>0?'#3a2a1a':v<0?'#14232a':SF},gk);E('text',{x:x*c+c/2-2,y:y*c+c/2+12,'text-anchor':'middle','font-size':34,fill:v?AM:MU,'font-family':'IBM Plex Mono'},gk,v)}));
 const go=E('g',{transform:'translate(1120,60)'},s);E('text',{x:0,y:-18,fill:MU,'font-size':26},go,'Output 3×3');
 const out=[];for(let y=0;y<3;y++)for(let x=0;x<3;x++){E('rect',{x:x*c,y:y*c,width:c-4,height:c-4,rx:8,fill:SF},go);out.push(E('text',{x:x*c+c/2-2,y:y*c+c/2+12,'text-anchor':'middle','font-size':34,fill:OR,'font-family':'IBM Plex Mono','font-weight':700},go,''))}
 const cur=E('rect',{x:0,y:0,width:c-4,height:c-4,rx:8,fill:'none',stroke:OR,'stroke-width':5,opacity:0},go);
 const cap=E('text',{x:0,y:530,fill:INK,'font-size':30,'font-family':'IBM Plex Mono'},s,'');
 const val=(y,x)=>{let t=0,p=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++){t+=I[y+i][x+j]*K[i][j];if(K[i][j])p.push((K[i][j]>0?'+':'−')+I[y+i][x+j])}return[t,p.join(' ')]};
 return{steps:9,set(k){out.forEach((o,i)=>{if(i<k){const[v]=val(Math.floor(i/3),i%3);o.textContent=v}else o.textContent=''});
  if(k===0){win.style.transform='translate(0px,0px)';cur.setAttribute('opacity',0);cap.textContent='Press next: the kernel multiplies 9 pixels and adds them up';return}
  const i=k-1,y=Math.floor(i/3),x=i%3,[v,p]=val(y,x);win.style.transform=`translate(${x*c}px,${y*c}px)`;cur.setAttribute('opacity',1);cur.setAttribute('x',x*c);cur.setAttribute('y',y*c);cap.textContent=`${p} = ${v}`}}},

/* gradient descent: a ball steps down a loss curve */
gd(root){
 const s=E('svg',{viewBox:'0 0 1664 600',width:1664,height:600},root),X=w=>120+w*130,Y=L=>520-L*36,f=w=>0.9*(w-6)*(w-6)/4+0.6;
 let d='';for(let w=0;w<=11;w+=0.1)d+=(d?'L':'M')+X(w)+' '+Y(f(w));E('path',{d,stroke:AM,'stroke-width':6,fill:'none'},s);
 E('line',{x1:100,y1:540,x2:1600,y2:540,stroke:'#3a3a3a','stroke-width':3},s);E('text',{x:1520,y:580,fill:MU,'font-size':26},s,'weight w');E('text',{x:40,y:60,fill:MU,'font-size':26},s,'loss');
 const pts=[1];for(let i=0;i<7;i++){const w=pts[pts.length-1];pts.push(w-0.75*(0.45*(w-6)))}
 const trail=E('g',{},s),ball=E('circle',{r:22,fill:OR,style:'transition:all .5s'},s),cap=E('text',{x:900,y:90,fill:INK,'font-size':30,'font-family':'IBM Plex Mono'},s,'');
 const cap2=E('text',{x:900,y:135,fill:MU,'font-size':26},s,'');
 return{steps:7,set(k){trail.innerHTML='';for(let i=0;i<k;i++)E('line',{x1:X(pts[i]),y1:Y(f(pts[i])),x2:X(pts[i+1]),y2:Y(f(pts[i+1])),stroke:OR,'stroke-width':3,'stroke-dasharray':'8 8'},trail);
  const w=pts[k];ball.setAttribute('cx',X(w));ball.setAttribute('cy',Y(f(w))-22);cap.textContent=`step ${k}: w = ${w.toFixed(2)}   loss = ${f(w).toFixed(2)}`;
  cap2.textContent=k===0?'Press next to take a gradient step':k<7?'w = w − lr × gradient: steps shrink as the slope flattens':'Near the minimum: the gradient is almost zero'}}},

/* backprop on L = (x*y + b): forward values, then gradients flow back */
bp(root){
 const s=E('svg',{viewBox:'0 0 1664 560',width:1664,height:560},root);
 const N={x:[120,120,'x','3'],y:[120,400,'y','−4'],b:[860,440,'b','2'],m:[620,220,'×','−12'],a:[1060,300,'+','−10'],L:[1480,300,'L','−10']};
 const ed=[['x','m'],['y','m'],['m','a'],['b','a'],['a','L']],G={L:'1',a:'1',m:'1',b:'1',x:'−4',y:'3'};
 ed.forEach(([p,q])=>E('line',{x1:N[p][0],y1:N[p][1],x2:N[q][0],y2:N[q][1],stroke:'#3a3a3a','stroke-width':5},s));
 const fv={},gv={},circ={};
 for(const k in N){const[x,y,l]=N[k];circ[k]=E('circle',{cx:x,cy:y,r:62,fill:SF2,stroke:'#3a3a3a','stroke-width':4},s);E('text',{x,y:y+14,'text-anchor':'middle','font-size':40,'font-weight':700,fill:INK},s,l);
  fv[k]=E('text',{x,y:y-84,'text-anchor':'middle','font-size':30,fill:AM,'font-family':'IBM Plex Mono',opacity:0},s,'= '+N[k][3]);
  gv[k]=E('text',{x,y:y+110,'text-anchor':'middle','font-size':30,fill:OR,'font-family':'IBM Plex Mono','font-weight':700,opacity:0},s,'grad '+G[k])}
 const cap=E('text',{x:330,y:40,fill:INK,'font-size':28},s,'');
 const seq=[[['x','y','b'],'f','Forward: inputs x = 3, y = −4, b = 2'],[['m'],'f','Multiply gate: 3 × −4 = −12'],[['a','L'],'f','Add gate: −12 + 2 = −10. That is the loss'],
  [['L','a'],'g','Backward: dL/dL = 1, and an add gate passes it unchanged'],[['m','b'],'g','Both inputs of the add gate get 1'],[['x','y'],'g','Multiply gate swaps: x gets y × 1 = −4, y gets x × 1 = 3']];
 return{steps:seq.length,set(k){for(const n in N){fv[n].setAttribute('opacity',0);gv[n].setAttribute('opacity',0);circ[n].setAttribute('stroke','#3a3a3a')}
  for(let i=0;i<k;i++){const[ns,t]=seq[i];ns.forEach(n=>{(t==='f'?fv:gv)[n].setAttribute('opacity',1);if(i===k-1)circ[n].setAttribute('stroke',t==='f'?AM:OR)})}
  cap.textContent=k?seq[k-1][2]:'Press next to run the forward pass, then the backward pass'}}},

/* NMS: sort boxes, keep the best, drop overlaps */
nms(root){
 const s=E('svg',{viewBox:'0 0 1664 600',width:1664,height:600},root);
 E('rect',{x:80,y:20,width:820,height:520,rx:18,fill:SF},s);E('circle',{cx:430,cy:190,r:60,fill:'#3a3a3a'},s);E('path',{d:'M330 470 Q430 260 530 470Z',fill:'#3a3a3a'},s);
 E('circle',{cx:720,cy:230,r:46,fill:'#3a3a3a'},s);E('path',{d:'M640 470 Q720 300 800 470Z',fill:'#3a3a3a'},s);
 const B=[[340,110,200,370,'0.92'],[318,128,214,350,'0.81'],[356,96,186,392,'0.67'],[660,165,128,315,'0.88']];
 const R=B.map(([x,y,w,h,c],i)=>{const g=E('g',{style:'transition:opacity .4s'},s);E('rect',{x,y,width:w,height:h,fill:'none',stroke:i===3?AM:OR,'stroke-width':5},g);E('text',{x:x+6,y:y-10,fill:i===3?AM:OR,'font-size':28,'font-family':'IBM Plex Mono','font-weight':700},g,c);return g});
 const info=E('g',{transform:'translate(980,80)'},s),cap=E('text',{x:80,y:597,fill:INK,'font-size':28},s,'');
 const rows=['0.92 person A','0.88 person B','0.81 overlaps 0.92: IoU 0.82','0.67 overlaps 0.92: IoU 0.86'];
 const T=rows.map((r,i)=>E('text',{x:0,y:i*62,fill:INK,'font-size':30,'font-family':'IBM Plex Mono',opacity:0},info,r));
 const capT=['Four boxes for two people. Press next','Sort all boxes by confidence','Keep the best box: 0.92','IoU of 0.81 and 0.67 with 0.92 is above 0.5: remove them','Next best, 0.88, overlaps nothing: keep it. One box per person'];
 return{steps:4,set(k){T.forEach((t,i)=>t.setAttribute('opacity',k>=1?1:0));T[2].setAttribute('fill',k>=3?'#666':INK);T[3].setAttribute('fill',k>=3?'#666':INK);
  R[1].style.opacity=k>=3?0.08:1;R[2].style.opacity=k>=3?0.08:1;R[0].querySelector('rect').setAttribute('stroke-width',k>=2?9:5);R[3].querySelector('rect').setAttribute('stroke-width',k>=4?9:5);cap.textContent=capT[k]}}},

/* tracking: one person keeps ID 7 across frames, with a predicted box during occlusion */
trk(root){
 const s=E('svg',{viewBox:'0 0 1664 600',width:1664,height:600},root);
 E('rect',{x:0,y:20,width:1664,height:470,rx:18,fill:SF},s);E('rect',{x:860,y:20,width:170,height:470,fill:'#2f3a2a'},s);E('text',{x:880,y:60,fill:MU,'font-size':24},s,'tree');
 const P=[[120,'ID 7',1],[400,'ID 7',1],[680,'ID 7',1],[920,'predicted',0],[1200,'ID 7',1],[1460,'ID 7',1]];
 const G=P.map(([x,l,seen],i)=>{const g=E('g',{style:'transition:opacity .4s',opacity:0},s);
  if(seen){E('circle',{cx:x+50,cy:200,r:30,fill:'#4a4a4a'},g);E('rect',{x:x+15,y:235,width:70,height:150,rx:20,fill:'#4a4a4a'},g)}
  E('rect',{x,y:150,width:100,height:250,fill:'none',stroke:seen?OR:AM,'stroke-width':5,'stroke-dasharray':seen?'':'14 10'},g);
  E('rect',{x,y:112,width:seen?100:150,height:36,fill:seen?OR:AM},g);E('text',{x:x+8,y:139,'font-size':24,'font-weight':700,fill:'#0A0A0A','font-family':'IBM Plex Mono'},g,l);
  E('text',{x:x+20,y:450,fill:MU,'font-size':24},g,'frame '+(i+1));return g});
 const cap=E('text',{x:20,y:560,fill:INK,'font-size':28},s,'');
 const C=['Press next to play the frames','Frame 1: new detection, new track: ID 7','Kalman predicts the next position, the new box matches it: still ID 7','Same person, same ID','Behind the tree: no detection. The tracker keeps a predicted box','Detection matches the prediction again: still ID 7, no double counting','Unique people counted: 1'];
 return{steps:6,set(k){G.forEach((g,i)=>g.style.opacity=i<k?(i===k-1?1:0.35):0);cap.textContent=C[k]}}}
};

Object.assign(ANIM,window.QANIM||{});
/* steps */
const steps=S.map(s=>{if(s.dataset.anim&&ANIM[s.dataset.anim]){const a=ANIM[s.dataset.anim](s.querySelector('.anim'));return{n:a.steps,a}}
 if(s.hasAttribute('data-nostep'))return{n:0};const f=[...s.querySelectorAll('[data-step],ul.pts>li')];f.forEach(e=>e.classList.add('fr'));return{n:f.length,f}});
let i=Math.max(0,Math.min(S.length-1,(+location.hash.slice(1)||1)-1)),k=0;
function show(){const t=steps[i];if(t.a)t.a.set(k);else if(t.f)t.f.forEach((e,j)=>{e.classList.toggle('shown',j<k);e.classList.toggle('cur',j===k-1)})}
function fit(){const z=Math.min(innerWidth/1920,innerHeight/1080);st.style.transform=`translate(-50%,-50%) scale(${z})`}
function go(n,end){i=Math.max(0,Math.min(S.length-1,n));k=end?steps[i].n:0;S.forEach((s,j)=>s.classList.toggle('on',j===i));show();
 document.getElementById('ct').textContent=(i+1)+' / '+S.length;document.getElementById('prog').style.width=((i+1)/S.length*100)+'%';history.replaceState(null,'','#'+(i+1))}
function next(){if(k<steps[i].n){k++;show()}else if(i<S.length-1)go(i+1)}
function prev(){if(k>0){k--;show()}else if(i>0)go(i-1,true)}
window.go=go;addEventListener('resize',fit);fit();go(i);
document.getElementById('pv').onclick=e=>{e.stopPropagation();prev()};document.getElementById('nx').onclick=e=>{e.stopPropagation();next()};
document.getElementById('fs').onclick=e=>{e.stopPropagation();document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen()};
addEventListener('keydown',e=>{if(['ArrowRight','PageDown',' ','Enter'].includes(e.key)){e.preventDefault();next()}if(['ArrowLeft','PageUp'].includes(e.key))prev();if(e.key==='Home')go(0);if(e.key==='End')go(S.length-1,true)});
let x0=null;addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)(dx<0?next:prev)();x0=null});
st.addEventListener('click',e=>{if(e.target.closest('a'))return;(e.clientX>innerWidth/2?next:prev)()});
})();
