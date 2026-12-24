/* Qabas decks: more animated diagrams. Each returns {steps, set(k)}; deck.js drives them. */
(function(){
const NS='http://www.w3.org/2000/svg';
function E(tag,a,p,txt){const e=document.createElementNS(NS,tag);for(const k in a)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;if(p)p.appendChild(e);return e}
const OR='#FF6A1A',AM='#FFB547',INK='#F3F1E7',MU='#A3A3A3',SF='#1B1B1B',SF2='#262626',LN='#3a3a3a';
const svg=r=>E('svg',{viewBox:'0 0 1664 600',width:1664,height:600},r);
const cap=(s,x=0,y=585)=>E('text',{x,y,fill:INK,'font-size':30},s,'');
const mono=(s,x,y,t,o={})=>E('text',Object.assign({x,y,fill:INK,'font-size':30,'font-family':'IBM Plex Mono'},o),s,t);
const gray=v=>`rgb(${v},${v},${v})`;
const R=(n,seed)=>{let x=seed||7;return Array.from({length:n},()=>(x=(x*9301+49297)%233280)/233280)};

window.QANIM={
/* ---------- Stage 0 ---------- */
bgr(root){const s=svg(root),c=70,px=[[[40,60,200],[30,180,90],[220,90,40]],[[200,200,40],[60,60,60],[240,240,240]]];
 const g=E('g',{transform:'translate(0,40)'},s);E('text',{x:0,y:-10,fill:MU,'font-size':26},g,'Color image 2×3');
 px.forEach((r,y)=>r.forEach((p,x)=>E('rect',{x:x*c,y:y*c,width:c-4,height:c-4,rx:6,fill:`rgb(${p[2]},${p[1]},${p[0]})`},g)));
 const names=['B (blue)','G (green)','R (red)'],cols=['#4a8cff','#3fbf6a','#ff5a4a'],L=[];
 names.forEach((n,ch)=>{const h=E('g',{transform:`translate(${360+ch*430},40)`,style:'transition:opacity .4s',opacity:0},s);E('text',{x:0,y:-10,fill:cols[ch],'font-size':26},h,'channel '+ch+': '+n);
  px.forEach((r,y)=>r.forEach((p,x)=>{E('rect',{x:x*c*1.3,y:y*c,width:c*1.3-4,height:c-4,rx:6,fill:gray(p[ch])},h);E('text',{x:x*c*1.3+c*0.65,y:y*c+44,'text-anchor':'middle','font-size':26,'font-family':'IBM Plex Mono',fill:p[ch]>128?'#0A0A0A':INK},h,p[ch])}));L.push(h)});
 const q=mono(s,0,330,'',{fill:AM}),C=cap(s,0,420);
 const T=['A color pixel is three numbers. Press next to split them','Channel 0 is BLUE in OpenCV, not red','Channel 1 is green','Channel 2 is red: OpenCV order is B, G, R','img[0, 0] = [40, 60, 200]: little blue, little green, lots of red'];
 return{steps:4,set(k){L.forEach((h,i)=>h.setAttribute('opacity',i<k?1:0));q.textContent=k>=4?'img[0, 0]  →  [ 40  60 200 ]   shape (2, 3, 3)':'';C.textContent=T[k]}}},

thr(root){const s=svg(root),v=[12,40,70,95,120,140,160,185,210,240],w=150;
 const g=E('g',{transform:'translate(32,60)'},s),cells=v.map((x,i)=>{E('rect',{x:i*w,y:0,width:w-6,height:120,rx:8,fill:gray(x)},g);E('text',{x:i*w+w/2-3,y:72,'text-anchor':'middle','font-size':30,'font-family':'IBM Plex Mono',fill:x>128?'#0A0A0A':INK},g,x);return E('rect',{x:i*w,y:200,width:w-6,height:120,rx:8,fill:SF2,style:'transition:fill .3s'},g)});
 E('text',{x:0,y:-14,fill:MU,'font-size':26},g,'gray pixels');E('text',{x:0,y:190,fill:MU,'font-size':26},g,'mask = 255 if pixel > T else 0');
 const line=E('line',{y1:-20,y2:340,stroke:OR,'stroke-width':5,style:'transition:transform .4s'},g),lab=mono(g,0,370,'',{fill:OR}),C=cap(s);
 const Ts=[null,60,128,200];
 return{steps:3,set(k){const T=Ts[k];if(T==null){line.setAttribute('opacity',0);cells.forEach(c=>c.setAttribute('fill',SF2));lab.textContent='';C.textContent='Press next to choose a threshold T';return}
  line.setAttribute('opacity',1);const xi=v.filter(x=>x<=T).length*w-3;line.style.transform=`translateX(${xi}px)`;lab.setAttribute('x',xi+10);lab.textContent='T = '+T;
  cells.forEach((c,i)=>c.setAttribute('fill',v[i]>T?'#F3F1E7':'#000'));C.textContent=['','Low T: almost everything becomes white','T = 128: the middle split','High T: only the brightest pixels survive'][k]}}},

hsv(root){const s=svg(root),hues=[0,15,30,45,60,75,90,105,120,135,150,165];
 const g=E('g',{transform:'translate(40,70)'},s);E('text',{x:0,y:-16,fill:MU,'font-size':26},g,'Hue in OpenCV: 0 to 179');
 hues.forEach((h,i)=>{E('rect',{x:i*130,y:0,width:122,height:110,rx:8,fill:`hsl(${h*2},80%,50%)`},g);E('text',{x:i*130+61,y:150,'text-anchor':'middle','font-size':26,'font-family':'IBM Plex Mono',fill:MU},g,h)});
 const band=E('rect',{y:-6,height:122,rx:10,fill:'none',stroke:INK,'stroke-width':5,opacity:0},g);
 const m=E('g',{transform:'translate(40,330)'},s);E('text',{x:0,y:-16,fill:MU,'font-size':26},m,'mask from inRange');
 const mk=hues.map((h,i)=>E('rect',{x:i*130,y:0,width:122,height:90,rx:8,fill:SF2,style:'transition:fill .3s'},m)),C=cap(s);
 const S=[null,[35,85,'Green cloth: inRange(hsv, (35, 80, 50), (85, 255, 255))'],[100,130,'Blue: shift the hue range, nothing else changes'],[0,10,'Red sits at both ends: 0 to 10 and 170 to 179, so use two ranges']];
 return{steps:3,set(k){const r=S[k];if(!r){band.setAttribute('opacity',0);mk.forEach(x=>x.setAttribute('fill',SF2));C.textContent='Light changes V, not H. That is why color masks use HSV';return}
  const i0=hues.findIndex(h=>h>=r[0]),i1=hues.length-1-[...hues].reverse().findIndex(h=>h<=r[1]);band.setAttribute('opacity',1);band.setAttribute('x',i0*130-4);band.setAttribute('width',(i1-i0+1)*130);
  mk.forEach((x,i)=>x.setAttribute('fill',i>=i0&&i<=i1?'#F3F1E7':'#000'));C.textContent=r[2]}}},

morph(root){const s=svg(root),N=12,c=40,base=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++)base.push(x>2&&x<9&&y>2&&y<9?1:0);
 [[0,0],[11,1],[1,10],[10,10],[6,1]].forEach(([x,y])=>base[y*N+x]=1);[[5,5],[6,6]].forEach(([x,y])=>base[y*N+x]=0);
 const at=(a,x,y)=>x<0||y<0||x>=N||y>=N?0:a[y*N+x],op=(a,f)=>a.map((_,i)=>{const x=i%N,y=(i/N)|0,n=[];for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)n.push(at(a,x+dx,y+dy));return f(n)?1:0});
 const er=a=>op(a,n=>n.every(Boolean)),di=a=>op(a,n=>n.some(Boolean)),cl=er(di(base)),st=[base,di(base),cl,er(cl),di(er(cl))];
 const g=E('g',{transform:'translate(40,40)'},s),cel=base.map((_,i)=>E('rect',{x:(i%N)*c,y:((i/N)|0)*c,width:c-3,height:c-3,fill:SF2,style:'transition:fill .3s'},g));
 const C=cap(s,560,140),C2=E('text',{x:560,y:200,fill:MU,'font-size':26},s,''),lab=mono(s,560,80,'',{fill:OR,'font-weight':700});
 const T=[['noisy mask','White specks outside, small holes inside'],['dilate','A pixel turns white if any neighbor is white: holes fill up'],['erode','dilate + erode = CLOSE: holes stay filled, size restored'],['erode','Erode again: a pixel stays white only if all 9 neighbors are: specks vanish'],['dilate','erode + dilate = OPEN: clean shape, no specks, no holes']];
 return{steps:4,set(k){st[k].forEach((v,i)=>cel[i].setAttribute('fill',v?INK:SF2));lab.textContent=T[k][0];C.textContent=T[k][1];C2.textContent=k?'step '+k+' of 4':'Press next to clean it'}}},

blur(root){const s=svg(root),c=80,I=[[10,10,10,10,10,10],[10,10,10,200,10,10],[10,10,10,10,10,10],[10,200,10,10,10,10],[10,10,10,10,200,10]];
 const g=E('g',{transform:'translate(0,40)'},s);I.forEach((r,y)=>r.forEach((v,x)=>{E('rect',{x:x*c,y:y*c,width:c-4,height:c-4,rx:6,fill:gray(v)},g);mono(g,x*c+c/2-2,y*c+50,v,{'text-anchor':'middle','font-size':24,fill:v>128?'#0A0A0A':MU})}));
 const win=E('rect',{width:3*c-4,height:3*c-4,rx:8,fill:'none',stroke:OR,'stroke-width':6,style:'transition:transform .45s'},g);
 const o=E('g',{transform:'translate(620,40)'},s),cells=[];for(let y=0;y<3;y++)for(let x=0;x<4;x++){cells.push([E('rect',{x:x*c,y:y*c,width:c-4,height:c-4,rx:6,fill:SF},o),mono(o,x*c+c/2-2,y*c+50,'',{'text-anchor':'middle','font-size':24})])}
 const C=cap(s,1000,120),C2=E('text',{x:1000,y:170,fill:MU,'font-size':26},s,'3×3 box blur: average of 9 pixels');
 const val=(y,x)=>{let t=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)t+=I[y+i][x+j];return Math.round(t/9)};
 return{steps:12,set(k){cells.forEach(([r,t],i)=>{if(i<k){const v=val((i/4)|0,i%4);r.setAttribute('fill',gray(v));t.textContent=v;t.setAttribute('fill',v>128?'#0A0A0A':INK)}else{r.setAttribute('fill',SF);t.textContent=''}});
  const i=Math.max(0,k-1);win.style.transform=`translate(${(i%4)*c}px,${((i/4)|0)*c}px)`;win.setAttribute('opacity',k?1:0);C.textContent=k?'average = '+val((i/4)|0,i%4):'Press next to slide the window';
  C2.textContent=k===12?'Bright dots spread out and fade: noise is smoothed':'3×3 box blur: average of 9 pixels'}}},

match(root){const s=svg(root),P=[[90,120],[260,90],[180,260],[320,330],[110,400],[400,180],[300,460]],T=p=>[p[0]*0.9+980,p[1]*0.9+60];
 E('rect',{x:40,y:40,width:560,height:500,rx:16,fill:SF},s);E('rect',{x:940,y:40,width:560,height:500,rx:16,fill:SF},s);
 E('text',{x:60,y:80,fill:MU,'font-size':24},s,'image A');E('text',{x:960,y:80,fill:MU,'font-size':24},s,'image B: moved and smaller');
 const ka=P.map(p=>E('circle',{cx:p[0]+60,cy:p[1]+20,r:12,fill:'none',stroke:AM,'stroke-width':4,opacity:0},s)),kb=P.map(p=>{const[x,y]=T(p);return E('circle',{cx:x,cy:y,r:11,fill:'none',stroke:AM,'stroke-width':4,opacity:0},s)});
 const ln=P.map(p=>{const[x,y]=T(p);return E('line',{x1:p[0]+60,y1:p[1]+20,x2:x,y2:y,stroke:OR,'stroke-width':3,opacity:0},s)}),C=cap(s);
 return{steps:3,set(k){ka.forEach(e=>e.setAttribute('opacity',k>=1?1:0));kb.forEach(e=>e.setAttribute('opacity',k>=2?1:0));ln.forEach(e=>e.setAttribute('opacity',k>=3?1:0));
  C.textContent=['Two photos of the same scene. Press next','ORB finds corners in A and describes each one with 256 bits','Same corners found in B, even after moving and scaling','BFMatcher pairs descriptors with the smallest Hamming distance'][k]}}},

/* ---------- Stage 1 ---------- */
knn(root){const s=svg(root),r=R(40,3),pts=[];for(let i=0;i<20;i++)pts.push([180+r[i]*500,80+r[i+20]*380,0]);const r2=R(40,11);for(let i=0;i<20;i++)pts.push([700+r2[i]*520,120+r2[i+20]*380,1]);
 const col=['#4a8cff',OR];pts.forEach(p=>E('circle',{cx:p[0],cy:p[1],r:13,fill:col[p[2]]},s));
 const q=[690,300],d=pts.map(p=>Math.hypot(p[0]-q[0],p[1]-q[1])),ord=d.map((_,i)=>i).sort((a,b)=>d[a]-d[b]);
 const ring=E('circle',{cx:q[0],cy:q[1],r:0,fill:'none',stroke:INK,'stroke-width':3,'stroke-dasharray':'10 8',style:'transition:r .4s'},s);
 E('circle',{cx:q[0],cy:q[1],r:16,fill:INK},s);E('text',{x:q[0]+24,y:q[1]-20,fill:INK,'font-size':26},s,'new image ?');
 E('text',{x:1300,y:120,fill:'#4a8cff','font-size':28},s,'● cat');E('text',{x:1300,y:165,fill:OR,'font-size':28},s,'● dog');
 const C=cap(s),ks=[0,1,5,11];
 return{steps:3,set(k){const K=ks[k];ring.setAttribute('r',K?d[ord[K-1]]+18:0);if(!K){C.textContent='Each dot is a training image. Press next to vote';return}
  const v=ord.slice(0,K).map(i=>pts[i][2]),dogs=v.filter(Boolean).length;C.textContent=`k = ${K}: ${K-dogs} cat, ${dogs} dog → ${dogs>K-dogs?'dog':'cat'}. Small k follows noise, larger k is smoother`}}},

softmax(root){const s=svg(root),n=['cat','dog','car'],sc=[3.2,5.1,-1.7],ex=sc.map(Math.exp),sum=ex.reduce((a,b)=>a+b),pr=ex.map(e=>e/sum);
 const rows=n.map((nm,i)=>{const y=90+i*150;E('text',{x:0,y:y+40,fill:INK,'font-size':34},s,nm);
  const t=[mono(s,180,y+40,''),mono(s,520,y+40,'',{fill:AM}),mono(s,900,y+40,'',{fill:OR,'font-weight':700})],bar=E('rect',{x:1080,y:y+8,height:44,width:0,rx:8,fill:OR,style:'transition:width .5s'},s);return[t,bar]});
 const H=['score','e^score','probability'];H.forEach((h,i)=>E('text',{x:[180,520,900][i],y:50,fill:MU,'font-size':26},s,h));
 const C=cap(s);
 return{steps:3,set(k){rows.forEach(([t,bar],i)=>{t[0].textContent=k>=1?sc[i]:'';t[1].textContent=k>=2?ex[i].toFixed(1):'';t[2].textContent=k>=3?pr[i].toFixed(2):'';bar.setAttribute('width',k>=3?pr[i]*520:0)});
  C.textContent=['Press next','Raw scores from W·x + b can be any number','e^score makes every value positive and stretches the gaps',`Divide by the sum (${sum.toFixed(1)}): probabilities add to 1. True class cat → loss = −log(${pr[0].toFixed(2)}) = ${(-Math.log(pr[0])).toFixed(2)}`][k]}}},

pool(root){const s=svg(root),c=90,I=[[1,3,2,4],[5,6,1,2],[7,2,9,0],[3,4,1,8]],col=[AM,OR,'#4a8cff','#3fbf6a'];
 const g=E('g',{transform:'translate(40,40)'},s);I.forEach((r,y)=>r.forEach((v,x)=>{const q=(y>>1)*2+(x>>1);E('rect',{x:x*c,y:y*c,width:c-4,height:c-4,rx:8,fill:SF2,stroke:col[q],'stroke-width':3},g);mono(g,x*c+c/2,y*c+56,v,{'text-anchor':'middle','font-size':34})}));
 const o=E('g',{transform:'translate(700,130)'},s),out=[];for(let q=0;q<4;q++){E('rect',{x:(q%2)*c,y:(q>>1)*c,width:c-4,height:c-4,rx:8,fill:SF,stroke:col[q],'stroke-width':3},o);out.push(mono(o,(q%2)*c+c/2,(q>>1)*c+56,'',{'text-anchor':'middle','font-size':34,fill:col[q],'font-weight':700}))}
 const C=cap(s,40,470),mx=q=>{const y=(q>>1)*2,x=(q%2)*2;return Math.max(I[y][x],I[y][x+1],I[y+1][x],I[y+1][x+1])};
 return{steps:4,set(k){out.forEach((t,q)=>t.textContent=q<k?mx(q):'');C.textContent=k?(k<4?`window ${k}: max = ${mx(k-1)}`:'4×4 → 2×2: the strongest response in each region survives'):'2×2 max pooling, stride 2'}}},

overfit(root){const s=svg(root),X=e=>100+e*70,Y=a=>540-a*4.6;E('line',{x1:100,y1:540,x2:1560,y2:540,stroke:LN,'stroke-width':3},s);E('line',{x1:100,y1:60,x2:100,y2:540,stroke:LN,'stroke-width':3},s);
 E('text',{x:1450,y:580,fill:MU,'font-size':24},s,'epoch');E('text',{x:110,y:60,fill:MU,'font-size':24},s,'accuracy %');
 const tr=e=>40+58*(1-Math.exp(-e/4)),va=e=>40+30*(1-Math.exp(-e/3))-(e>8?(e-8)*1.3:0),path=f=>{let d='';for(let e=0;e<=20;e+=0.5)d+=(d?'L':'M')+X(e)+' '+Y(f(e));return d};
 const p1=E('path',{d:path(tr),stroke:AM,'stroke-width':5,fill:'none'},s),p2=E('path',{d:path(va),stroke:OR,'stroke-width':5,fill:'none'},s);
 [p1,p2].forEach(p=>{const L=p.getTotalLength?2000:2000;p.setAttribute('stroke-dasharray',L);p.setAttribute('stroke-dashoffset',L);p.style.transition='stroke-dashoffset .8s'});
 E('text',{x:1270,y:Y(tr(20))-14,fill:AM,'font-size':26},s,'train');const vl=E('text',{x:1270,y:Y(va(20))+34,fill:OR,'font-size':26},s,'validation');
 const best=E('line',{x1:X(8),x2:X(8),y1:60,y2:540,stroke:INK,'stroke-width':2,'stroke-dasharray':'8 8',opacity:0},s),bl=E('text',{x:X(8)+10,y:100,fill:INK,'font-size':24,opacity:0},s,'stop here: best validation'),C=cap(s,0,30);
 return{steps:3,set(k){p1.setAttribute('stroke-dashoffset',k>=1?0:2000);p2.setAttribute('stroke-dashoffset',k>=2?0:2000);vl.setAttribute('opacity',k>=2?1:0);best.setAttribute('opacity',k>=3?1:0);bl.setAttribute('opacity',k>=3?1:0);
  C.textContent=['Press next to train','Training accuracy keeps climbing','Validation rises, then falls: the model starts memorizing','The gap is overfitting. Early stopping keeps the best epoch'][k]}}},

dropout(root){const s=svg(root),L=[[4,180],[6,560],[6,940],[3,1320]],nodes=L.map(([n,x])=>Array.from({length:n},(_,i)=>[x,300+(i-(n-1)/2)*80]));
 const lines=[];for(let l=0;l<3;l++)nodes[l].forEach((a,i)=>nodes[l+1].forEach((b,j)=>lines.push([E('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:LN,'stroke-width':2},s),l,i,j])));
 const circ=nodes.map(ns=>ns.map(([x,y])=>E('circle',{cx:x,cy:y,r:24,fill:AM,style:'transition:opacity .3s'},s)));
 const off=[[],[[1,4],[2,0]],[[1,1],[1,3],[2,2],[2,5]],[[1,0],[1,5],[2,3]]],C=cap(s);
 return{steps:3,set(k){const o=off[k];circ.forEach((ns,l)=>ns.forEach((c,i)=>c.style.opacity=o.some(([a,b])=>a===l&&b===i)?0.12:1));
  lines.forEach(([e,l,i,j])=>e.setAttribute('opacity',o.some(([a,b])=>(a===l&&b===i)||(a===l+1&&b===j))?0.05:1));
  C.textContent=k?`Training step ${k}: dropout 0.3 turns off random neurons. No neuron can rely on one partner`:'Full network. Press next to train with dropout. At test time all neurons are on'}}},

resid(root){const s=svg(root),box=(x,t)=>{E('rect',{x,y:220,width:260,height:120,rx:18,fill:SF2},s);E('text',{x:x+130,y:292,'text-anchor':'middle',fill:INK,'font-size':30},s,t)};
 E('text',{x:40,y:292,fill:INK,'font-size':36,'font-family':'IBM Plex Mono'},s,'x');E('line',{x1:90,y1:280,x2:300,y2:280,stroke:LN,'stroke-width':5},s);box(300,'conv + ReLU');E('line',{x1:560,y1:280,x2:680,y2:280,stroke:LN,'stroke-width':5},s);box(680,'conv');
 E('line',{x1:940,y1:280,x2:1120,y2:280,stroke:LN,'stroke-width':5},s);E('circle',{cx:1160,cy:280,r:40,fill:SF2,stroke:AM,'stroke-width':4},s);E('text',{x:1160,y:294,'text-anchor':'middle',fill:AM,'font-size':40},s,'+');
 E('line',{x1:1200,y1:280,x2:1400,y2:280,stroke:LN,'stroke-width':5},s);const out=E('text',{x:1420,y:292,fill:INK,'font-size':32,'font-family':'IBM Plex Mono'},s,'');
 const sk=E('path',{d:'M120 280 C120 90, 1160 90, 1160 240',stroke:OR,'stroke-width':6,fill:'none','stroke-dasharray':1400,'stroke-dashoffset':1400,style:'transition:stroke-dashoffset .8s'},s),fx=E('text',{x:960,y:250,fill:MU,'font-size':28,opacity:0},s,'F(x)');
 const gr=E('path',{d:'M1160 240 C1160 470, 120 470, 120 300',stroke:AM,'stroke-width':4,fill:'none','stroke-dasharray':'12 10',opacity:0},s),C=cap(s);
 return{steps:3,set(k){fx.setAttribute('opacity',k>=1?1:0);sk.setAttribute('stroke-dashoffset',k>=2?0:1400);out.textContent=k>=2?'F(x) + x':k>=1?'F(x)':'';gr.setAttribute('opacity',k>=3?1:0);
  C.textContent=['Press next','Plain block: the layers must learn the whole output F(x)','The shortcut adds x back. Layers only learn the change','Backward: the gradient also flows straight through the shortcut, so 100+ layers train'][k]}}},

/* ---------- Stage 2 ---------- */
iou(root){const s=svg(root),A=[200,100,360,300],B=[400,200,360,300];
 const ra=E('rect',{x:A[0],y:A[1],width:A[2],height:A[3],fill:'none',stroke:AM,'stroke-width':5},s),rb=E('rect',{x:B[0],y:B[1],width:B[2],height:B[3],fill:'none',stroke:OR,'stroke-width':5},s);
 E('text',{x:A[0],y:A[1]-12,fill:AM,'font-size':26},s,'prediction');E('text',{x:B[0]+B[2]-150,y:B[1]+B[3]+34,fill:OR,'font-size':26},s,'ground truth');
 const ix=[400,200,160,200],inter=E('rect',{x:ix[0],y:ix[1],width:ix[2],height:ix[3],fill:OR,opacity:0},s);
 const uni=E('path',{d:`M200 100H560V200H760V500H400V400H200Z`,fill:AM,opacity:0},s);
 const t=mono(s,900,200,''),t2=mono(s,900,260,''),t3=mono(s,900,340,'',{fill:OR,'font-weight':700,'font-size':40}),C=cap(s);
 const a=A[2]*A[3],b=B[2]*B[3],I=ix[2]*ix[3],U=a+b-I;
 return{steps:3,set(k){inter.setAttribute('opacity',k>=1?0.55:0);uni.setAttribute('opacity',k===2?0.18:0);t.textContent=k>=1?`intersection = 160 × 200 = ${I}`:'';t2.textContent=k>=2?`union = ${a} + ${b} − ${I} = ${U}`:'';t3.textContent=k>=3?`IoU = ${(I/U).toFixed(2)}  < 0.5 → miss`:'';
  C.textContent=['Two boxes on the same person. Press next','The overlap area','Both areas, minus the overlap counted twice',`Overlap ÷ union. A correct detection needs IoU ≥ 0.5`][k]}}},

grid(root){const s=svg(root),S=7,c=70,ox=60,oy=40;E('rect',{x:ox,y:oy,width:S*c,height:S*c,fill:SF},s);
 E('circle',{cx:ox+260,cy:oy+170,r:34,fill:'#4a4a4a'},s);E('rect',{x:ox+225,y:oy+205,width:70,height:150,rx:18,fill:'#4a4a4a'},s);
 const gl=E('g',{opacity:0},s);for(let i=0;i<=S;i++){E('line',{x1:ox+i*c,y1:oy,x2:ox+i*c,y2:oy+S*c,stroke:LN,'stroke-width':2},gl);E('line',{x1:ox,y1:oy+i*c,x2:ox+S*c,y2:oy+i*c,stroke:LN,'stroke-width':2},gl)}
 const cell=E('rect',{x:ox+3*c,y:oy+3*c,width:c,height:c,fill:OR,opacity:0},s),dot=E('circle',{cx:ox+260,cy:oy+262,r:9,fill:INK,opacity:0},s);
 const bx=E('rect',{x:ox+215,y:oy+125,width:90,height:240,fill:'none',stroke:OR,'stroke-width':5,opacity:0},s),lab=E('text',{x:ox+215,y:oy+115,fill:OR,'font-size':24,'font-family':'IBM Plex Mono','font-weight':700,opacity:0},s,'person 0.91');
 const v=mono(s,700,140,'',{'font-size':28}),C=cap(s,700,90);
 return{steps:4,set(k){gl.setAttribute('opacity',k>=1?1:0);cell.setAttribute('opacity',k>=2?0.45:0);dot.setAttribute('opacity',k>=2?1:0);bx.setAttribute('opacity',k>=3?1:0);lab.setAttribute('opacity',k>=4?1:0);
  v.textContent=k>=3?'cell (3,3) predicts: x, y, w, h, confidence':'';C.textContent=['One image, one forward pass. Press next','Split into a 7×7 grid','The cell holding the center of the person is responsible for it','That cell predicts the box: center, size and confidence','Plus class scores. Every cell does this at once, then NMS cleans up'][k]}}},

prth(root){const s=svg(root),D=[[0.95,1],[0.91,1],[0.86,1],[0.78,0],[0.72,1],[0.61,1],[0.52,0],[0.40,1],[0.33,0],[0.21,0]],REAL=7;
 D.forEach(([c,ok],i)=>{const x=60+i*150;E('rect',{x,y:60,width:130,height:150,rx:12,fill:SF2,stroke:ok?'#3fbf6a':'#ff5a5a','stroke-width':4},s);mono(s,x+65,140,c.toFixed(2),{'text-anchor':'middle'});E('text',{x:x+65,y:190,'text-anchor':'middle',fill:ok?'#3fbf6a':'#ff5a5a','font-size':24},s,ok?'person':'rock')});
 const line=E('line',{y1:40,y2:240,stroke:OR,'stroke-width':6,style:'transition:transform .4s'},s),T=[null,0.8,0.5,0.25];
 const t1=mono(s,60,330,''),t2=mono(s,60,390,''),t3=mono(s,60,450,''),C=cap(s);
 return{steps:3,set(k){const th=T[k];if(th==null){line.setAttribute('opacity',0);t1.textContent=t2.textContent=t3.textContent='';C.textContent=`10 detections sorted by confidence. ${REAL} real people in the image. Press next`;return}
  line.setAttribute('opacity',1);const n=D.filter(d=>d[0]>=th).length,tp=D.slice(0,n).filter(d=>d[1]).length;line.style.transform=`translateX(${53+n*150}px)`;
  t1.textContent=`threshold ${th}: keep ${n} boxes, ${tp} correct`;t2.textContent=`precision = ${tp}/${n} = ${(tp/n).toFixed(2)}`;t3.textContent=`recall    = ${tp}/${REAL} = ${(tp/REAL).toFixed(2)}`;
  C.textContent=['','High threshold: few false alarms, many missed people','Middle: a balance','Low threshold: almost everyone found, more rocks too'][k]}}},

label(root){const s=svg(root),W=640,H=400,k2=0.9;E('rect',{x:60,y:60,width:W*k2,height:H*k2,fill:SF},s);E('text',{x:60,y:48,fill:MU,'font-size':24},s,'image 640 × 400');
 const b=[200,100,320,300],bx=E('rect',{x:60+b[0]*k2,y:60+b[1]*k2,width:(b[2]-b[0])*k2,height:(b[3]-b[1])*k2,fill:'none',stroke:OR,'stroke-width':5},s);
 const cen=E('circle',{cx:60+(b[0]+b[2])/2*k2,cy:60+(b[1]+b[3])/2*k2,r:9,fill:INK,opacity:0},s);
 const L=[mono(s,740,120,''),mono(s,740,180,''),mono(s,740,240,''),mono(s,740,300,'')],F=mono(s,740,420,'',{fill:OR,'font-weight':700,'font-size':36}),C=cap(s);
 const T=['corners: (200, 100) → (320, 300)','center = (260, 200)','÷ size: 260/640 = 0.406, 200/400 = 0.500','w = 120/640 = 0.188, h = 200/400 = 0.500'];
 return{steps:4,set(k){L.forEach((l,i)=>l.textContent=i<k?T[i]:'');cen.setAttribute('opacity',k>=2?1:0);F.textContent=k>=4?'0 0.406 0.500 0.188 0.500':'';
  C.textContent=['A box drawn in pixels. Press next to convert it','Start from the two corners','YOLO uses the center, not the corner','Divide by the image size: values from 0 to 1','Class 0 first, then cx cy w h. One line per object'][k]}}},

/* ---------- Stage 3 ---------- */
bgs(root){const s=svg(root),panel=(x,t)=>{const g=E('g',{transform:`translate(${x},70)`},s);E('rect',{width:480,height:340,rx:14,fill:SF},g);E('text',{x:0,y:-14,fill:MU,'font-size':24},g,t);return g};
 const scene=g=>{E('rect',{x:30,y:200,width:420,height:110,fill:'#2a2a2a'},g);E('rect',{x:60,y:60,width:120,height:140,fill:'#333'},g);E('rect',{x:300,y:90,width:110,height:110,fill:'#2e2e2e'},g)};
 const a=panel(40,'background model'),b=panel(590,'current frame'),c=panel(1140,'foreground mask');scene(a);scene(b);
 const ga=E('g',{opacity:0},a),pa=E('g',{},b);E('circle',{cx:250,cy:140,r:28,fill:'#5a5a5a'},pa);E('rect',{x:222,y:168,width:56,height:120,rx:16,fill:'#5a5a5a'},pa);
 const sh=E('ellipse',{cx:290,cy:300,rx:70,ry:14,fill:'#1a1a1a',opacity:0},b);
 const m1=E('g',{opacity:0},c);E('circle',{cx:250,cy:140,r:28,fill:INK},m1);E('rect',{x:222,y:168,width:56,height:120,rx:16,fill:INK},m1);const m2=E('ellipse',{cx:290,cy:300,rx:70,ry:14,fill:'#7f7f7f',opacity:0},c);
 const C=cap(s,40,500);
 return{steps:4,set(k){ga.setAttribute('opacity',0);m1.setAttribute('opacity',k>=2?1:0);sh.setAttribute('opacity',k>=3?1:0);m2.setAttribute('opacity',k===3?1:0);
  C.textContent=['MOG2 has learned the empty room. Press next','A person walks in','Pixels that fit no usual color become white: foreground','Shadows come out gray (127)','Threshold at 200: shadow gone, only the person stays'][k]}}},

flow(root){const s=svg(root),A=[];for(let y=0;y<5;y++)for(let x=0;x<10;x++)A.push([120+x*140,80+y*100]);
 const inside=([x,y])=>x>500&&x<950&&y>100&&y<420;const ar=A.map(p=>E('line',{x1:p[0],y1:p[1],x2:p[0],y2:p[1],stroke:inside(p)?OR:LN,'stroke-width':inside(p)?5:2,style:'transition:all .5s','marker-end':''},s));
 const dots=A.map(p=>E('circle',{cx:p[0],cy:p[1],r:5,fill:inside(p)?OR:LN},s)),C=cap(s);
 const V=[[0,0],[60,0],[50,25],[0,60]];
 return{steps:3,set(k){const[dx,dy]=V[k];ar.forEach((l,i)=>{const p=A[i],m=inside(p);l.setAttribute('x2',p[0]+(m?dx:0));l.setAttribute('y2',p[1]+(m?dy:0))});
  C.textContent=['A grid of points. Press next to compare two frames','An object moves right: its points get arrows pointing right','Now right and down. Arrow length = speed','Moving down. Still background has no arrows'][k]}}},

zone(root){const s=svg(root),Z='420,120 900,120 960,470 360,470';E('rect',{x:0,y:20,width:1664,height:500,rx:16,fill:SF},s);
 const zp=E('polygon',{points:Z,fill:'#2a1a10',stroke:OR,'stroke-width':4},s);E('text',{x:430,y:110,fill:OR,'font-size':24},s,'zone');
 const P=[[140,330],[480,330],[620,300],[640,310],[660,320],[1200,330]],person=E('g',{style:'transition:transform .5s'},s);
 E('circle',{cx:0,cy:-110,r:24,fill:'#5a5a5a'},person);E('rect',{x:-26,y:-86,width:52,height:110,rx:14,fill:'#5a5a5a'},person);E('circle',{cx:0,cy:26,r:9,fill:INK},person);
 const tm=mono(s,1100,120,'',{'font-size':40,fill:AM,'font-weight':700}),al=E('text',{x:1100,y:190,fill:'#ff5a5a','font-size':32,'font-weight':700,opacity:0},s,'ALERT: loitering ID 3'),C=cap(s);
 const t=[null,null,'0 s','15 s','34 s',null];
 return{steps:5,set(k){person.style.transform=`translate(${P[k][0]}px,${P[k][1]+60}px)`;tm.textContent=t[k]?'ID 3 in zone: '+t[k]:'';al.setAttribute('opacity',k===4?1:0);zp.setAttribute('fill',k>=2&&k<=4?'#3a2010':'#2a1a10');
  C.textContent=['ID 3 walks toward the zone. The white dot is the feet point','Still outside: no timer','Feet inside the polygon: the timer starts at video time','15 seconds and counting','Over 30 seconds: one alert for ID 3','Left the zone: timer removed'][k]}}},

aband(root){const s=svg(root);E('rect',{x:0,y:20,width:1664,height:500,rx:16,fill:SF},s);
 const man=E('g',{style:'transition:transform .6s'},s);E('circle',{cx:0,cy:-110,r:24,fill:'#5a5a5a'},man);E('rect',{x:-26,y:-86,width:52,height:110,rx:14,fill:'#5a5a5a'},man);
 const bag=E('rect',{x:520,y:400,width:70,height:56,rx:8,fill:'#6a5a3a'},s),line=E('line',{y1:420,y2:420,x1:555,stroke:AM,'stroke-width':3,'stroke-dasharray':'10 8'},s),dl=mono(s,0,400,'',{fill:AM,'font-size':24});
 const C=cap(s),st=mono(s,1200,100,'',{'font-size':28}),al=E('text',{x:1200,y:160,fill:'#ff5a5a','font-size':30,'font-weight':700,opacity:0},s,'ALERT: abandoned bag');
 const X=[480,560,900,1300,1450];
 return{steps:4,set(k){man.style.transform=`translate(${X[k]}px,440px)`;bag.setAttribute('opacity',k>=1?1:0);const d=Math.abs(X[k]-555);line.setAttribute('x2',X[k]);line.setAttribute('opacity',k>=2?1:0);dl.setAttribute('x',(X[k]+555)/2-40);dl.textContent=k>=2?d+' px':'';
  st.textContent=['','bag static: 0 s','bag static 8 s · owner near?','bag static 20 s · owner far 12 s','bag static 35 s · owner far 30 s'][k];al.setAttribute('opacity',k===4?1:0);
  C.textContent=['A person carries a bag','The bag appears: its nearest person becomes the owner','Owner moves away, distance grows','Far, but not long enough yet: no alert','Static + owner far for more than T seconds: alert'][k]}}},

/* ---------- Stage 4 ---------- */
jpeg(root){const s=svg(root),c=44,B=[];const r=R(64,5);for(let y=0;y<8;y++)for(let x=0;x<8;x++)B.push(Math.round(90+60*Math.cos(x*0.7)+40*Math.sin(y*0.5)+r[y*8+x]*30));
 const g=E('g',{transform:'translate(40,60)'},s),cells=B.map((v,i)=>E('rect',{x:(i%8)*c,y:((i/8)|0)*c,width:c-2,height:c-2,fill:gray(Math.max(0,Math.min(255,v))),style:'transition:fill .4s'},g));E('text',{x:0,y:-14,fill:MU,'font-size':24},g,'one 8×8 block');
 const F=E('g',{transform:'translate(520,60)',opacity:0},s),Fv=[];for(let i=0;i<64;i++){const x=i%8,y=(i/8)|0,v=Math.round(400/(1+x+y)/(1+(x+y>2?x*y:0)))*(i%3?1:-1);Fv.push(i===0?812:v);E('rect',{x:x*c,y:y*c,width:c-2,height:c-2,fill:SF2},F)}
 const Ft=Fv.map((v,i)=>mono(F,(i%8)*c+c/2,((i/8)|0)*c+28,'',{'text-anchor':'middle','font-size':16,fill:AM}));E('text',{x:0,y:-14,fill:MU,'font-size':24},F,'DCT: frequencies, top-left = smooth');
 const C=cap(s,40,510),C2=E('text',{x:40,y:560,fill:MU,'font-size':26},s,'');
 return{steps:3,set(k){F.setAttribute('opacity',k>=1?1:0);Ft.forEach((t,i)=>{const q=Math.round(Fv[i]/(8+((i%8)+((i/8)|0))*6));t.textContent=k>=2?q:Fv[i];t.setAttribute('fill',k>=2&&q===0?'#555':AM)});
  cells.forEach((c2,i)=>{const v=B[i],x=i%8,y=(i/8)|0,sm=Math.round(B.reduce((a,b)=>a+b)/64+(B[(y*8)]-B[0])*0.3+(v-B[y*8])*0.4);c2.setAttribute('fill',gray(Math.max(0,Math.min(255,k>=3?sm:v))))});
  C.textContent=['JPEG works on 8×8 blocks. Press next','Each block becomes 64 frequency values','Quantization divides and rounds: fine detail becomes 0','Back to pixels: smoother. That detail is lost for good'][k];C2.textContent=k>=2?'A pasted region went through this with other settings':''}}},

ela(root){const s=svg(root),pan=(x,t)=>{const g=E('g',{transform:`translate(${x},60)`},s);E('rect',{width:720,height:420,rx:14,fill:SF},g);E('text',{x:0,y:-14,fill:MU,'font-size':24},g,t);return g};
 const a=pan(40,'photo'),b=pan(900,'ELA: difference after re-saving at 90');
 E('rect',{x:40,y:260,width:640,height:130,fill:'#2e2e2e'},a);E('circle',{cx:200,cy:170,r:60,fill:'#4a4a4a'},a);E('rect',{x:420,y:110,width:140,height:150,fill:'#4a4a4a'},a);
 const e1=E('circle',{cx:200,cy:170,r:60,fill:'none',stroke:'#555','stroke-width':4,opacity:0},b),e2=E('rect',{x:420,y:110,width:140,height:150,fill:'#cfcfcf',opacity:0},b),edges=E('rect',{x:40,y:260,width:640,height:130,fill:'none',stroke:'#888','stroke-width':4,opacity:0},b);
 const C=cap(s);
 return{steps:3,set(k){e1.setAttribute('opacity',k>=1?1:0);edges.setAttribute('opacity',k>=1?1:0);e2.setAttribute('opacity',k>=2?1:0);
  C.textContent=['A photo with one pasted object. Press next','Re-save and subtract: original areas change little, edges glow a bit','The pasted box glows brighter: a different compression history','A hint to investigate, not proof. Always compare similar textures'][k]}}},

clone(root){const s=svg(root);E('rect',{x:60,y:40,width:1000,height:500,rx:16,fill:SF},s);
 const patch=(x,y,o)=>{const g=E('g',{transform:`translate(${x},${y})`},s);[[20,30],[70,60],[40,110],[110,20],[120,100]].forEach(([a,b])=>E('circle',{cx:a,cy:b,r:16,fill:'#3f5a35'},g));return g};
 patch(200,150);const cp=patch(640,260);cp.setAttribute('opacity',0);
 const P=[[20,30],[70,60],[40,110],[110,20],[120,100]],ln=P.map(([a,b])=>E('line',{x1:200+a,y1:150+b,x2:640+a,y2:260+b,stroke:OR,'stroke-width':3,opacity:0},s));
 const noise=[[150,420,900,90],[300,480,560,120],[880,420,400,470]].map(([a,b,c,d])=>E('line',{x1:a,y1:b,x2:c,y2:d,stroke:'#555','stroke-width':2,opacity:0},s));
 const C=cap(s),v=mono(s,1100,200,'',{'font-size':28}),v2=mono(s,1100,250,'',{'font-size':28,fill:MU});
 return{steps:3,set(k){cp.setAttribute('opacity',k>=1?1:0);ln.forEach(l=>l.setAttribute('opacity',k>=2?1:0));noise.forEach(l=>l.setAttribute('opacity',k===2?1:0));
  v.textContent=k>=3?'5 pairs share shift (+440, +110)':'';v2.textContent=k>=3?'random matches: all different':'';
  C.textContent=['A field of bushes. Press next','Someone cloned a bush group to fill a gap','ORB matches the image with itself: real clones and a few random pairs','Real clones share one shift vector. Keep those, drop the rest'][k]}}},

vscore(root){const s=svg(root),sc=[0.82,0.74,0.91,0.35,0.88,0.79,0.93,0.69,0.85,0.77];
 const bars=sc.map((v,i)=>{const x=80+i*130;E('rect',{x,y:80,width:110,height:80,rx:8,fill:SF2},s);E('text',{x:x+55,y:130,'text-anchor':'middle',fill:MU,'font-size':22},s,'frame '+(i+1));
  return[E('rect',{x:x+15,y:480,width:80,height:0,fill:OR,style:'transition:all .4s'},s),mono(s,x+55,470,'',{'text-anchor':'middle','font-size':22,fill:AM})]});
 const avg=sc.reduce((a,b)=>a+b)/sc.length,al=E('line',{x1:70,x2:1380,stroke:INK,'stroke-width':3,'stroke-dasharray':'10 8',opacity:0},s),at=mono(s,1400,0,'',{fill:INK}),C=cap(s);
 return{steps:3,set(k){bars.forEach(([r,t],i)=>{const h=k>=1?sc[i]*260:0;r.setAttribute('y',480-h);r.setAttribute('height',h);t.setAttribute('y',470-h);t.textContent=k>=1?sc[i]:''});
  const y=480-avg*260;al.setAttribute('y1',y);al.setAttribute('y2',y);al.setAttribute('opacity',k>=2?1:0);at.setAttribute('y',y+10);at.textContent=k>=2?'avg '+avg.toFixed(2):'';
  C.textContent=['10 sampled frames, faces cropped. Press next','Each face crop gets a fake score from the CNN','Average: one bad frame (0.35) does not decide alone',`Video score ${avg.toFixed(2)}: "likely manipulated", reported with its limits`][k]}}}
};
})();
