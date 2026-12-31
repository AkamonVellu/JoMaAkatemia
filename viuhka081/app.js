const $=id=>document.getElementById(id),c=$('c'),g=c.getContext('2d'),photos=Array.from({length:14},()=>new Image()),logo=new Image(),ids=[0,1,2,3,4,5,6,7];
const colors={Musta:'#18191f',Lime:'#a5ed00',Punainen:'#fa413c',Sininen:'#0758ce',Pinkki:'#ff9cce',Violetti:'#997bd6',Keltainen:'#ffda00',Valkoinen:'#f8faf6',Oranssi:'#ff8416',Vihreä:'#21de16'};
const sets=['Musta Lime Punainen Sininen Pinkki Violetti Keltainen Valkoinen','Sininen Musta Violetti Oranssi Keltainen Vihreä Pinkki Valkoinen'].map(x=>x.split(' '));
let s=0,a,z,k=0,drag=null,mode=true,cover=false,timer,count,score,correct,ready;
const label=i=>sets[s][i],norm=x=>(x+360)%360,topAt=i=>z.slice().reverse().find(j=>a[i]===a[j]);
let coach=0,x,y,order=[],pose=0,sheet,col,row,scale;
const pivots=[[[139,149],[131,370]],[[392,145],[396,398]],[[114,139],[135,406]],[[371,145],[365,406]]],logos=[[375,230],[326,239],[264,251],[211,243]],factor=1254/508;
let dx=0,dy=0;let grip=false,held=2,theta,tx,ty,sz,dir;
const points=[
[[250,253,425,217,391,289],[259,459,431,405,391,289],[400,257,217,223,391,289],[414,462,245,400,391,289]],
[[238,250,397,218,371,305],[240,433,397,374,371,305],[391,257,229,224,371,305],[395,435,233,369,371,305]]];
let mid=false,down=false;
const centers=[[306,335,350,206],[333,371,383,225],[170,383,215,234],[232,391,274,258]];
const matrix=[]
for(let hand=0;hand<2;hand++)for(let loc=0;loc<4;loc++)for(let gesture=0;gesture<(loc===1?8:7);gesture++){
const d=6*hand,base=[[2,0,2,2,1,2,32],[21,16,18,20,17,19,21,13+hand*2],[31,28,31,30,29,31,31],[5,3,5,5,4,5,33]][loc][gesture]
matrix.push({hand,loc,gesture,raw:gesture===7?base:base+d})}
let loc,gesture,orient=0,hand,variant=0
const extra=[[[52,202],[52,202],[52,202],[52,202],[173,65],[147,396]],[[487,200],[487,200],[487,200],[487,200],[307,69],[384,393]],[[28,181],[28,181],[28,181],[28,181],[202,70],[151,366]],[[484,194],[484,194],[484,194],[484,194],[306,94],[363,378]]]
function choose(n,index=variant){
variant=index
let entry=matrix[index],p=entry.raw
;({loc,gesture,hand}=entry)
if(loc!==3&&orient===3)orient=0
grip=p>=12&&p<16;mid=p>=16&&p<28;
coach=n;pose=p;sheet=n*2+Math.floor(p/6);col=Math.floor(p/3)%2;row=p%3;
let [u,v]=pivots[p>=12?0:sheet][col];if(!sheet)v-=row*1.5;
x=(u-2)*factor;y=(v-2)*factor;scale=398/357;
if(grip){
sheet=4+n;col=p%2;row=p>=14?1:0;dir=row?-1:1;sz=1254/623;
let [u,v,b,d]=points[n][p-12];x=(u-2)*sz;y=(v-2)*sz;tx=(b-2)*sz;ty=(d-2)*sz;
theta=norm(Math.round(Math.atan2(tx-x,y-ty)*180/Math.PI));
}
if(mid){sheet=6+n*2+Math.floor((p-16)/6);col=(p-16)%2;row=Math.floor((p-16)%6/2);let [u,v]=centers[sheet-6];x=(u-2)*factor;y=(v-2)*factor}
if(p>=28){sheet=10+n*2+Math.floor((p-28)/6);col=p%2;row=Math.floor((p-28)%6/2);let [u,v]=extra[sheet-10][(p-28)%6];x=(u-2)*factor;y=(v-2)*factor}
let margin=v=>Math.min(1155-v,Math.max(405-v,153))
dx=Math.round(margin(x));dy=Math.round(margin(y));x+=dx;y+=dy;if(grip){tx+=dx;ty+=dy}
if(mode)return; $('gripbar').hidden=!grip;$('help').textContent=grip?'Otelapa pysyy sormien kohdalla. Vaihda väriä valikosta.':'Vedä lapoja päällekkäin. Vähintään viisi väriä jää näkyviin.'
$('hand').selectedIndex=hand;$('heightPick').selectedIndex=loc;$('free').options[7].disabled=loc!==1;$('free').selectedIndex=gesture
$('orientation').options[1].disabled=grip&&dir===1;$('orientation').options[2].disabled=grip&&dir===-1
$('orientation').options[3].disabled=loc!==3;$('orientation').selectedIndex=orient
$('number').textContent='Asento '+(index+1)+' / 58'
;['jere','aleksi'].forEach((id,i)=>$(id).classList.toggle('on',i===n));if(a&&!mode)openAll()}
for(let id of ['hand','heightPick','free'])$(id).onchange=()=>{
let h=$('hand').selectedIndex,t=$('heightPick').selectedIndex,f=$('free').selectedIndex
if(t!==1&&f===7)f=0
choose(coach,h*29+[0,7,15,22][t]+f)}
$('orientation').onchange=()=>{orient=$('orientation').selectedIndex;choose(coach)}
$('step').onclick=()=>choose(coach,(variant+1)%58)
$('jere').onclick=()=>choose(0);$('aleksi').onclick=()=>choose(1);
const frame=document.createElement('canvas');frame.width=frame.height=508
let cacheKey=-1
function corrected(){
 if(cacheKey===pose)return frame
 const b=frame.getContext('2d'),src=photos[12],u=col*512+2,v=row*512+2
 b.setTransform(-1,0,0,1,508,0);b.drawImage(src,u,v,508,508,0,0,508,508)
 b.resetTransform()
 for(let [left,top,w,h] of [[103,191,56,28],[185,191,52,36],[119,251,114,97],[235,92,155,37]]){
  let x=508-left-w
  let old=b.getImageData(x,top,w,h)
  b.drawImage(src,u+left,v+top,w,h,x,top,w,h)
  let fresh=b.getImageData(x,top,w,h)
  for(let i=0;i<w*h;i++){
   let edge=Math.min(i%w,w-1-i%w,Math.floor(i/w),h-1-Math.floor(i/w))
   let weight=Math.min(1,edge/6)
   for(let j=i*4;j<i*4+3;j++)fresh.data[j]=old.data[j]*(1-weight)+fresh.data[j]*weight
  }
  b.putImageData(fresh,x,top)
 }
 cacheKey=pose;return frame
}
const scene=document.createElement('canvas')
scene.width=scene.height=1560
let sceneID=-1
function compose(b){
 const middle=(gesture===2||gesture===5)&&loc!==1
 const spread=gesture===3&&(loc===0||loc===3)
 const rest=gesture===0&&(loc===1||loc===2)
 if(!middle&&!spread&&!rest)return
 const group=coach*2+hand
 // Measurements at half source resolution, with the free hand on the right.
 const metrics=[
 [[221,223,210,90],[210,216,195,83],[228,214,214,83]],
 [[170,226,151,94],[157,224,132,88],[226,219,207,88]],
 [[165,229,150,99],[151,226,130,97],[230,214,207,81]],
 [[228,226,214,104],[211,226,191,98],[223,220,207,91]]
 ][group][loc===1?1:loc===2?2:0]
 let [wrist,cuff,edge,shoulder]=metrics
 let unit=2*factor
 b.save();b.translate(dx+(hand?1254:0),dy);b.scale(hand?-unit:unit,unit);b.translate(-1,-1)
 const patch=document.createElement('canvas');patch.width=patch.height=512
 const p=patch.getContext('2d',{willReadFrequently:true})
 function photo(id,col,row,flip){
 p.setTransform(flip?-1:1,0,0,1,flip?512:0,0)
 p.drawImage(photos[id],col*512,row*512,512,512,0,0,512,512)
 p.resetTransform()
 }
 function mask(left,top,right,bottom,sleeve){
 const data=p.getImageData(0,0,512,512),v=data.data
 for(let j=0;j<512;j++)for(let i=0;i<512;i++){
 let k=(j*512+i)*4,r=v[k],g=v[k+1],bl=v[k+2],x=i/2,y=j/2
 let inside=x>=left&&x<right&&y>=top&&y<bottom
 let skin=r>95&&g>51&&r>g*1.12&&g>bl+7&&r-bl>26
 let red=sleeve&&r>65&&r>g*1.9&&r>bl*1.6
 if(!inside||!(skin||red))v[k+3]=0
 }
 p.putImageData(data,0,0)
 }
 function erase(points){
 b.save();b.beginPath();for(let [x,y] of points)b.lineTo(x,y);b.closePath();b.clip()
 
 if(loc===2&&middle){
 const src=photos[sheet]
 let start=sheet===10?3:512-108
 b.drawImage(src,start,1026,106,508,edge-12,1,270-edge,254)
 }else if(rest||spread){
 b.drawImage(photos[13],855,889,124,111,wrist-24,cuff-2,56,62)
 }else {
 const base=photos[sheet]
 b.drawImage(base,(hand?2:512-54)+col*512,row*512+2,sheet===3?19:52,508,edge-12,1,270-edge,254)
 }
 b.restore()
 }
 if(middle){
 let inner=edge-3
 erase([[edge,shoulder+21],[inner,shoulder+47],[inner+3,204],[wrist-12,256],[wrist+16,256],[wrist+19,shoulder+21]])
 photo(6+group,gesture===5?1:0,1,hand)
 const start=[184,133,130,185][group],baseY=[90,88,96,98][group]
 mask(start,baseY-4,256,baseY+54,true)
 let anchor=edge-(loc===2?14:11),available
 available=(hand?dx:1560-dx-1254)/unit+254-anchor
 let ratio=Math.min(1.05,available/(256-start))
 let split=gesture===5?231:213
 let len=(256-start)*ratio,tip=Math.min(len*.63,(256-split)*1.02)
 b.drawImage(patch,start*2,(baseY-4)*2,(split-start)*2,116,anchor,shoulder-4,len-tip+.4,58)
 b.drawImage(patch,split*2,(baseY-4)*2,(256-split)*2,116,anchor+len-tip,shoulder-4,tip,58)
 }else{
 erase([[wrist-11,cuff],[wrist+12,cuff],[wrist+19,253],[wrist-11,253]])
 if(rest){
 photo(coach*2+hand,0,2,hand)
 let [cx,cy]=[[221,223],[170,226],[165,229],[228,226]][group]
 mask(cx-12,cy-2,cx+13,256,false)
 b.drawImage(patch,(cx-12)*2,(cy-2)*2,50,(258-cy)*2,wrist-12,cuff-2,25,258-cy)
 }else{
 photo(10,0,1,false);mask(206,211,255,255,false)
 b.drawImage(patch,412,422,98,88,wrist-22,cuff-2,47,41)
 }
 }
 b.restore()
}

function stadium(){
 if(sceneID!==coach*58+variant){
 const b=scene.getContext('2d'),left=Math.round(dx),top=Math.round(dy),size=1254
 b.imageSmoothingQuality='high'
 if(sheet===12)b.drawImage(corrected(),left,top,size,size)
 else b.drawImage(photos[sheet],col*(grip?627:512)+2,row*(grip?627:512)+2,grip?623:508,grip?623:508,left,top,size,size)
 const right=left+size,bottom=top+size
 // Continue the scene from a clear strip of the same stand in another pose.
 let seed=coach*58+variant+1;const rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const tile=document.createElement('canvas');tile.width=tile.height=size
 const t=tile.getContext('2d')
 function sample(index){
 const step=grip?627:512
 t.drawImage(photos[sheet],index%2*step+2,Math.floor(index/2)*step+2,step-4,step-4,0,0,size,size)
 }
 function repeat(dest,src,band,span,reverse){
 for(let off=0;off<span;off+=band){
 b.save();b.beginPath();b.rect(reverse?dest-span:dest,top,span,size);b.clip()
 b.translate(dest+(reverse?-off:off),top)
 if(reverse)b.scale(-1,1)
 if(off/band%2){b.translate(band,0);b.scale(-1,1)}
 if(src){b.translate(band,0);b.scale(-1,1)}
 b.drawImage(tile,src?size-band:0,0,band,size,0,0,band,size);b.restore()
 }
 }
 for(let r of [0,1]){
 let span=r?1560-right:left;if(span<=0)continue
 let side=sheet===12?1-r:r
 let [idx,band]=[
 [[0,174],[4,64]],[[4,42],[0,105]],[[1,100],[4,96]],[[4,20],[1,190]],
 [[1,180],[3,170]],[[1,180],[3,180]],
 [[0,290],[5,140]],[[5,55],[0,42]],[[0,33],[5,126]],[[5,134],[0,295]],
 [[4,300],[1,29]],[[3,32],[4,300]],[[3,32],[4,300]],[[3,32],[4,300]]
 ][sheet][side]
 sample(idx)
 repeat(r?right:left,side,band,span,!r)
 }
 // Dark upper roof, sampled above the players.
 if(top>0){
 const roof=b.getImageData(0,top,1560,1).data
 let sky=b.createImageData(1560,top),p=sky.data
 for(let j=0;j<top;j++)for(let i=0;i<1560;i++){
 let k=4*(j*1560+i),fade=(1-j/top),grain=rng()*4-2
 for(let channel=0;channel<3;channel++)p[k+channel]=roof[4*i+channel]*(1-.65*fade)+grain
 p[k+3]=255
 }
 b.putImageData(sky,0,0)
 }
 if(bottom<1560){
 const h=1560-bottom,band=b.getImageData(0,bottom-110,1560,110).data
 const ground=b.createImageData(1560,h),p=ground.data
 let candidates=[]
 for(let i=0;i<1560-48;i+=8){
 let ok=true
 for(let j=0;j<110&&ok;j+=3)for(let l=0;l<48;l+=3){
 let k=4*(j*1560+i+l)
 if(band[k]<95||band[k+1]<48||band[k+1]>band[k]*.88||band[k+1]>165){ok=false;break}
 }
 if(ok)candidates.push(i)
 }
 const blocks=Array.from({length:34},()=>candidates[Math.floor(rng()*candidates.length)]||0)
 for(let j=0;j<h;j++)for(let i=0;i<1560;i++){
 let k=4*(j*1560+i),last=4*(109*1560+i),src=4*((109-j%108)*1560+blocks[Math.floor(i/48)]+i%48)
 let cloth=band[last]<85&&band[last+1]<78
 let tex=4*((109-j%28)*1560+i)
 let blend=Math.min(1,j/6)
 for(let channel=0;channel<3;channel++)p[k+channel]=band[last+channel]*(1-blend)+blend*(cloth?band[last+channel]*.6+Math.min(80,band[tex+channel])*.4:band[src+channel])
 p[k+3]=255
 }
 b.putImageData(ground,0,bottom)
 }
 compose(b)
 sceneID=coach*58+variant
 }
 g.drawImage(scene,0,0)
}

function draw(){
let img=photos[sheet];
if(cover){g.fillStyle='#253337';g.fillRect(0,0,1560,1560);g.fillStyle='#ffced2';g.font='bold 74px system-ui';g.textAlign='center';g.fillText('Vastaa nyt',780,790);return}
if(!img||!img.naturalWidth)return;
const sx=col*(grip?627:512)+2,sy=row*(grip?627:512)+2,L=grip?623:508;
const paint=()=>sheet===12?g.drawImage(corrected(),dx,dy,1254,1254):g.drawImage(img,sx,sy,L,L,dx,dy,1254,1254)
stadium()
for(let i of z){if(topAt(i)!==i)continue;let n=label(i);g.save();g.translate(x,y);g.scale(scale,scale);g.rotate(a[i]*Math.PI/180);
g.beginPath();g.moveTo(-17,0);g.lineTo(-31,-326);g.arc(0,-326,31,Math.PI,2*Math.PI);g.lineTo(17,0);g.arc(0,0,17,0,Math.PI);g.closePath();g.fillStyle=colors[n];g.shadowColor='#0006';g.shadowBlur=6;g.fill();g.shadowBlur=0;let grad=g.createLinearGradient(-32,0,32,0);grad.addColorStop(0,'#0002');grad.addColorStop(.45,'#fff2');grad.addColorStop(1,'#0001');g.fillStyle=grad;g.fill();g.strokeStyle='#eee';g.lineWidth=1.5;g.stroke();
let dot=n==='Musta'?'#ffda00':!s&&n==='Punainen'?'white':!s&&n==='Keltainen'?'#ff419f':null;
if(dot){g.fillStyle=dot;g.beginPath();g.arc(0,-321,22,0,7);g.fill()}
if(n==='Lime'||n==='Valkoinen'){g.translate(0,-267);g.rotate(a[i]>180?-Math.PI/2:Math.PI/2);g.fillStyle='#fffffff0';g.beginPath();g.roundRect(-75,-17,150,34,11);g.fill();g.fillStyle=n==='Lime'?'#20964b':'#165cb3';g.font='italic 900 20px Arial,sans-serif';g.textAlign='center';g.fillText('S  MAAKUNTA',0,7,140)}
g.restore()}
g.save();g.beginPath();g.arc(x,y,11,0,Math.PI*2);let metal=g.createRadialGradient(x-4,y-4,1,x,y,12);metal.addColorStop(0,'#fff');metal.addColorStop(.58,'#888');metal.addColorStop(1,'#ddd');g.fillStyle=metal;g.fill();g.restore();
if(grip){
for(const [cx,cy,sign,tip] of [[tx,ty,dir,true],[x,y,-dir,false]]){
const left=Math.floor(cx)-78,top=Math.floor(cy)-40;
let area=g.getImageData(left,top,156,80),pix=area.data;
g.save();g.beginPath();g.rect(left,top,156,80);g.clip();paint();g.restore();
const raw=g.getImageData(left,top,156,80).data;
for(let j=0;j<80;j++)for(let i=0;i<156;i++){
let u=(i+left-cx)*sign,v=j+top-cy,b=(j*156+i)*4;
let r=raw[b],green=raw[b+1],blue=raw[b+2];
if(u<(tip?-2:7)||green<43||r<green*1.03||blue>green+4)continue;
if(tip)v+=u*[.02,.16,-.08,-.13,.14,.59,.06,.65][coach*4+pose-12];let edge=tip?Math.min(u+2,Math.sqrt(Math.max(0,144-Math.max(0,11-u)**2))+Math.max(0,u-12)*.28-Math.abs(v+1)):Math.min(u-7,14+u*.16-Math.abs(v));
let alpha=Math.min(1,Math.max(0,edge/2),(green-43)/12,(r-blue)/24);
if(alpha>0)for(let k=0;k<3;k++)pix[b+k]=pix[b+k]*(1-alpha)+raw[b+k]*alpha
}
g.putImageData(area,left,top)}
return}
g.save();g.translate(x,y);g.scale(factor*(sheet%2?-1:1),factor);g.beginPath();g.moveTo(-2,4);g.lineTo(-8,2);g.lineTo(-17,9);g.lineTo(-14,15);g.lineTo(-6,11);g.closePath();g.clip();g.setTransform(1,0,0,1,0,0);paint();g.restore();
}
function arrange(random,num=8,slot=0){
 let pool=ids.filter(i=>i!==held)
 if(random)mix(pool)
 const sign=dir,anchor=diff(theta,0)
 let list=[]
 if(orient===0){
 for(let j=0;j<num;j++)list.push(norm(theta-sign*Math.round(148*j/(num-1))))
 }else{
 orient=dir===1?2:1
 let before=Math.min(slot,Math.floor((anchor-5)/14))
 before=Math.max(before,num-1-Math.floor((176-anchor)/14))
 let after=num-1-before
 for(let j=-before;j<=after;j++){
 let t=anchor+(j<0?j*Math.min(26,(anchor-5)/before):j>0?j*Math.min(26,(176-anchor)/after):0)
 list.push(norm(Math.round(sign*t)))
 }
 }
 a=[];a[held]=theta
 list=list.filter(t=>t!==theta)
 pool.forEach((v,j)=>a[v]=list[j%list.length])
 z=pool.concat(held)
 if($('orientation'))$('orientation').selectedIndex=orient
}
$('held').onchange=()=>{let j=+$('held').value;[a[j],a[held]]=[a[held],a[j]];held=k=j;update()};
let previous
function update(){
if(new Set(a).size<5&&previous)a=previous.slice()
previous=a.slice()

if(grip){
a[held]=theta;z=z.filter(i=>i!==held).concat(held);
$('held').innerHTML=ids.map(i=>'<option value="'+i+'">'+label(i)+'</option>').join('');$('held').value=held}
for(let id of ['angle','front','back'])$(id).disabled=grip&&k===held;
draw();if(!mode)explain();$('chips').innerHTML=ids.map(i=>'<button title="'+label(i)+'" aria-label="'+label(i)+'" class="'+(k===i?'sel':'')+'" style="background:'+colors[label(i)]+'"></button>').join('');$('side').textContent='Puoli '+(s?'B':'A')+' ⇄';$('nameTag').textContent=label(k);$('degrees').textContent=a[k]+'°';$('angle').value=a[k];$('info').textContent=new Set(a).size+' / 8 näkyvissä. '+(topAt(k)!==k?'Valittu lapa on piilossa.':'Valitse piilossa oleva lapa väririviltä ja siirrä sitä säätimellä.')}
function tilt(){return [0,-90,90,180][orient]}
function openAll(){a=ids.map(i=>norm(tilt()-77+i*22));z=ids.slice();if(grip)arrange(false,8,orient?3:0);update()}
function shuffle(){if(grip){held=Math.floor(Math.random()*8);arrange(true,5+Math.floor(Math.random()*4),Math.floor(Math.random()*6));update();return}
let num=pick(mode?[5,6,7]:[5,6,7,8]);a=[];z=ids.slice()
mix(ids.slice()).forEach((v,i)=>a[v]=norm(tilt()-76+Math.round(152*(i%num)/(num-1))));update()}
$('chips').onclick=e=>{let i=[...$('chips').children].indexOf(e.target);if(i>=0){k=i;update()}};
$('angle').oninput=e=>{a[k]=+e.target.value;update()};
$('front').onclick=()=>{z=z.filter(i=>i!==k).concat(k);update()};
$('back').onclick=()=>{z=[k,...z.filter(i=>i!==k)];update()};
$('side').onclick=()=>{s=1-s;openAll()};$('reset').onclick=openAll;$('random').onclick=()=>{orient=pick([0,1,2,3]);choose(coach,pick(matrix.map((_,i)=>i)));shuffle()};
function windowPivot(){return [x,y]}
function pos(e){let X=windowPivot()[0],Y=windowPivot()[1];let r=c.getBoundingClientRect(),x=(e.clientX-r.left)*1560/r.width-X,y=(e.clientY-r.top)*1560/r.height-Y;return [norm(Math.round(Math.atan2(x,-y)*180/Math.PI)),Math.hypot(x,y)/scale]}
const diff=(x,y)=>Math.abs(norm(x-y+180)-180);
c.onpointerdown=e=>{if(mode||drag!==null)return;let [d,r]=pos(e);if(r<50||r>370)return;let i=z.slice().reverse().find(i=>diff(d,a[i])<Math.atan(38/r)*57.3);if(i==null)return;k=i;if(grip&&i===held){update();return}drag=e.pointerId;c.setPointerCapture(drag);update()};
c.onpointermove=e=>{if(drag===e.pointerId){a[k]=pos(e)[0];update()}};
c.onlostpointercapture=()=>{drag=null;let i=ids.find(i=>i!==k&&diff(a[i],a[k])<6);if(i!=null)a[k]=a[i];update()};
const names=['Lento','VP','Sikalento','Kielto (vapaa yritys)','3/4','EVM','En tiedä']
const pick=l=>l[Math.floor(Math.random()*l.length)], mix=l=>{for(let i=l.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l}
const palette=[...new Set(sets.flat())]
function situation(){
 $('situation').hidden=kind===1||kind===6
 $('situation').innerHTML='Pesät '+[1,2,3].map(n=>'<span class="'+(bases&(1<<(n-1))?'runner':'')+'">'+n+'</span>').join('')+'<b>'+(third?'Etenijä 3. pesällä':'3. pesä tyhjä')+'</b>'
}
let photosLoaded=false
let third=false,bases=0,kind=0,runId,idx,startTime,user,teamId,access,epoch=0,reviewTimer,review=0
const config=window.VIUHKA,url=config.url.replace(/\/$/,'')
function error(msg=''){$('error').hidden=!msg;$('error').textContent=msg}
async function request(path,data,auth=access){
 const res=await fetch(url+path,{method:'POST',headers:{apikey:config.key,'Content-Type':'application/json',...(auth?{Authorization:'Bearer '+auth}:{})},body:JSON.stringify(data),signal:AbortSignal.timeout(30000)})
 if(!res.ok){
 if(res.status===401&&auth)reset()
 throw Error(({'400':'Tarkista syöttämäsi tiedot.','401':'Kirjaudu uudelleen.','403':'Käyttöoikeus puuttuu.','409':'Tilanne on jo käsitelty. Keskeytä ja aloita uusi sarja.','422':'Tunnus ei kelpaa, se on jo käytössä tai salasana ei täytä vaatimuksia.','425':'Odota katseluajan päättymistä.','429':'Liian monta yritystä. Odota hetki.'})[res.status]||'Palveluun ei saatu yhteyttä.')
 }
 return res.status===204?null:res.json()
}
const api=(op,data={})=>request('/functions/v1/viuhka',{op,team:teamId,...data})
function action(node,fn,ev='onclick'){
 node[ev]=async e=>{
 e.preventDefault();if(node.disabled)return
 let btn=node.tagName==='FORM'?node.querySelector('button'):node
 if(btn.disabled)return
 btn.disabled=true;error()
 try{await fn(e)}catch(ex){error(ex.message||'Yhteysvirhe.')}finally{btn.disabled=false}
 }}
function reset(){
 $('flagDialog').close();$('flagForm').reset();feedbackTarget=null
 ++epoch;clearInterval(timer);clearTimeout(reviewTimer);user=access=teamId=runId=null
 $('passwordBox').hidden=true;$('changePassword').reset();$('login').reset();$('add').reset();$('login').hidden=false
 for(let id of ['account','stage','admin','data'])$(id).hidden=true
 for(let id of ['members','data','teams','identity','q','status','answers','verdict','saved'])$(id).replaceChildren()
 document.body.classList.remove('running');g.clearRect(0,0,c.width,c.height);mode=true
 photosLoaded=false;sceneID=cacheKey=-1
 for(let im of [...photos,logo])im.removeAttribute('src')
 for(let layer of [frame,scene])layer.getContext('2d').clearRect(0,0,layer.width,layer.height)
}
function page(id){
 flagState(id==='edit');feedbackTarget=null
 ++epoch;clearInterval(timer);clearTimeout(reviewTimer);review++;mode=id!=='edit';runId=null;ready=cover=false
 document.body.classList.remove('running')
 for(let el of $('nav').children)el.classList.toggle('on',el.id===id)
 $('passwordBox').hidden=id!=='history';$('changePassword').reset();$('passResult').textContent='';$('stage').hidden=!['train','edit'].includes(id)
 $('admin').hidden=id!=='manage';$('data').hidden=!['history','report','feedback'].includes(id)
 $('test').hidden=id!=='train';$('panel').hidden=$('picks').hidden=id!=='edit'
 $('setup').hidden=false;$('q').textContent=''
 for(let el of ['answers','time','stop','situation'])$(el).hidden=true
 if(!$('stage').hidden){s=sets[0].includes(user.mv)?0:1;orient=0;choose(0,0);if(mode||!a)openAll()}
}
async function loadTeam(){
 const id=++epoch;teamId=$('teams').value
 const me=await api('me');if(epoch!==id)return
 if(!photosLoaded){
 const raw=Uint8Array.from(atob(photoBundle),x=>x.charCodeAt(0))
 const key=await crypto.subtle.importKey('raw',Uint8Array.from(atob(me.media),x=>x.charCodeAt(0)),{name:'AES-GCM'},false,['decrypt'])
 const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:raw.slice(0,12)},key,raw.slice(12))
 if(epoch!==id)return
 const assets=JSON.parse(new TextDecoder().decode(bytes))
 await Promise.all([...photos,logo].map((im,i)=>{im.src=assets[i];return im.decode()}))
 if(epoch!==id)return
 photosLoaded=true
 }
 delete me.media
 user=me
 $('identity').textContent=me.name+' · '+(me.staff?'Valmennus':'Pelaaja')
 for(let k of ['manage','report','edit','feedback'])$(k).hidden=!me.staff
 $('status').textContent='Merkkiväri · '+me.mv+(me.special?' · 3/4-pelaaja':'')+(!me.configured?' · Sopimattomat sisäotteet ohitetaan.':'')
 $('mv').value=me.mv;$('policy').selectedIndex=me.policy||0
 $('add').reset();$('saved').textContent='';$('members').replaceChildren();$('data').replaceChildren()
 page('train')
}
action($('login'),async()=>{
 let name=$('username').value.toLowerCase().trim()
 if(!name.includes('@'))name+='@viuhka.invalid'
 let password=$('password').value;$('password').value=''
 let data
 try{data=await request('/auth/v1/token?grant_type=password',{email:name,password},null)}catch{throw Error('Kirjautuminen epäonnistui. Tarkista tunnus, salasana ja palveluyhteys.')}
 access=data.access_token
 try{
 const teams=await api('teams')
 if(!teams.length)throw Error('Ei aktiivista joukkuetta. Ota yhteyttä valmennukseen.')
 $('teams').replaceChildren(...teams.map(t=>new Option(t.name,t.id)))
 await loadTeam();$('account').hidden=false;$('login').hidden=true
 }catch(e){reset();throw e}
},'onsubmit')
action($('out'),async()=>{let t=access;reset();await request('/auth/v1/logout?scope=local',{},t).catch(()=>{})})
action($('teams'),async()=>{try{page('blank');await loadTeam()}catch(e){reset();throw e}},'onchange')
action($('train'),()=>loadTeam())
action($('edit'),()=>page('edit'))
function el(type,text){let n=document.createElement(type);n.textContent=text;return n}
function line(parent,...children){let row=el('div','');row.className='row';row.append(...children);parent.append(row)}
async function members(){
 let id=epoch,rows=await api('list');if(id!==epoch)return
 $('members').replaceChildren()
 for(let p of rows){
 let flag=el('button',p.special?'3/4 käytössä':'3/4 pois'),toggle=el('button',p.active?'Estä käyttö':'Salli käyttö')
 flag.classList.toggle('on',p.special)
 for(let b of [flag,toggle])action(b,async()=>{
 if(!confirm('Vahvista muutos pelaajalle '+p.label))return
 await api('toggle',{uid:p.uid,special:b===flag?!p.special:p.special,active:b===toggle?!p.active:p.active})
 await members()
 })
 line($('members'),el('b',p.label+' · '+p.login+(p.active?'':' · estetty')),flag,toggle)
 }
}
action($('manage'),async()=>{page('manage');await members()})
action($('add'),async()=>{
 const login=$('alias').value.trim().toLowerCase()
 await api('add',{label:$('label').value,login,password:$('secret').value,special:$('spec').checked})
 $('add').reset();$('saved').textContent='Pelaaja lisätty · '+login;await members()
},'onsubmit')
$('mv').replaceChildren(...palette.map(v=>new Option(v,v)))
action($('save'),async()=>{
 let mv=$('mv').value,policy=$('policy').selectedIndex
 await api('settings',{mv,policy});Object.assign(user,{mv,policy})
 $('saved').textContent='Tallennettu. Asetukset tulevat voimaan sarjan alussa.'
})
function explain(){
 if(mode||!user?.staff)return
 let seq=++review;clearTimeout(reviewTimer);$('verdict').textContent='Tarkistetaan…'
 reviewTimer=setTimeout(async()=>{
 try{let r=await api('interpret',{special:$('special').checked,third:$('third').checked,variant,coach,s,orient,a,z,held})
 if(seq===review)$('verdict').textContent=names[r.answer]||'Ei tulkintaa. Tarkista puoli, lapojen korkeudet ja otteluasetus.'
 }catch(e){if(seq===review)error(e.message)}
 },200)
}
$('third').onchange=$('special').onchange=explain
const date=x=>new Date(x).toLocaleDateString('fi-FI')
const pct=(x,y)=>y?Math.round(x*100/y)+' %':'Ei sarjoja'
const box=$('data')
action($('changePassword'),async()=>{
 let value=$('newPass').value
 if(value!==$('again').value||new TextEncoder().encode(value).length>72)throw Error('Tarkista salasanojen vastaavuus ja pituus.')
 const r=await fetch(url+'/auth/v1/user',{method:'PUT',headers:{apikey:config.key,Authorization:'Bearer '+access,'Content-Type':'application/json'},body:JSON.stringify({password:value})})
 $('changePassword').reset()
 if(!r.ok)throw Error('Vaihto ei onnistunut. Kirjaudu uudelleen ja tarkista salasana.')
 $('passResult').textContent='Salasana on vaihdettu.'
},'onsubmit')
action($('history'),()=>dashboard(false))
action($('report'),()=>dashboard(true))
async function dashboard(teamView){
 page(teamView?'report':'history')
 const stamp=epoch
 const node=(parent,tag,text='',cls='')=>{
   const n=el(tag,text);n.className=cls;parent.append(n);return n
 }
 box.replaceChildren()
 const head=node(box,'div','','dashTitle')
 node(head,'h2',teamView?'Joukkueen raportti':'Omat tulokset')
 const period=node(head,'select')
 period.setAttribute('aria-label','Ajanjakso')
 for(const d of [7,30,90])period.add(new Option(d+' päivää',d,false,d===30))
 const filters=node(box,'div','','dashFilters')
 const output=node(box,'div')
 const filter=(label,items)=>{
   const wrap=node(filters,'label',label)
   const select=node(wrap,'select')
   for(const [id,title] of items)select.add(new Option(title,id))
   select.onchange=render
   return select
 }
 const player=teamView?filter('Pelaaja',[['','Koko joukkue']]):null
 const level=filter('Taso',[['','Molemmat tasot'],[0,'Ei aikarajaa'],[1,'5 sekuntia']])
 const kindPick=filter('Harjoitus',[['','Kaikki harjoitukset'],...Array.from($('kind').options,(o,j)=>[j,o.text])])
 const sum=(arr,key)=>arr.reduce((v,r)=>v+r[key],0)
 const sign=r=>![1,6].includes(r.kind)
 const avg=a=>a.length?pct(sum(a,'score'),35*a.length):'–'
 const count=n=>n===1?'1 sarja':n+' sarjaa'
 const seconds=g=>sum(g,'timed')?(sum(g,'ms')/sum(g,'timed')/1000).toFixed(1).replace('.',',')+' s':'–'
 const title=t=>node(output,'h3',t)
 const note=t=>node(output,'p',t,'dashNote')
 let rows=[],roster=[],until,owner,rev=0
 async function refresh(){
   const current=++rev
   let data=[],end
   output.replaceChildren()
   node(output,'p','Haetaan tuloksia…')
   filters.hidden=true
   try{
     for(let offset=0;offset<10000;offset+=100){
       const part=await api(teamView?'dashboard':'personal',{days:+period.value,offset,until:end})
       if(stamp!==epoch||current!==rev)return
       end=part.until;owner=part.owner
       data.push(...part.runs)
       if(part.runs.length<100)break
       output.firstChild.textContent='Haettu '+data.length+' sarjaa…'
     }
     rows=data;until=end;filters.hidden=false;render()
   }catch(e){if(stamp===epoch&&current===rev)output.textContent='Raportin lataus epäonnistui. '+e.message}
 }
 function meter(label,hits,n,detail=''){
   const wrap=node(output,'div','','metric')
   const top=node(wrap,'div','','between')
   node(top,'span',label)
   node(top,'b',n?hits+' / '+n+' · '+pct(hits,n):'Ei havaintoja')
   const track=node(wrap,'div','','track')
   node(track,'div','','fill').style.width=(n?100*hits/n:0)+'%'
   if(detail)node(wrap,'small',detail)
 }
 function render(){
   output.replaceChildren()
   const selected=player?.value
   const all=rows.filter(r=>!teamView||roster.some(p=>p.uid===r.uid))
   const base=all.filter(r=>!selected||r.uid===selected)
   const list=base.filter(r=>(!level.value||r.level===+level.value)&&(!kindPick.value||r.kind===+kindPick.value))
   const signs=list.filter(sign), obs=list.filter(r=>!sign(r))
   const focus=kindPick.value&&[1,6].includes(+kindPick.value)?obs:signs
   const topic=focus===obs?'Tunnistus':'Merkit'
   const groups=teamView?focus.flatMap(r=>r.groups):[]
   if(rows.length>=10000)note('Rajattu 10 000 uusimpaan sarjaan. Lyhennä ajanjaksoa.')
   const cards=node(output,'div','','cards')
   const card=(label,value)=>{
     const item=node(cards,'div')
     node(item,'span',label);node(item,'b',value)
   }
   card('Sarjoja',list.length);card(topic,avg(focus))
   card('En tiedä',sum(list,'unsure'))
   if(teamView)card('Vastausaika',seconds(groups))
   else card('Paras sarja',focus.length?Math.max(...focus.map(r=>r.score))+' / 35':'–')
   if(!list.length)note('Ei vielä valmiita sarjoja näillä valinnoilla.')
   if(obs.length&&focus!==obs)note('Havainto- ja otetunnistus erikseen · '+count(obs.length)+' · '+avg(obs))
   if(focus.length){
     title('Kehitys · '+topic.toLowerCase())
     const chart=node(output,'div','','trend')
     const days=+period.value,bins=days===7?7:days===30?10:9
     const width=days*86400000/bins
     for(let j=0;j<bins;j++){
       const start=until-(bins-j)*width,stop=start+width
       const a=focus.filter(r=>Date.parse(r.finished)>=start&&(Date.parse(r.finished)<stop||j===bins-1))
       const col=node(chart,'div')
       col.title=date(start)+' · '+count(a.length)+' · '+avg(a)
       node(col,'b',a.length?avg(a).replace(' ',''):'·')
       const bar=node(col,'div','','column')
       if(a.length)node(bar,'div').style.height=Math.max(2,100*sum(a,'score')/(35*a.length))+'%'
       node(col,'span',new Date(start).toLocaleDateString('fi-FI',{day:'numeric',month:'numeric'}))
     }
     note('Yksi pylväs = '+(days/bins)+' vrk. Päiväys kertoo jakson alun. Piste tarkoittaa, ettei sarjoja ollut.')
     for(const l of [0,1]){
       const a=focus.filter(r=>r.level===l)
       if(a.length)meter(l?'Taso 2 · 5 s':'Taso 1 · Ei aikarajaa',sum(a,'score'),35*a.length,teamView?'Vastausaika '+seconds(a.flatMap(r=>r.groups)):'')
     }
   }
   if(!teamView){
     const key='goal9:'+teamId+':'+owner
     let goal=3
     try{goal=Number(localStorage.getItem(key))||3}catch{}
     const last=base.filter(r=>Date.parse(r.finished)>=until-7*86400000).length
     const goalRow=node(output,'div','','between')
     node(goalRow,'h3','Viikkotavoite')
     const pick=node(goalRow,'select');pick.setAttribute('aria-label','Viikkotavoite')
     for(let v=1;v<=14;v++)pick.add(new Option(count(v),v,false,v===goal))
     const info=note('')
     function progress(){info.textContent=last+' / '+pick.value+' · Kaikki sarjat viimeisen 7 vrk aikana. '+(last>=+pick.value?'Tavoite saavutettu! ':'')+'Tavoite tallentuu tähän selaimeen.'}
     progress();pick.onchange=()=>{progress();try{localStorage.setItem(key,pick.value)}catch{info.textContent+=' Tallennus estetty.'}}
   }else{
     if(groups.length){
       note('Vastausaika on selaimen mittaama keskiarvo. Tasolla 2 siitä on vähennetty 5 s. Myös En tiedä lasketaan mukaan.')
       if(signs.length){
         title('Merkkikohtaiset tulokset')
         const results=names.slice(0,6).map((name,j)=>{
           const a=groups.filter(g=>g.sign===j)
           return {name,n:sum(a,'n'),hits:sum(a,'hits')}
         })
         const weak=results.filter(a=>a.n>=10&&a.hits<a.n).sort((a,b)=>a.hits/a.n-b.hits/b.n)[0]
         if(weak)node(output,'p','Harjoittele lisää · '+weak.name+' · '+(weak.n-weak.hits)+' virhettä / '+weak.n+' tilannetta','highlight')
         note('Harjoitussuositus perustuu matalimpaan onnistumisprosenttiin merkeissä, joista on vähintään 10 havaintoa.')
         results.forEach(a=>meter(a.name,a.hits,a.n))
       }
       title('Pelinjohtajat · '+topic.toLowerCase())
       ;['Jere','Aleksi'].forEach((name,j)=>{
         const a=groups.filter(g=>g.coach===j)
         meter(name,sum(a,'hits'),sum(a,'n'),'Vastausaika '+seconds(a))
       })
       note('Eri harjoitusten ja merkkien jakauma voi vaikuttaa vertailuun.')
     }
     if(!selected){
       title('Pelaajat')
       note('Valitse pelaaja nähdäksesi hänen kehityksensä. Prosentti koskee ryhmää '+topic.toLowerCase()+'.')
       const idle=[]
       for(const p of roster){
         const a=list.filter(r=>r.uid===p.uid)
         if(p.active&&!all.some(r=>r.uid===p.uid))idle.push(p.label)
         const btn=node(output,'button','','person')
         node(btn,'span',p.label+(p.active?'':' (estetty)'))
         node(btn,'small',count(a.length)+(a.length?' · '+date(a[0].finished):''))
         node(btn,'b',avg(a.filter(r=>sign(r)===(focus===signs)))+' ›')
         btn.onclick=()=>{player.value=p.uid;render();box.scrollIntoView()}
       }
       if(rows.length<10000){
         title('Ei valmiita sarjoja · '+period.value+' vrk')
         note(idle.length?idle.join(', '):'Kaikilla aktiivisilla pelaajilla on suoritus tai aktiivisia pelaajia ei ole.')
         note('Kaikki harjoitukset ja tasot huomioidaan.')
       }
       return
     }
   }
   title('Harjoitushistoria')
   const history=node(output,'div')
   const more=node(output,'button','Näytä lisää')
   let pos=0
   function next(){
     for(const r of list.slice(pos,pos+10)){
       const row=node(history,'div','','between session')
       const text=node(row,'div')
       node(text,'b',$('kind').options[r.kind].text)
       node(text,'small',date(r.finished)+' · '+(r.level?'5 s':'Ei aikarajaa')+' · En tiedä '+r.unsure)
       node(row,'b',r.score+' / 35')
     }
     pos+=10;more.hidden=pos>=list.length
   }
   next();more.onclick=next
 }
 if(teamView){
   roster=await api('list');if(stamp!==epoch)return
   for(const p of roster)player.add(new Option(p.label,p.uid))
 }
 period.onchange=refresh
 await refresh()
}
let feedbackTarget=null
function flagState(visible){
 $('flag').hidden=!visible||!user?.staff
 $('flagInfo').hidden=true
 $('flag').disabled=false
}
function editView(){
 return {coach,variant,s,orient,a:a.slice(),z:z.slice(),held,third:$('third').checked,special:$('special').checked}
}
$('flag').onclick=()=>{
 if(!user?.staff||(!runId&&mode))return
 feedbackTarget=runId?{run:runId,index:idx}:{view:editView()}
 $('flagForm').reset()
 $('flagError').textContent=''
 $('flagContext').textContent=['Jere','Aleksi'][coach]+(runId?' · Tilanne '+(idx+1)+' / 35'+($('level').selectedIndex?' · Viiden sekunnin katseluaika jatkuu normaalisti.':''):' · Viuhka · Asento '+(variant+1))
 $('flagDialog').showModal()
}
$('cancelFlag').onclick=()=>$('flagDialog').close()
$('flagDialog').oncancel=e=>{if($('submitFlag').disabled)e.preventDefault()}
$('flagForm').onsubmit=async e=>{
 e.preventDefault()
 const issue=$('issue').value,note=$('comment').value.trim(),stamp=epoch
 if(!feedbackTarget||!issue||$('submitFlag').disabled)return
 if(issue==='Muu'&&!note){$('flagError').textContent='Kuvaile ongelmaa lyhyesti.';return}
 $('submitFlag').disabled=$('cancelFlag').disabled=true
 try{
   const result=await api('feedbackSave',{...feedbackTarget,issue,note})
   if(stamp!==epoch)return
   $('flagDialog').close()
   $('flagInfo').textContent='Palaute tallennettu · '+result.id.slice(0,8)
   $('flagInfo').hidden=false
   if(runId)$('flag').disabled=true
 }catch(ex){$('flagError').textContent='Tallennus epäonnistui. '+ex.message}
 finally{$('submitFlag').disabled=$('cancelFlag').disabled=false}
}
action($('feedback'),async()=>{
 page('feedback')
 const stamp=epoch
 box.replaceChildren()
 const head=el('div','');head.className='dashTitle'
 const state=el('select','');state.setAttribute('aria-label','Palautteen tila')
 state.add(new Option('Avoimet','0'));state.add(new Option('Käsitellyt','1'))
 head.append(el('h2','Kuvapalautteet'),state)
 const list=el('div',''),more=el('button','Näytä lisää')
 box.append(head,list,more)
 let entries=[]
 async function get(reset){
   if(stamp!==epoch)return
   state.disabled=more.disabled=true
   if(reset){entries=[];list.replaceChildren()}
   more.hidden=true
   try{
     const batch=await api('feedbackList',{offset:entries.length,resolved:state.value==='1'})
     if(stamp!==epoch)return
     if(!batch.length&&!entries.length)list.append(el('p','Ei palautteita tässä näkymässä.'))
     for(const ticket of batch){
       entries.push(ticket)
       const snap=ticket.snapshot,v=snap.view,wrap=el('article','')
       wrap.className='ticket'
       const who=['Jere','Aleksi'][v.coach]
       wrap.append(el('small',ticket.author+' · '+new Date(ticket.created).toLocaleString('fi-FI')+' · '+ticket.id.slice(0,8)),el('h3',who+' · '+ticket.issue))
       if(ticket.note)wrap.append(el('p',ticket.note))
       const detail=el('details','')
       detail.append(el('summary','Näytä ilmoitettu tilanne'))
       detail.ontoggle=()=>{
         if(!detail.open||stamp!==epoch||detail.querySelector('canvas'))return
         const pic=el('canvas','');pic.width=pic.height=1560
         s=v.s;orient=v.orient;choose(v.coach,v.variant);a=v.a.slice();z=v.z.slice();held=v.held;cover=false;draw()
         pic.getContext('2d').drawImage(c,0,0)
         const option=(id,i)=>$(id).options[i].text
         const answer=([1,6].includes(snap.kind)?['Kyllä','Ei']:names)[snap.answer]||'Ei tulkintaa'
         const occupied=[1,2,3].filter(i=>v.bases&(1<<(i-1)))
         detail.append(pic,el('p',snap.source==='edit'?'Viuhka · '+(v.third?'Etenijä kolmosella':'Kolmonen tyhjä'):option('kind',snap.kind)+' · '+option('level',snap.level)+' · '+(snap.index+1)+'/35 · Pesillä '+(occupied.join(', ')||'ei etenijöitä')+'\n'+v.question),
           el('p','Viuhkakäsi · '+option('hand',hand)+' · '+option('heightPick',loc)+'\nToinen käsi · '+option('free',gesture)+(grip?' · '+label(held):'')+'\n'+option('orientation',orient)+' · Puoli '+(s?'B':'A')+' · Asento '+(variant+1)),
           el('p','Merkkiväri · '+snap.settings.mv+(snap.settings.special?' · 3/4-pelaaja':'')+'\nTulkinta · '+answer))
         const save=el('button','Lataa tilanne (.json)')
         save.onclick=()=>{
           const data={id:ticket.id,issue:ticket.issue,note:ticket.note,snapshot:snap}
           const link=el('a','');link.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}))
           link.download='Viuhka-'+ticket.id.slice(0,8)+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000)
         }
         detail.append(save,el('small','Sisältää merkkitietoja. Jaa vain luotetulle vastaanottajalle.'))
       }
       const change=el('button',ticket.resolved?'Palauta avoimeksi':'Merkitse käsitellyksi')
       action(change,async()=>{
         await api('feedbackStatus',{id:ticket.id,resolved:!ticket.resolved})
         if(stamp===epoch)await get(true)
       })
       wrap.append(detail,change);list.append(wrap)
     }
     more.hidden=batch.length<50
   }finally{state.disabled=more.disabled=false}
 }
 state.onchange=()=>get(true).catch(e=>error(e.message))
 action(more,()=>get(false))
 await get(true)
})

function show(r){
 flagState(true)
 idx=r.index;ready=cover=false;let v=r.view
 s=v.s;orient=v.orient;choose(v.coach,v.variant);a=v.a;z=v.z;held=v.held;bases=v.bases;third=!!(bases&4);draw();situation()
 $('q').textContent=(idx+1)+' / 35 · '+v.question
 let choices=[1,6].includes(kind)?['Kyllä','Ei','En tiedä']:names
 $('answers').replaceChildren(...choices.map((name,i)=>{let b=el('button',name);b.dataset.answer=i;return b}))
 startTime=performance.now();ready=!$('level').selectedIndex;$('answers').hidden=!ready;$('time').hidden=ready
 if(!ready){$('time').value=5;timer=setInterval(()=>{
 let left=5000-performance.now()+startTime;$('time').value=left/1000
 if(left<=0){clearInterval(timer);cover=true;draw();ready=true;$('answers').hidden=false;$('time').hidden=$('situation').hidden=true}
 },25)}
}
action($('start'),async()=>{
 const i=epoch;kind=$('kind').selectedIndex
 const r=await api('start',{kind,level:$('level').selectedIndex,who:$('who').selectedIndex})
 if(i!==epoch)return
 runId=r.id;$('setup').hidden=true;$('stop').hidden=false;document.body.classList.add('running');window.scrollTo(0,0);show(r)
})
$('answers').onclick=async e=>{
 if(!ready||!e.target.matches('button'))return
 let i=epoch;ready=false;error()
 try{
 let r=await api('answer',{id:runId,index:idx,choice:+e.target.dataset.answer,ms:Math.round(performance.now()-startTime)})
 if(i!==epoch)return
 if(!r.done)return show(r)
 page('train');$('q').textContent=r.score+' / 35 oikein · '+pct(r.score,35)+' · En tiedä '+r.unsure;$('setup').before($('q'))
 }catch(e){if(i===epoch){ready=true;error(e.message)}}
}
action($('stop'),()=>page('train'))
addEventListener('pagehide',reset)
$('login').querySelector('button').disabled=true
if(!url||!config.key)error('Palvelinyhteys puuttuu. Lisää projektin tiedot config.js-tiedostoon.')
else $('login').querySelector('button').disabled=false
