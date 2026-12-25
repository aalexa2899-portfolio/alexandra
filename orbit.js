const chosen={marketing:4,interaction:1};
let page='',wheel=null;
const selected=c=>c.projects[chosen[c.id]];
const collection=id=>DISCIPLINES.find(c=>c.id===id);
const pageTitle=name=>document.title=name+' — Alexa Alexandra';
const sprite=(i,design=false)=>`style="--x:${(i%(design?2:3))*(design?100:50)}%;--y:${Math.floor(i/(design?2:3))*100}%"`;

function exhibition(c){
 const design=c.id==='interaction',objects=design?INTERACTION_OBJECTS:OBJECTS;
 const names=design?['L’Oréal Brandstorm','Acasă 124','Rescue Station','Participatory Forest']:['Amazon','SJM','Orchestra','Mamico','Ecover','Taylors'];
 const count=objects.length,step=2*Math.PI/count;
 const sizes=design?[5.8,7.5,6.1,4.45]:[7.85,4.25,6.55,7.85,9.5,5.8];
 let target=chosen[c.id],position=target,frame,gesture,ignoreClick=false,spinTime=-Infinity;
 main.innerHTML=`<section class="exhibit page ${c.id}" aria-label="${esc(c.name)}">
   <div class="orbit" aria-label="${esc(c.name)} project selector" role="region" aria-roledescription="carousel">
    <div class="track" aria-hidden="true">${objects.map((_,i)=>`<i style="transform:rotate(${(i+.5)*360/count+90}deg)"></i>`).join('')}</div>
    ${objects.map((o,i)=>`<button class="item item-${i}" type="button" data-i="${i}" aria-label="Select ${esc(o.name)}" style="--tint:${o.tile}">
     <span class="crystal"><span class="render" ${sprite(i,design)}></span></span><span class="tag">${names[i]}</span></button>`).join('')}
    <div class="experience"></div>
   </div>
   <div class="story"><p class="eyebrow">${esc(c.name)}</p>
    <div class="identity" aria-live="polite" aria-atomic="true"></div>
    <button class="cta" aria-haspopup="dialog">${design?'View project':'View case study'} ${icons.up}</button>
    <div class="turns">${arrowButton('Previous project','left','prev')}${arrowButton('Next project','right','next')}<span class="count"></span></div>
   </div></section>`;
 const orbit=$('.orbit'),items=list('.item',orbit),info=$('.identity'),demo=$('.experience');
 function paint(){
  // Only tile centres rotate. Artwork and labels remain upright.
  items.forEach((el,i)=>{
   const a=(position-i)*step,r=design?43:41.4;
   el.style.left=(50-Math.cos(a)*r)+'%';el.style.top=(50-Math.sin(a)*r)+'%';
  });
 }
 function refresh(){
  const i=chosen[c.id],p=selected(c);
  items.forEach((el,j)=>el.setAttribute('aria-pressed',i===j));
  info.style.setProperty('--size',sizes[i]);
  info.innerHTML=`<h1>${esc(design?objects[i].name:(i===1?p.company:objects[i].name))}</h1><p>${esc(design?projectIntro[i]:p.name)}</p>`;
  $('.count').textContent=pad(i+1)+' / '+pad(count);
  if(design)showObject(demo,i);else showCampaign(demo,i);
  pageTitle((design?objects[i].name:p.company)+' · '+c.name);
 }
 function move(to,animate=true){
  cancelAnimationFrame(frame);target=to;
  const next=cycle(target,count);
  if(chosen[c.id]!==next){
    chosen[c.id]=next;refresh();
    if(!projectDialog.open)history.replaceState({...history.state,selection:next},'');
  }
  if(!animate||motion.matches||Math.abs(target-position)<.002){position=target;paint();return}
  const from=position,start=performance.now(),duration=350+Math.min(Math.abs(target-from),3)*155;
  function tick(now){
    const t=Math.min(1,Math.max(0,(now-start)/duration));
    position=from+(target-from)*(1-(1-t)**3*(1+1.8*t));
    paint();if(t<1)frame=requestAnimationFrame(tick);
  }
  frame=requestAnimationFrame(tick);
 }
 function direct(i,animate=true){
  const d=cycle(i-target,count);
  move(target+(d>count/2?d-count:d),animate);
 }
 items.forEach((el,i)=>el.onclick=()=>direct(i));
 $('[data-action=prev]').onclick=()=>move(target-1);
 $('[data-action=next]').onclick=()=>move(target+1);
 $('.cta').onclick=()=>{
  move(target,false);
  const p=selected(c);
  openPublication(c,p);
  try {
   history.replaceState({selection:chosen[c.id]},'',location.href);
   history.pushState({bulletin:true},'','#/work/'+c.id+'/'+p.id);
  } catch(error) { console.warn('Case study URL could not be updated',error); }
 };
 orbit.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return;
  ignoreClick=false;
  if(e.target.closest('.experience'))return;
  const b=orbit.getBoundingClientRect();
  gesture={id:e.pointerId,cx:b.left+b.width/2,cy:b.top+b.height/2,r:b.width*.42,x:e.clientX,y:e.clientY,time:e.timeStamp,v:0,active:false};
 });
 orbit.addEventListener('pointermove',e=>{
  const g=gesture;if(!g||g.id!==e.pointerId)return;
  const dx=e.clientX-g.x,dy=e.clientY-g.y;
  if(!g.active){
    if(Math.hypot(dx,dy)<6)return;
    g.active=true;cancelAnimationFrame(frame);
    orbit.setPointerCapture(g.id);orbit.classList.add('dragging');
    g.linear=Math.hypot(g.x-g.cx,g.y-g.cy)<.47*g.r||(Math.abs(g.y-g.cy)<.45*g.r&&Math.abs(dx)>Math.abs(dy)*1.5);
  }
  const a=Math.atan2(e.clientY-g.cy,e.clientX-g.cx)-Math.atan2(g.y-g.cy,g.x-g.cx);
  const delta=g.linear?-dx/(g.r*1.18):Math.atan2(Math.sin(a),Math.cos(a))/step;
  position+=delta;g.v=.48*g.v+.52*delta/Math.max(8,e.timeStamp-g.time);
  g.time=e.timeStamp;g.x=e.clientX;g.y=e.clientY;paint();
 });
 function release(e){
  const g=gesture;if(!g||g.id!==e.pointerId)return;
  gesture=null;if(!g.active)return;
  orbit.classList.remove('dragging');ignoreClick=true;
  const v=e.type==='pointerup'&&e.timeStamp-g.time<100?g.v:0;
  move(Math.round(position+Math.min(.85,Math.max(-.85,v*122))));
 }
 for(const event of ['pointerup','pointercancel','lostpointercapture'])orbit.addEventListener(event,release);
 orbit.addEventListener('pointerleave',e=>{if(gesture&&!gesture.active)release(e)});
 orbit.addEventListener('click',e=>{if(ignoreClick&&e.detail){ignoreClick=false;e.preventDefault();e.stopPropagation()}},true);
 orbit.addEventListener('wheel',e=>{
  if(e.ctrlKey||e.target.closest('.experience')||gesture)return;
  const sideways=Math.abs(e.deltaX)>Math.abs(e.deltaY);
  if(!sideways&&document.documentElement.scrollHeight>innerHeight+2)return;
  e.preventDefault();
  const delta=sideways?e.deltaX:e.deltaY,now=performance.now(),rest=now-spinTime;
  spinTime=now;if(rest>150&&delta)move(target+Math.sign(delta));
 },{passive:false});
 paint();refresh();
 return {direct,stop:()=>cancelAnimationFrame(frame),key(e){
  if(e.target.closest('[role=slider]')||e.ctrlKey||e.metaKey||e.altKey||gesture)return;
  const actions={ArrowLeft:target-1,ArrowRight:target+1,ArrowUp:target-1,ArrowDown:target+1,Home:0,End:count-1};
  if(!Object.hasOwn(actions,e.key))return;
  e.preventDefault();
  if(e.key==='Home'||e.key==='End')direct(actions[e.key]);else move(actions[e.key]);
  if(e.target.closest('.item,.experience'))items[chosen[c.id]].focus({preventScroll:true});
 }};
}
function route(){
 const parts=location.hash.replace(/^#\/?/,'').split('/');
 const reading=parts[0]==='work'&&parts.length>2;
 const requested=reading||parts[0]==='collection'?parts[1]:parts[0];
 const next=['about','contact','interaction'].includes(requested)?requested:'marketing';
 const c=collection(next),p=reading&&c?.projects.find(p=>p.id===parts[2]);
 if(!p&&projectDialog.open&&!closing)hidePublication();
 const restored=p?c.projects.indexOf(p):history.state?.selection;
 if(page!==next){
  wheel?.stop();alignSkills.disconnect();wheel=null;page=next;
  if(c?.projects[restored])chosen[next]=restored;
  list('nav [data-page]').forEach(a=>{if(a.dataset.page===next)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  pageTitle(next==='about'?'About':'Contact');
  if(c)wheel=exhibition(c);else if(next==='about')about();else contact();
  window.scrollTo({top:0,behavior:'instant'});
 }else if(c?.projects[restored])wheel.direct(restored,false);
 if(p)openPublication(c,p);
}
document.addEventListener('keydown',e=>{if(!projectDialog.open&&!lightbox.open)wheel?.key(e)});
$('.skip').onclick=e=>{e.preventDefault();main.focus()};
$('.signature').onclick=e=>{
 if(page==='marketing'){e.preventDefault();wheel.direct(4);window.scrollTo({top:0,behavior:motion.matches?'instant':'smooth'})}
 else chosen.marketing=4;
};
window.addEventListener('hashchange',route);route();
