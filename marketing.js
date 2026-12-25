// Every view uses the same unmodified 512 × 512 sprite cell as its orbit tile.
// Path coordinates are in that cell's local space. Cutouts let real details move independently.
const showCampaign = (() => {
 const artwork='<use href="#collectible"/>';
 const cut=(name,path,inside=artwork)=>`<clipPath id="${name}"><path d="${path}"/></clipPath><g clip-path="url(#${name})">${inside}</g>`;
 const gradient=(id,colors,radial=false)=>{
  const type=radial?'radialGradient':'linearGradient';
  return `<${type} id="${id}" ${radial?'':'x2="0" y2="1"'}>${colors.map(([c,o=1],i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}" stop-opacity="${o}"/>`).join('')}</${type}>`;
 };
 // Isolate a print from a campaign board, without changing the gallery original.
 function print(m,w,h,slice,x,y,width,height){
  const [left,top,sw,sh]=slice.split(" ").map(Number),scale=Math.min(width/sw,height/sh);
  return cut(`print-${left}`,`M${x} ${y}h${sw*scale}v${sh*scale}h-${sw*scale}Z`,
   `<image href="${safeUrl(m.src)}" x="${x-left*scale}" y="${y-top*scale}" width="${w*scale}" height="${h*scale}"/>`);
 }
 function amazon(media){
  const flaps=['M38 293L96 243 184 312 125 362Z','M193 333L424 276 473 332 225 396Z'];
  const cards=['617 0 617 1080','0 0 610 1080'].map((slice,i)=>`
   <g transform="rotate(${i?4:-4} 251 260)"><g class="sheet stock">
    <rect x="145" y="26" width="217" height="376" rx="6" fill="#fff"/>
    ${print(media[0],1234,1080,slice,150,31,207,365)}
   </g></g>`).join('');
  return `${artwork}
   ${cut('box-opening','M45 0H478V272L425 276L195 334L96 243L45 252Z',cards)}
   <g class="fold left-fold">${cut('flap-left',flaps[0])}</g>
   <g class="fold right-fold">${cut('flap-right',flaps[1])}</g>`;
 }
 function sjm(media){
  const articles=[
   ['Friday News','Bulletin','Every Friday','International news','in journalism'],
   ['Journalism','Memes','Every two weeks'],
   ['Facts','','Alternate weeks','Journalism tips','in Stories'],
   ['Quizzes','','Alternate weeks','Test your knowledge','in Stories']
  ];
  return `${artwork}
   <g transform="rotate(-13 207 231)">
   ${articles.map(([a,b,c,d,e],i)=>`<g class="sheet stock">
    <rect x="70" y="54" width="251" height="319" rx="6" fill="#fffaf1"/>
    <g transform="translate(88 90)" fill="#302922">
     <text style="font-size:20px;font-weight:600;letter-spacing:4px">SJM</text>
     <path d="M0 11H214M0 235H214" stroke="#302922" stroke-width="2"/>
     <text style="font-size:35px;font-weight:620;letter-spacing:-1px" y="56">${a}<tspan x="0" dy="36">${b}</tspan></text>
     ${i===1?`<image href="${safeUrl(media[1].src)}" x="0" y="104" width="85" height="122"/>`:
       `<text style="font-size:21px" y="142">${d}<tspan x="0" dy="26">${e}</tspan></text>`}
     <text style="font-size:19px" y="264">${c}</text>
    </g></g>`).join('')}
   </g>`;
 }
 function orchestra(){
  const door='M89 452V299A37 40 0 0 1 163 299V446Z';
  const window='M190 400V286Q190 244 237 244L359 234Q400 229 400 278V388Z';
  return `${artwork}
   ${gradient('interior',[['#c78549'],['#ffe4ac'],['#ad6841'],['#f9c97b']])}
   ${gradient('shop-lamp',[['#fffde2'],['#ffa946',.48],['#ef9352',0]],true)}
   <g class="appear">
    <path d="${door}" fill="url(#interior)"/>
    ${cut('entry',door,`<g transform="translate(-7 189) scale(.48)">${cut('display',window)}</g>`)}
    <path d="M89 450L162 444 200 470 84 478Z" fill="url(#shop-lamp)"/>
    <g class="shop-light">
     ${cut('light-wash',window,'<ellipse cx="295" cy="263" rx="191" ry="179" fill="url(#shop-lamp)"/>')}
     <path d="${window}" fill="#ffb043" opacity=".23"/>
    </g>
   </g>
   <g class="fold door stock">${cut('door-leaf',door)}</g>`;
 }
 function mamico(media){
  const glass='M115 96Q111 67 138 65L154 63Q160 78 171 77L228 70Q240 69 242 52L261 49Q280 46 290 70L351 368Q358 388 333 396L199 421Q175 423 170 397Z';
  const arm='M282 246Q278 230 298 221L433 156Q440 153 446 161L459 187Q461 194 453 199L321 264Z';
  const body='M286 256L294 239Q305 225 321 240L342 255 473 241Q481 241 482 252L486 281 481 282 495 382Q498 401 476 407L337 429Q308 432 306 413L293 303 286 301Z';
  const slides=media.map(m=>`<image class="shot" href="${safeUrl(m.src)}" x="1" y="23" width="172" height="307" preserveAspectRatio="xMidYMid meet"/>`).join('');
  return `<g class="fold phone">
   <defs><linearGradient id="phone-rim" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#67839e"/><stop offset=".84" stop-color="#96aec9"/><stop offset="1" stop-color="#5d758d"/></linearGradient></defs>
   <path class="appear" d="M300 140L317 149 364 366Q370 403 331 414L235 431 215 381Z" fill="url(#phone-rim)" stroke="#657e94" stroke-width="3"/>
   ${cut('mobile','M30 15H308L330 207 283 228 280 260 293 302 305 418 250 460H30Z')}
   ${cut('screen',glass,`<g class="appear" transform="matrix(.99 -.163 .175 .99 113 73)">
      <rect x="-12" y="-10" width="198" height="374" fill="#19181b"/>${slides}
    </g>`)}
   </g>
   <g class="fold slate"><g class="arm">${cut('clapstick',arm)}</g>${cut('clapper',body)}</g>`;
 }
 function taylors(media){
  const drape='M207 163Q269 151 289 191V393L256 389V314L216 315Z';
  const booth='M170 404V201Q173 164 225 161Q286 158 289 207V403Z';
  return `${artwork}
   ${gradient('booth-light',[['#fff6c7'],['#dfa560'],['#964720'],['#57290e']])}
   ${gradient('expose',[['white'],['#fffdeb',.82],['#fff5d7',0]],true)}
   <g class="appear">
    <path d="${booth}" fill="url(#booth-light)"/>
    <ellipse cx="227" cy="268" rx="72" ry="136" fill="url(#expose)" opacity=".46"/>
    ${cut('chair','M182 331Q218 308 261 326V349L226 355V393L248 400H189L218 389V355L182 350Z')}
   </g>
   <g class="fold curtain">${cut('fabric',drape)}</g>
   <circle class="exposure" cx="220" cy="238" r="196" fill="url(#expose)"/>
   <g class="print stock">
    <rect x="317" y="190" width="105" height="290" rx="2" fill="#fff"/>
    ${print(media[0],1672,941,'716 132 218 637',322,195,95,280)}
   </g>`;
 }
 function ecover(){
  const bulbs='M161 110Q161 83 196 83H320Q350 83 350 108V146Q348 178 318 201L271 235Q259 243 259 250Q260 255 276 266L328 303Q351 318 351 344V390Q351 414 314 414H188Q160 414 161 390V345Q161 318 182 304L238 265Q250 258 250 250Q250 241 239 235L191 203Q161 182 161 152Z';
  const pool=(id,height)=>`<g class="${id}">
   <rect x="150" width="212" height="${height}" fill="url(#refill)"/>
   <rect x="150" width="212" height="${height}" fill="url(#edge-light)"/>
   <ellipse rx="96" ry="11" cx="255" fill="#cbdc91"/><ellipse rx="96" ry="11" cx="255" fill="url(#edge-light)" stroke="#f5ffda" stroke-width="2"/>
  </g>`;
  return `
   ${gradient('refill',[['#9db368'],['#bacc8a'],['#cfdba4']])}
   ${gradient('glint',[['#fff',.63],['#fff',0]],true)}
   <defs>
    <linearGradient id="glass-wall">
     <stop stop-color="#8cabb6"/><stop offset=".08" stop-color="#ccd6db"/><stop offset=".2" stop-color="#f5f6f6"/>
     <stop offset=".34" stop-color="#d6e0e5"/><stop offset=".68" stop-color="#c3d2d9"/><stop offset=".86" stop-color="#e6eef1"/><stop offset="1" stop-color="#adc4cb"/>
    </linearGradient>
    <linearGradient id="edge-light">
     <stop stop-color="#507347" stop-opacity=".6"/><stop offset=".17" stop-color="#fffde0" stop-opacity=".33"/><stop offset=".5" stop-color="#6f8651" stop-opacity=".43"/><stop offset=".83" stop-color="#fffec4" stop-opacity=".64"/><stop offset="1" stop-color="#6b8134" stop-opacity=".75"/>
    </linearGradient>
   </defs>
   <g class="vessel">${artwork}
    <g class="appear">
     ${cut('reservoir',bulbs,`<rect width="512" height="512" fill="url(#glass-wall)"/>
      <path d="M168 126 Q171 85 221 89 L195 179 Q172 170 168 126M165 360 Q166 313 225 289L194 389Q167 387 165 360" fill="url(#glint)"/>
      <g class="gravity">
       <g opacity=".84">
        ${cut('inlet','M0 0H512V237H0Z',pool('upper',240))}
        ${cut('outlet','M0 237H512V474H0Z',pool('lower',200))}
       </g>
       <path class="stream" stroke="#a1b36c" stroke-width="6"/>
       <path class="highlight" stroke="#f0fac4" stroke-width="2"/>
       <ellipse class="ripple" cx="256" rx="29" ry="6" stroke="#f8ffda" stroke-width="2"/>
      </g>
      <ellipse cx="192" cy="148" rx="23" ry="90" fill="url(#glint)"/>
      <ellipse cx="317" cy="365" rx="27" ry="94" fill="url(#glint)"/>`)}
    </g>
   </g>`;
 }
 // Rotate the render once. Once inverted, the liquid responds to gravity in screen space.
 function pour(root,announce){
  const vessel=$('.vessel',root),gravity=$('.gravity',root);
  const src=$('.upper',root),dst=$('.lower',root),stream=$('.stream',root);
  const light=$('.highlight',root),ring=$('.ripple',root);
  let reversed=false,busy=false;
  return ()=>{
   if(busy)return;
   busy=true;
   root.classList.add('engaged');
   announce('Refilling…','Liquid is flowing into the other bottle');
   const started=performance.now();
   function draw(now){
    if(!root.isConnected)return;
    const ms=motion.matches?3000:now-started;
    const turn=Math.min(ms/670,1),progress=Math.min(1,Math.max(0,(ms-620)/2110));
    const angle=(reversed?180:0)+180*turn*turn*(3-2*turn);
    vessel.setAttribute('transform',`rotate(${angle} 255 237)`);
    gravity.setAttribute('transform',reversed?'':'rotate(180 255 237)');
    // Once the neck empties, the last part of the stream falls clear of it.
    const surface=132+117*Math.pow(progress,1.8);
    const level=402-83*(1-Math.pow(1-progress,1.35));
    src.setAttribute('transform',`translate(0 ${surface})`);
    dst.setAttribute('transform',`translate(0 ${level})`);
    const fall=237+Math.max(0,progress-.94)*1350;
    const path=`M255 ${fall}V${level+2}`;
    stream.setAttribute('d',path);light.setAttribute('d',path);
    ring.setAttribute('cy',level);
    ring.setAttribute('rx',12+32*((progress*5)%1));
    ring.setAttribute('ry',3+5*((progress*5)%1));
    const flowing=progress>0&&progress<1;
    stream.style.opacity=light.style.opacity=flowing?'1':'0';
    ring.style.opacity=flowing?String(1-((progress*5)%1)):'0';
    if(progress<1)requestAnimationFrame(draw);
    else{
     reversed=!reversed;busy=false;
     announce('Tap to turn again','Turn the hourglass again. The lower bottle is full.');
    }
   }
   draw(started);
  };
 }
 // Each button retains focus and has a changing instruction and accessible action.
 const exhibits=[
  [amazon,['Tap to open','Butter Yellow · Next','Seafoam Green · Close'],
    ['Open the box to discover Butter Yellow','See the Seafoam Green collection','Close the delivery box']],
  [sjm,['Tap to read','News · Next','Memes · Next','Facts · Next','Quizzes · Close'],
    ['Open the Friday News Bulletin','Read Journalism Memes','Read Facts','Read Quizzes','Fold the newspaper']],
  [orchestra,['Tap to open','Tap to close'],['Open the shop and light the windows','Close the shop']],
  [mamico,['Tap to play','Reels · Next','Influencers · Next','Activation · Next','Seeding · Close'],
    ['Play Mamico Reels and promotions','Show influencer content','Show the campaign activation','Show product seeding','Close the campaign on the phone']],
  [ecover,['Tap to turn'],['Turn the refill hourglass']],
  [taylors,['Tap to take a photo','Tap to reset'],['Open the curtain and take a photo','Reset the photo booth']]
 ];
 return function showCampaign(container,index){
  const [compose,cues,actions]=exhibits[index];
  const p=MARKETING[index];
  const x=-512*(index%3),y=-512*Math.floor(index/3);
  container.innerHTML=`<div class="miniature promo-${index}">
    <button class="actuator" type="button" aria-describedby="prompt">
     <svg aria-hidden="true" class="campaign-art" viewBox="0 0 512 512">
      <defs>
       <clipPath id="one-cell"><rect width="512" height="512"/></clipPath>
       <g id="collectible" clip-path="url(#one-cell)"><image href="assets/marketing-collectibles.webp" x="${x}" y="${y}" width="1536" height="1024"/></g>
      </defs>
      ${compose(p.bulletin.media)}
     </svg>
    </button>
    <span class="cue" id="prompt" aria-live="polite"></span>
   </div>`;
  const root=$('.miniature',container),button=$('button',root),prompt=$('.cue',root);
  function announce(label,action){
   prompt.textContent=label;
   button.setAttribute('aria-label',OBJECTS[index].name+' — '+action);
  }
  announce(cues[0],actions[0]);
  if(compose===ecover){button.onclick=pour(root,announce);return}
  let step=0;
  const layers=list('.sheet,.shot',root),slate=$('.slate',root);
  button.onclick=()=>{
   step=(step+1)%cues.length;
   root.classList.toggle('engaged',step!==0);
   if(slate){
    slate.classList.remove('clap');
    slate.getBoundingClientRect();
    slate.classList.add('clap');
   }
   layers.forEach((layer,i)=>layer.classList.toggle('current',step===i+1));
   announce(cues[step],actions[step]);
  };
 };
})();
