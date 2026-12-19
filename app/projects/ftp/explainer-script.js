// Imperative port of the approved v5 explainer script, scoped to `root`.
export function mount(root){
const recipes=[
 ['Seared sea bass','with pomelo & kale',15,'Kale, sea bass, pomelo','Olive oil, lemon, butter, salt',
 'Tear the leaves from a bunch of kale. Peel half a pomelo and pull the flesh into bite-sized pieces.',
 'Salt two sea bass fillets. Sear skin-side down in olive oil until crisp. Turn and finish cooking with 1 tbsp of butter and a squeeze of lemon.',
 'Rest the fish on a plate. Wilt the kale in the same skillet, then top with the fish, pan juices and pomelo.'],
 ['Seared pork chops','with apple slaw',25,'Apples, pork chops, fennel','Olive oil, cider vinegar, mustard, salt',
 'Whisk together 1 tsp of grainy mustard, 1 tbsp of cider vinegar, 2 tbsp of olive oil and a pinch of salt.',
 'Season two pork chops with salt. Sear in a lightly oiled skillet until golden on both sides, then lower the heat to finish cooking. Set aside to rest.',
 'Thinly slice an apple and half a fennel bulb. Toss with the dressing and a few fennel fronds. Serve beside the chops with the pan juices.'],
 ['Mushroom toast','with a jammy egg',15,'Mushrooms, eggs, chives','Sourdough, garlic, butter, salt, pepper',
 'Cook two eggs in gently boiling water for 7 minutes. Chill in ice water, peel and halve.',
 'Tear 8 oz of mixed mushrooms into bite-sized pieces. Brown them in a wide skillet with 2 tbsp of butter. Add a minced garlic clove for the last minute.',
 'Toast two thick slices of sourdough. Pile on the mushrooms and eggs. Finish with chopped chives, salt and cracked pepper.']
];
const plates=["/projects/ftp/explainer/sea-bass.jpg","/projects/ftp/explainer/pork-chops.jpg","/projects/ftp/explainer/mushroom-toast.jpg"];
const $=s=>root.querySelector(s), all=s=>Array.from(root.querySelectorAll(s));
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const arrow='<svg class="arrow" aria-hidden="true" viewBox="0 0 24 20"><path d="M1 10h21m-7-7 7 7-7 7"/></svg>';
const nav=all('nav button'),sections=all('.copy section'),ticks=all('.ticklabels button'),slider=$('input');
const ingredients=['Kale','Sea bass','Pomelo','Apples','Pork chops','Fennel','Mushrooms','Eggs','Chives'];
// Pixel boundaries of the individual watercolor studies on the original sheet.
const crops=[[1,415,409,415],[413,416,413,412],[831,415,423,412],[0,833,400,421],[405,834,418,420],[826,832,428,422],[0,0,409,412],[414,0,411,410],[831,0,423,414]];
const produce=ingredients.map((item,i)=>{
 const tile=document.createElement('div'),[x,y,w,h]=crops[i];
 tile.className='produce';
 tile.style.backgroundSize=125400/w+'% '+125400/h+'%';
 tile.style.backgroundPosition=x*100/(1254-w)+'% '+y*100/(1254-h)+'%';
tile.ariaHidden='true';return tile
});
[4,1,0,5,8,7,3,2,6].forEach(i=>$('#contents').append(produce[i]));
const dishes=plates.map((src,i)=>{
 const img=new Image(1080,607);img.className='dish';img.alt='';img.src=src;
 $('#dinners').prepend(img);
 const b=document.createElement('button');
 b.innerHTML='<span class="num">0'+(i+1)+'</span>'+recipes[i][0]+'<small>'+recipes[i][2]+' min</small>';
 b.onclick=()=>choose(i);
 $('.menu').append(b);return img
});
const menu=all('.menu button'), art=$('.art');
let chapter=0,meal=0,reading=false,time=0;
const packed=[[104,100,156,-15],[186,170,65,0],[277,149,121,9],[188,116,106,2],[184,176,64,0],[233,86,151,-15],[117,166,107,-9],[173,161,77,0],[307,97,143,3]];
const gridWidths=[97,117,99,91,108,107,103,89,105];
// The carton and paintings share a 520 by 470 drawing. Keep the in-flight
// transform when changing direction so a quick tap can reverse an unpack.
function place(el,transform,opacity,ms,delay=0,lift=0){
 const prev=el.style.transform;
 if(prev===transform&&+el.style.opacity===opacity&&!el.getAnimations().length)return;
 const before=prev?getComputedStyle(el):null;
 const start=before?{transform:before.transform,opacity:before.opacity}:null;
 el.getAnimations().forEach(a=>a.cancel());
 el.style.transform=transform;el.style.opacity=opacity;
 if(!start||!ms||reduce.matches)return;
 const frames=[start];
 if(lift&&window.DOMMatrix){
   const a=new DOMMatrix(start.transform), b=new DOMMatrix(getComputedStyle(el).transform);
   const m=['a','b','c','d','e','f'].map(k=>(a[k]+b[k])/2);
   m[5]-=lift*art.clientWidth/520;
   frames.push({transform:'matrix('+m.join(',')+')',offset:.5});
 }
 frames.push({transform,opacity});
 el.animate(frames,{duration:ms,delay,easing:'cubic-bezier(.25,.7,.24,1)',fill:'backwards'})
}
function pose(x,y,width,angle,plate=false){
 return 'translate('+x/5.2+'%,'+y/(plate?2.923:4.7)+'%) rotate('+angle+'deg) scale('+width/520+','+width/(plate?520:470)+') translate(-50%,-50%)'
}
function draw(prior,instant=false){
 const unpack=chapter===1&&prior===0,adjust=chapter===1&&prior===1,ms=instant?0:adjust?280:630;
 const count=time<25?0:time<75?1:2;
 const box=chapter===0;
 all('.layer').forEach(el=>place(el,box?'translateY(0)':'translateY(58%)',box?1:0,ms*.72,unpack?75:0));
 produce.forEach((el,i)=>{
   const col=i%3,row=Math.floor(i/3),fish=i===1;
   const amount=Math.min(time/50,1);
   const target=box?packed[i]:chapter===1?[103+col*157,65+row*155,gridWidths[i]*(fish?.66+.34*amount:1),0]:[260+70*(col-1),225,26,0];
   const opacity=box?(fish||i===4?0:1):chapter===1?(fish?amount:1):0;
   place(el,pose(...target),opacity,ms,adjust?0:col*36+row*24,unpack?83:0)
 });
 const final=[[265,296,610,0],[161,105,362,-6],[367,125,325,7]];
 dishes.forEach((el,i)=>{
   const shown=(box&&i===0)||(chapter===2&&meal===i)||chapter===3;
   const target=chapter===3?final[i]:box&&i===0?[304,329,506,-3]:shown?[260,205,629,-2]:[260+(i-meal)*200,302,280,5];
   place(el,pose(...target,true),shown?1:0,ms*.85,shown?(prior===1?185:chapter===3?i*72:0):0)
 });
 $('.labels').classList.toggle('show',chapter===1);
 $('#add').hidden=chapter!==1||count!==0;
 $('.caption').hidden=chapter!==2;
 $('.caption').textContent=recipes[meal].slice(0,2).join(' ');
 art.setAttribute('aria-label',['Farm box with kale, pomelo and seared sea bass served in front',ingredients.filter((_,i)=>count||i!==1).join(', '),$('.caption').textContent,'Seared sea bass with pomelo and kale, pork chops with apple slaw, and mushroom toast'][chapter]);
}
function sample(value,drag=false,paint=true){
 time=value;slider.value=value;
 const n=time<25?0:time<75?1:2;
 $('.slide').style.setProperty('--progress',time+'%');
 ticks.forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
 all('.slide i').forEach((e,i)=>e.classList.toggle('hit',time>=i*50));
 slider.setAttribute('aria-valuetext',['Cart read, 8 items','Sea bass added, 9 items','Order locked, 9 items'][n]);
 $('#note').textContent=[
 'The app reads my cart. I’ve got kale and pomelo, so it suggests adding sea bass.',
 'I check the price and confirm. It adds two fillets, and I can still swap them before the cutoff.',
 'The order locks with all nine ingredients in the box.'
 ][n];
 $('.labels').innerHTML=ingredients.map((name,i)=>{
   const x=103+i%3*157,y=143+Math.floor(i/3)*155,missing=i===1&&!n;
   return (missing?'<g fill="none" stroke="#ac4126" stroke-width="2"><ellipse cx="260" cy="65" rx="55" ry="39" stroke-dasharray="4 6"/><path d="M247 65h26m-13-13v26"/></g>':'')+'<text x="'+x+'" y="'+y+'" class="'+(i===1?'add':'')+'">'+(missing?'Add sea bass':name)+'</text>'
 }).join('');
 if(paint&&chapter===1)draw(1,drag)
}
function choose(i,initial=false){
 meal=i;
 menu.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 $('.read').setAttribute('aria-label','Read recipe for '+recipes[i].slice(0,2).join(' '));
 if(!initial)draw(2)
}
function controls(){
 $('.mono').hidden=chapter!==0;
 $('.back').hidden=!chapter;
 $('.back').innerHTML=arrow+(reading?'Dinners':['','The box','The cart','Dinners'][chapter]);
 $('.restart').hidden=chapter!==3;
 $('#next').hidden=chapter===3;
 $('a.action').hidden=chapter!==3;
 $('#next').innerHTML=reading?'Next recipe'+arrow:(['Unpack the box','See dinners','After the cutoff'][chapter]||'')+arrow;
}
function recipe(open){
 reading=open;
 $('.scene').hidden=open;$('.recipe').hidden=!open;
 if(open){
   const [title,sub,minutes,box,pantry,...steps]=recipes[meal];
   $('.recipe h2').textContent=title+' '+sub;$('.recipe img').src=plates[meal];
   $('.meta').textContent=minutes+' min · Serves 2';
   all('dd').forEach((d,i)=>d.textContent=[box,pantry][i]);
   $('ol').innerHTML=steps.map(s=>'<li>'+s+'</li>').join('');
   $('.recipe').classList.add('enter');$('.recipe h2').focus({preventScroll:true})
 }else{
   $('.recipe').classList.remove('enter');$('.read').focus({preventScroll:true})
 }
 controls()
}
function go(n,first=false){
 if(n<0||n>3)return;
 if(reading)recipe(false);
 const prior=chapter;
 const startY=art.getBoundingClientRect().top;
 if(!n)sample(0,false,false);
 if(!n||n===2&&prior<2)choose(0,true);
 if(n>1&&time<50)sample(50,false,false);
 chapter=n;$('.scene').dataset.step=n;
 nav.forEach((el,i)=>{el.classList.toggle('done',i<n);if(i===n)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current')});
 sections.forEach((el,i)=>{el.hidden=i!==n;el.classList.toggle('enter',!first&&i===n)});
 controls();draw(prior,first);
 // Keep the illustrations in place as the mobile text changes height.
 art.getAnimations().forEach(a=>a.cancel());
 const delta=startY-art.getBoundingClientRect().top;
 if(!first&&!reduce.matches&&Math.abs(delta)>1)
   art.animate([{transform:'translateY('+delta+'px)'},{transform:'translateY(0)'}],{duration:490,easing:'cubic-bezier(.2,.78,.22,1)'});
}
nav.forEach((b,i)=>b.onclick=()=>go(i));
ticks.forEach((b,i)=>b.onclick=()=>sample(i*50));
slider.oninput=()=>sample(+slider.value,true);
slider.onchange=()=>sample(Math.round(slider.value/50)*50);
$('#add').onclick=()=>sample(50);
$('.read').onclick=()=>recipe(true);
$('.back').onclick=()=>reading?recipe(false):go(chapter-1);
$('.restart').onclick=()=>go(0);
$('#next').onclick=()=>{
 if(!reading){go(chapter+1);return}
 choose((meal+1)%recipes.length,true);draw(2,true);recipe(true)
};
const onKey=e=>{
 if(e.defaultPrevented||e.altKey||e.metaKey||e.ctrlKey||e.target.closest?.('video,a,dialog,[role=dialog],textarea,select'))return;
 if(reading){if(e.key==='Escape')recipe(false);return}
 if(e.target===slider){
   const dir=['ArrowLeft','ArrowDown'].includes(e.key)?-1:['ArrowRight','ArrowUp'].includes(e.key)?1:0;
   if(dir){e.preventDefault();sample(Math.max(0,Math.min(100,time+dir*50)))}return
 }
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(chapter+(e.key==='ArrowLeft'?-1:1))}
};
document.addEventListener('keydown',onKey);
let start;
const onTouchStart=e=>start=e.touches[0],onTouchEnd=e=>{
 const f=e.changedTouches[0];
 if(start&&Math.abs(start.clientX-f.clientX)>54&&Math.abs(start.clientY-f.clientY)<50)go(chapter+Math.sign(start.clientX-f.clientX));
  start=null
};
art.addEventListener('touchstart',onTouchStart,{passive:true});
art.addEventListener('touchend',onTouchEnd,{passive:true});
go(0,true);
return()=>{
  document.removeEventListener('keydown',onKey);
  art.removeEventListener('touchstart',onTouchStart);
  art.removeEventListener('touchend',onTouchEnd);
  root.getAnimations({subtree:true}).forEach(a=>a.cancel());
  // Remove the nodes injected above so a Strict Mode remount starts clean.
  ['#contents','#dinners','.menu'].forEach(s=>$(s).replaceChildren())
}
}
