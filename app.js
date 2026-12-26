(()=>{
const PAL=[['White muslin','#f7f7f2'],['Navy','#2f4b7c'],['Turkey red','#c8323f'],['Butter','#f6d55c'],['Leaf','#4f8a5b'],['Sky','#9cc4e4'],['Rose','#eea3ab'],['Charcoal','#3a3a44']];
let N=4,col=1,shape=1,sym=2,hist=[];
const blank=()=>range(N*N).map(()=>({a:0,b:0,s:0,r:0}));let cells=blank();
// shapes: 0 square, 1 half-square triangle, 2 quarter triangles, 3 flying goose
const tris=(c)=>{const p=[[0,0],[1,0],[1,1],[0,1]],r=c.r;const P=i=>p[(i+r)%4];
 if(c.s===0)return[[c.a,p]];if(c.s===1)return[[c.b,p],[c.a,[P(0),P(1),P(3)]]];
 if(c.s===2)return[[c.b,p],[c.a,[P(0),P(1),[.5,.5]]],[c.a,[P(2),P(3),[.5,.5]]]];
 const m=[(P(0)[0]+P(1)[0])/2,(P(0)[1]+P(1)[1])/2];return[[c.b,p],[c.a,[m,P(2),P(3)]]]};
const drawBlock=(cs,n)=>{const g=s('svg',{viewBox:`0 0 ${n} ${n}`,'shape-rendering':'geometricPrecision'});cs.forEach((c,i)=>{const x=i%n,y=i/n|0;tris(c).forEach(([k,p])=>g.append(s('polygon',{points:p.map(q=>(q[0]+x)+','+(q[1]+y)).join(' '),fill:PAL[k][1],stroke:'#22304a','stroke-width':.015})))});return g};
const refl={v:c=>({...c,r:c.s===1?[1,0,3,2][c.r]:c.s===3?[0,3,2,1][c.r]:c.s===2?c.r:0}),h:c=>({...c,r:c.s===1?[3,2,1,0][c.r]:c.s===3?[2,1,0,3][c.r]:c.r})};
function put(i,c){const x=i%N,y=i/N|0,set=(x,y,c)=>cells[y*N+x]={...c};set(x,y,c);if(sym>=1)set(N-1-x,y,refl.v(c));if(sym>=2){set(x,N-1-y,refl.h(c));set(N-1-x,N-1-y,refl.h(refl.v(c)))}}
const snap=()=>{hist.push(JSON.stringify(cells));hist.length>60&&hist.shift()};
let painting=null;
function cellAt(e){const[x,y,w,hh]=at(e,$('#b'));return clamp(y/hh*N|0,0,N-1)*N+clamp(x/w*N|0,0,N-1)}
drag($('#b'),{down(e){snap();const i=cellAt(e),c=cells[i];const same=c.s===shape&&c.a===col&&shape>0;put(i,same?{...c,r:(c.r+1)%4}:{a:col,b:shape?(c.a===col?c.b:c.a):col,s:shape,r:0});painting=i;all()},move(e){const i=cellAt(e);if(i===painting)return;painting=i;const c=cells[i];put(i,{a:col,b:shape?(c.a===col?c.b:c.a):col,s:shape,r:c.s===shape?c.r:0});all()}});
const pick=(root,items,cur,set)=>items.forEach((it,i)=>root.append(h('button',{class:it.cls,'aria-pressed':i===cur,'aria-label':it.label,title:it.label,css:it.css||'',onclick(){set(i);$$('button',root).forEach((b,j)=>b.setAttribute('aria-pressed',i===j))}},it.kid)));
pick($('#pal'),PAL.map(p=>({cls:'sw',label:p[0],css:'background:'+p[1]})),col,i=>col=i);
pick($('#pcs'),['Square','Half-square triangle','Hourglass','Flying goose'].map((l,i)=>({cls:'pc',label:l,kid:(()=>{const g=drawBlock([{a:1,b:0,s:i,r:0}],1);return g})()})),shape,i=>shape=i);
pick($('#sym'),['Off','Left and right','All four corners'].map(l=>({cls:'btn',label:l,kid:l})),sym,i=>sym=i);
const B=(n,t)=>{const c=[];t.split(' ').forEach(r=>r.match(/..../g).forEach(q=>c.push({s:+q[0],a:+q[1],b:+q[2],r:+q[3]})));return{n,c}};
const mk=(n,f)=>({n,c:range(16).map(i=>f(i%4,i/4|0))});const Z=(s,a,b,r)=>({s,a,b,r}),q=(x,y)=>[(x<2?0:1),(y<2?0:1)];
const out=(x,y)=>[[0,1],[3,2]][y<2?0:1][x<2?0:1];
const ST=[mk('Friendship star',(x,y)=>((x==1||x==2)&&(y==1||y==2))?Z(0,2,2,0):((x+y)%2?Z(1,1,0,(x>y?1:x<y?3:0)):Z(0,0,0,0))),
mk('Sawtooth star',(x,y)=>{const c=x>0&&x<3&&y>0&&y<3;if(c)return Z(0,3,3,0);if((x==0||x==3)&&(y==0||y==3))return Z(0,0,0,0);return Z(1,1,0,y==0?(x==1?1:0):y==3?(x==1?2:3):x==0?(y==1?3:0):(y==1?2:1))}),
mk('Pinwheel',(x,y)=>Z(1,(x+y)%2?2:5,0,[[0,1],[3,2]][y%2][x%2])),
mk('Broken dishes',(x,y)=>Z(1,1,6,(x+y)%2?1:0)),
mk('Diamond in a square',(x,y)=>(x>0&&x<3&&y>0&&y<3)?Z(0,4,4,0):((x==0||x==3)&&(y==0||y==3))?Z(1,0,4,out(x,y)):Z(0,3,3,0)),
mk('Hourglass',(x,y)=>(x+y)%2?Z(2,2,0,1):Z(2,1,0,0)),
mk('Checkerboard',(x,y)=>(x+y)%2?Z(0,1,1,0):Z(0,5,5,0)),
mk('Flying geese',(x,y)=>Z(3,x%2?2:1,0,x%2?2:0)),
mk('Log cabin',(x,y)=>{const d=Math.max(Math.abs(x-1.5),Math.abs(y-1.5));return d<1?Z(0,2,2,0):(x+y<3?Z(0,3,3,0):x+y==3?Z(1,3,1,0):Z(0,1,1,0))}),
mk('Bow tie',(x,y)=>{const a=(x<2)===(y<2);return a?Z(0,6,6,0):Z(1,0,7,(x<2)?((x+y)%2?1:0):((x+y)%2?3:2))}),
mk('Yankee puzzle',(x,y)=>Z(1,(x<2)!==(y<2)?1:2,0,(x*3+y)%4)),
mk('Churn dash',(x,y)=>{const e=(x==0||x==3)&&(y==0||y==3);if(e)return Z(1,0,4,out(x,y));if(x>0&&x<3&&y>0&&y<3)return Z(0,0,0,0);return Z(0,4,4,0)})];
ST.forEach(t=>$('#st').append(h('button',{onclick(){snap();cells=t.c.map(c=>({...c}));all();scrollTo({top:0})}},drawBlock(t.c,4),t.n)));
cells=ST[1].c.map(c=>({...c}));
const val=()=>{const[w,hh]=$('#size').value.split(',').map(Number);return{w,hh,inch:+$('#inch').value,turn:+$('#turn').value,sash:+$('#sash').value}};
const redraw=fit($('#q'),(x,W,H)=>{const v=val(),pad=v.sash?v.sash*.5+1.5:1.5,uw=v.w*v.inch+(v.w-1)*v.sash+pad*4,uh=v.hh*v.inch+(v.hh-1)*v.sash+pad*4,k=Math.min(W/uw,H/uh);x.clearRect(0,0,W,H);x.save();x.translate((W-uw*k)/2,(H-uh*k)/2);x.scale(k,k);x.fillStyle=PAL[2][1];x.fillRect(0,0,uw,uh);x.fillStyle=PAL[0][1];x.fillRect(pad,pad,uw-2*pad,uh-2*pad);
for(let j=0;j<v.hh;j++)for(let i=0;i<v.w;i++){x.save();x.translate(pad*2+i*(v.inch+v.sash)+v.inch/2,pad*2+j*(v.inch+v.sash)+v.inch/2);const r=v.turn===1?(i+j)%2:v.turn===2?[[0,1],[3,2]][j%2][i%2]:0;x.rotate(r*Math.PI/2);const u=v.inch/N;x.translate(-v.inch/2,-v.inch/2);cells.forEach((c,n)=>tris(c).forEach(([kk,p])=>{x.beginPath();p.forEach((q,m)=>x[m?'lineTo':'moveTo']((q[0]+n%N)*u,(q[1]+(n/N|0))*u));x.closePath();x.fillStyle=PAL[kk][1];x.strokeStyle=PAL[kk][1];x.lineWidth=.04;x.fill();x.stroke()}));
x.strokeStyle='rgba(34,48,74,.25)';x.lineWidth=.08;x.setLineDash([.4,.3]);x.strokeRect(.4,.4,v.inch-.8,v.inch-.8);x.restore()}x.restore()});
function cut(){const v=val(),blocks=v.w*v.hh,u=v.inch/N,m={};const add=(k,name,size,n)=>{const id=k+name;m[id]=m[id]||{k,name,size,n:0};m[id].n+=n};
cells.forEach(c=>{if(c.s===0)add(c.a,'squares',u+.5,blocks);if(c.s===1){add(c.a,'squares, cut once corner to corner',u+.875,blocks/2);add(c.b,'squares, cut once corner to corner',u+.875,blocks/2)}if(c.s===2){add(c.a,'squares, cut twice corner to corner',u+1.25,blocks/2);add(c.b,'squares, cut twice corner to corner',u+1.25,blocks/2)}if(c.s===3){add(c.a,'goose triangles from squares',u+1.25,blocks/2);add(c.b,'side triangles from squares',u+.875,blocks)}});
const by={};Object.values(m).forEach(o=>(by[o.k]=by[o.k]||[]).push(o));const fr=x=>{const w=Math.floor(x),f=Math.round((x-w)*8);return f===8?w+1:f?`${w||''} ${['','⅛','¼','⅜','½','⅝','¾','⅞'][f]}`.trim():''+w};
$('#cut').replaceChildren(...Object.entries(by).map(([k,l])=>{let inches=0;l.forEach(o=>{const per=Math.floor(40/o.size);inches+=Math.ceil(Math.ceil(o.n)/per)*o.size});const yd=Math.ceil(inches*1.1/36*8)/8;return h('tr',{},h('td',{},h('i',{css:'background:'+PAL[k][1]+';border:1px solid #22304a'}),PAL[k][0]),h('td',{},...l.map(o=>h('div',{},`${Math.ceil(o.n)} ${o.name}, ${fr(o.size)}″`))),h('td',{},fr(yd)+' yd'))}));
const W=v.w*v.inch+(v.w-1)*v.sash+6,H=v.hh*v.inch+(v.hh-1)*v.sash+6;$('#fin').textContent=`Finished quilt: about ${W}″ × ${H}″ with a 3″ border. Sizes include quarter-inch seams, 40″ usable fabric width and 10% extra. Sashing, border and backing are not in this list.`}
function all(){$('#b').replaceChildren(drawBlock(cells,N));redraw();cut();store.set('c',cells)}
$$('.ctl select,.ctl input').forEach(e=>e.addEventListener('input',all));
$('#undo').onclick=()=>{if(hist.length){cells=JSON.parse(hist.pop());all()}else toast('Nothing to undo')};
$('#clr').onclick=()=>{snap();cells=blank();all()};
$('#rnd').onclick=()=>{snap();const r=rng(Date.now()),p=r.shuffle([1,2,3,4,5,6,7]).slice(0,3),o=sym;sym=2;for(let y=0;y<2;y++)for(let x=0;x<2;x++)put(y*4+x,{s:r.pick([0,1,1,1,2,3]),a:r.pick(p),b:r()<.6?0:r.pick(p),r:r.int(4)});sym=o;all()};
$('#exp').onclick=()=>save('quilt-block.svg',new XMLSerializer().serializeToString(drawBlock(cells,N)),'image/svg+xml');
const sv=store.get('c');if(sv&&sv.length===16)cells=sv;all();
})();
