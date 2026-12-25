// Registration uses each original 627 by 627 render. No mesh or 360° view is assumed.
function showObject(host,i){
 host.innerHTML=`<div class="miniature model-${i}"></div>`;
 [refill,house,radio,forest][i](host.firstElementChild,`<span class="render" ${sprite(i,true)}></span>`);
}
function house(model,image){
 model.innerHTML=`<div class="pivot" role="slider" tabindex="0" aria-label="Turn the house toward home" aria-valuemin="-32" aria-valuemax="32" aria-valuenow="-18" aria-describedby="direction">
 <div class="house-art">${image}
  <svg class="windows" viewBox="0 0 627 627" aria-hidden="true">
    <path d="M201 416V404Q204 376 238 370V417Z M248 370Q282 375 286 407V421L248 418Z M200 428 237 430V511L200 507Z M248 431 287 433V514L248 511Z"/>
    <path id="panes" d="M133 409Q133 389 152 384V410Z M157 384Q174 389 174 412L157 410Z M133 416H152V449L133 447Z M157 417 174 419V452L157 450Z M133 456 152 457V491L133 489Z M157 457 174 459V493L157 491Z"/>
    <use href="#panes" transform="translate(183 -3) scale(1 1.045)"/>
    <path d="M403 426Q403 400 422 384V419Z M428 382Q447 376 447 413L428 418Z M403 435 422 428V464L403 471Z M429 426 447 421V455L429 461Z M403 480 422 472V507L403 514Z M429 470 447 463V497L429 504Z M242 184 251 209 277 214 257 231 261 257 241 244 218 258 224 231 207 211 233 209Z"/>
  </svg></div></div><div class="cue">${icons.drag}<span id="direction" aria-live="polite"></span></div>`;
 const el=$('.pivot',model),hint=$('#direction',model);
 let angle=-18,drag=null;
 function set(value){
  angle=Math.max(-32,Math.min(32,Math.round(value)));
  const lit=Math.abs(angle)<5;
  model.classList.toggle('lit',lit);el.style.setProperty('--angle',angle+'deg');
  el.setAttribute('aria-valuenow',angle);
  el.setAttribute('aria-valuetext',lit?'Facing home':Math.abs(angle)+' degrees '+(angle<0?'left':'right')+' of home');
  const text=lit?'Facing home':drag?(angle<0?'Turn right':'Turn left'):'Drag to rotate';
  if(hint.textContent!==text)hint.textContent=text;
 }
 function settle(){drag=null;el.classList.remove('moving');set(Math.abs(angle)<7?0:angle)}
 el.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  drag={x:e.clientX,start:angle,id:e.pointerId};el.setPointerCapture(e.pointerId);el.classList.add('moving');
 };
 el.onpointermove=e=>{if(drag&&drag.id===e.pointerId)set(drag.start+76*(e.clientX-drag.x)/el.offsetWidth)};
 el.onpointerup=e=>{if(!drag||drag.id!==e.pointerId)return;if(Math.abs(e.clientX-drag.x)<3)set(angle===0?-18:0);settle()};
 el.onpointercancel=settle;
 el.onkeydown=e=>{
  const a={ArrowLeft:angle-3,ArrowDown:angle-3,ArrowRight:angle+3,ArrowUp:angle+3,Home:-32,End:32,Enter:0,' ':0}[e.key];
  if(a!=null){e.preventDefault();set(a)}
 };
 set(angle);
}
function refill(model,image){
 model.innerHTML=`<button class="actuator" aria-label="Activate refill station">${image}<span class="stream"></span><span class="flask"><i></i></span></button><div class="cue" aria-live="polite">Tap to refill</div>`;
 const hint=$('.cue',model);let pending;
 $('button',model).onclick=()=>{
  clearTimeout(pending);model.classList.remove('filled','filling');void model.offsetWidth;
  model.classList.add('filling');hint.textContent='Refilling…';
  pending=setTimeout(()=>{model.classList.replace('filling','filled');hint.textContent='Refilled';pending=setTimeout(()=>hint.textContent='Tap to refill',1600)},motion.matches?150:1650);
 };
}
function radio(model,image){
 model.innerHTML=`${image}<span class="lamp"></span>
 <div class="keys">${['Short pulse','Long pulse','Transmit'].map((s,i)=>`<button class="key k${i}" aria-label="${s}" title="${s}"></button>`).join('')}</div>
 <div class="cue radio-controls"><button class="sound" aria-label="Signal sound" aria-pressed="false">${svg('M3 9H7L13 4V20L7 15H3Z M17 9Q20 12 17 15 M20 6Q25 12 20 18')}<i></i></button><span aria-live="polite">Tap the buttons</span></div>`;
 const sound=$('.sound',model),screen=$('.cue span',model),keys=list('.key',model);
 let enabled=false,sequence='',timer,playing=false;
 const tones=['dot','dash'].map(name=>new Audio('assets/rescue-station/'+name+'.wav'));
 function mute(){tones.forEach(tone=>tone.pause())}
 sound.onclick=()=>{
  enabled=!enabled;
  if(!enabled)mute();
  sound.setAttribute('aria-pressed',enabled);
 };
 function pulse(long){
  const duration=long?510:170;
  clearTimeout(timer);model.classList.add('signal');
  timer=setTimeout(()=>model.classList.remove('signal'),duration);
  if(enabled){
   mute();
   const tone=tones[Number(long)];
   tone.currentTime=0;
   tone.play().catch(()=>{ /* The light and Morse display work independently of audio. */ });
  }
  return duration;
 }
 keys.forEach((btn,i)=>btn.onclick=()=>{
  if(playing)return;
  if(i<2){
   sequence=(sequence+(i?'–':'•')).slice(-8);screen.textContent=sequence;pulse(i===1);
  }else{
   if(!sequence){screen.textContent='Enter dots or dashes';return}
   playing=true;const message=sequence;let index=0;
   function transmit(){
    if(!model.isConnected)return;
    if(index===message.length){screen.textContent='Signal sent';sequence='';playing=false;return}
    const duration=pulse(message[index++]==='–');
    screen.textContent=message.slice(0,index);setTimeout(transmit,duration+130);
   }
   transmit();
  }
 });
}
function forest(model,image){
 model.innerHTML=`<button class="actuator" aria-label="Grow a tree in the dome">${image}<span class="canopy"></span></button><div class="cue" aria-live="polite">Tap to grow a tree</div>`;
 const canopy=$('.canopy',model),hint=$('.cue',model);
 const sites=[[49,51,.76],[35,59,.56],[62,60,.68],[22,61,.46],[44,62,.48],[69,55,.50]];
 let n=0;
 $('button',model).onclick=()=>{
  if(n===sites.length){canopy.replaceChildren();n=0}
  const [x,y,s]=sites[n++];
  canopy.insertAdjacentHTML('beforeend',`<span class="sapling" style="left:${x}%;top:${y}%;--s:${s}">${image}</span>`);
  model.style.setProperty('--glow',n/9);
  hint.textContent=n===sites.length?'Tap to grow again':n+(n===1?' tree':' trees')+' planted';
 };
}
