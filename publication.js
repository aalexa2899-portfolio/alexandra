function narrative(p){
 const sections=stories[p.id].map(([heading,body])=>
  `<section><h3>${esc(heading)}</h3><p>${esc(body)}</p></section>`).join('');
 const link=p.bulletin.externalLink;
 return sections+(link?`<a class="more" href="${safeUrl(link.url)}" target="_blank" rel="noopener noreferrer">${esc(link.label)}</a>`:'');
}
function figures(p){
 const b=p.bulletin;
 const items=b.impact||b.planningFigures||facts[p.id]?.map(([value,label])=>({value,label}));
 if(!items)return '';
 const label=b.impact?'Project results':b.planningFigures?'Consumer research and proposed campaign plan':'Project facts';
 return `<footer class="figures n${items.length}" aria-label="${label}">${items.map(({value,unit,label,detail})=>
  `<div><strong>${esc(value)}${unit?` <small>${esc(unit)}</small>`:''}</strong>
   <span>${esc(label)}${detail?`<small>${esc(detail)}</small>`:''}</span></div>`).join('')}</footer>`;
}

// Indices refer to each project's original media. Group wide pieces by row,
// portrait work by column. Full files and original alt text stay intact.
const layouts={
 'amazon-home-trends': {rows:[[0,1,2],[3,4]],caption:'Colour collections, paid social and Amazon landing pages'},
 'sjm-social-media': {columns:[[0],[1],[2,3]],caption:'Educational posts, newsroom humour and the Instagram feed'},
 'orchestra-brand-launch': {columns:[[0],[1,2]],caption:'Influencer box, gift voucher and Back to School window displays'},
 'mamico-marketing-strategy': {columns:[[0],[1,2],[3,4]],caption:'Reels, influencer content, campaign activation, product seeding and illustrated tote'},
 'ecover-refill-campaign': {columns:[[2,1],[0]],caption:'Outdoor, digital and seasonal social advertising'},
 'taylors-cup-of-tea': {rows:[[0,3],[1,2]],caption:'The photo booth journey, campaign posters and German adaptations'},
 'brandstorm-smart-refill': {rows:[[0,1]],caption:'Station render and touchscreen interface'},
 'acasa-124': {rows:[[1],[0]],caption:'Illuminated prototype and internal construction'},
 'rescue-station': {rows:[[0],[1,2]],caption:'Finished device, component layout and digital interface'},
 'participatory-forest-experience': {rows:[[0],[1,2]],caption:'Dome testing, audience participation and the Unity environment'}
};
// Reserve each image's intrinsic aspect ratio before it loads.
const imageSizes={
 'assets/amazon-home-trends/product-collages.png':[1234,1080],
 'assets/amazon-home-trends/tiktok-butter-yellow.png':[400,864],
 'assets/amazon-home-trends/pinterest-mocha.png':[400,864],
 'assets/amazon-home-trends/matcha-landing-page.png':[1350,864],
 'assets/amazon-home-trends/whats-trending-now.png':[595,420],
 'assets/sjm/journalism-tips.png':[472,692],
 'assets/sjm/journalism-meme.png':[472,682],
 'assets/sjm/seasonal-reel.png':[354,767],
 'assets/sjm/instagram-profile.png':[472,1023],
 'assets/orchestra/influencer-box.webp':[944,1075],
 'assets/orchestra/voucher.jpg':[1280,853],
 'assets/orchestra/storefront.jpg':[1280,960],
 'assets/mamico/instagram-reels.webp':[944,1668],
 'assets/mamico/influencer-content.webp':[944,1697],
 'assets/mamico/participatory-campaign.webp':[944,1677],
 'assets/mamico/influencer-product.webp':[944,1683],
 'assets/mamico/illustrated-tote.jpg':[984,1280],
 'assets/ecover/holiday.png':[893,1761],
 'assets/ecover/hourglass.png':[1374,1145],
 'assets/ecover/billboard.png':[1484,1060],
 'assets/taylors/activation.png':[1672,941],
 'assets/taylors/poster-series.webp':[1536,1080],
 'assets/taylors/german-posters.webp':[1576,1080],
 'assets/taylors/teacup.png':[1672,941],
 'assets/brandstorm/refill-station.webp':[804,695],
 'assets/brandstorm/smart-refill-workstation.png':[1567,1004],
 'assets/acasa/construction.webp':[1672,941],
 'assets/acasa/studio.webp':[1672,941],
 'assets/rescue-station/studio.webp':[1672,941],
 'assets/rescue-station/system.webp':[1672,941],
 'assets/rescue-station/digital-interface.webp':[1920,1164],
 'assets/forest/dome-testing.png':[1920,1080],
 'assets/forest/participation.png':[1672,941],
 'assets/forest/unity-environment.png':[1919,938]
};

function editorialGallery(p){
 const {rows,columns,caption}=layouts[p.id],media=p.bulletin.media;
 const bands=rows||columns;
 const ratios=media.map(m=>{const [w,h]=imageSizes[m.src];return w/h});
 // The gallery height equals width * slope + gap * offset. Invert this
 // relationship to use the room available without ever cropping a photograph.
 const sum=xs=>xs.reduce((a,b)=>a+b,0);
 const weights=bands.map(ids=>rows?1/sum(ids.map(i=>ratios[i])):1/sum(ids.map(i=>1/ratios[i])));
 const total=sum(weights),gaps=sum(weights.map((w,j)=>w*(bands[j].length-1)));
 const slope=rows?total:1/total;
 const offset=rows?bands.length-1-gaps:(gaps-bands.length+1)/total;
 const maxWidth=`calc(var(--room) * ${(1/slope).toFixed(6)} - var(--g) * ${offset.toFixed(6)})`;
 const maxCount=Math.max(...bands.map(ids=>ids.length));
 const pieces=bands.map((ids,j)=>{
  const style=rows?'':`style="flex:${weights[j]} 1 calc(var(--g) * ${weights[j]*(maxCount-ids.length)})"`;
  const prints=ids.map(i=>{
   const item=media[i],[w,h]=imageSizes[item.src];
   const phone=p.id==='sjm-social-media'&&i>=2;
   return `<button type="button" class="print${phone?' phone':''}" data-print="${i}" aria-label="Enlarge ${esc(item.caption)}" aria-haspopup="dialog" style="--ratio:${ratios[i]}">
    <img width="${w}" height="${h}" src="${safeUrl(item.src)}" alt="${esc(item.alt)}" draggable="false"></button>`;
  }).join('');
  return `<div class="band" ${style}>${prints}</div>`;
 }).join('');
 return `<figure class="portfolio-plate" style="--max-plate:${maxWidth}">
  <div class="prints ${rows?'rows':'columns'}">${pieces}</div>
  <figcaption>${esc(caption)}</figcaption>
 </figure>`;
}

let returnTo=null,exitMotion=null,closing=false;
function showPrint(item,source){
 lightbox.innerHTML=`<button class="lightbox-close dismiss" aria-label="Close image" autofocus>${icons.close}</button>
   <figure class="enlargement"><div class="frame"><button class="art" type="button" aria-label="Zoom image" aria-pressed="false">
    <img src="${safeUrl(item.src)}" alt="${esc(item.alt)}" draggable="false"></button></div>
    <figcaption>${esc(item.caption)}</figcaption></figure>`;
 const figure=$('.enlargement',lightbox),frame=$('.frame',figure),button=$('.art',figure);
 const img=$('img',button);
 button.onclick=e=>{
  if(!img.naturalWidth)return;
  const rect=img.getBoundingClientRect();
  // Ignore letterboxing so zoom centres on the detail the visitor chose.
  const scale=Math.min(rect.width/img.naturalWidth,rect.height/img.naturalHeight);
  const width=img.naturalWidth*scale,height=img.naturalHeight*scale;
  const x=e.detail ? .5 + (e.clientX-rect.left-rect.width/2)/width:.5;
  const y=e.detail ? .5 + (e.clientY-rect.top-rect.height/2)/height:.5;
  const zoom=figure.classList.toggle('zoom');
  button.setAttribute('aria-pressed',zoom);
  button.setAttribute('aria-label',zoom?'Fit image':'Zoom image');
  if(zoom){
   button.style.setProperty('--width',Math.max(width*2,img.naturalWidth,frame.clientWidth)+'px');
   frame.scrollTo(frame.scrollWidth*x-frame.clientWidth/2,frame.scrollHeight*y-frame.clientHeight/2);
  }else frame.scrollTo(0,0);
 };
 $('.dismiss',lightbox).onclick=()=>lightbox.close();
 lightbox.onclose=()=>{
  if(lightbox.open)return;
  lightbox.replaceChildren();
  if(projectDialog.open&&!closing&&source.isConnected)source.focus({preventScroll:true});
 };
 lightbox.showModal();
}
function openPublication(c,p){
 if(projectDialog.open&&projectDialog.dataset.id===p.id&&!closing)return;
 exitMotion?.cancel();closing=false;
 if(lightbox.open)lightbox.close();
 const i=c.projects.indexOf(p);
 const meta=p.id==='taylors-cup-of-tea'?[]:
  p.id==='rescue-station'?[p.description,p.period]:
  p.id==='brandstorm-smart-refill'?[p.description]:
  p.id==='participatory-forest-experience'?[p.projectType,p.period]:
  [p.role||p.description||p.discipline,p.market,p.period,p.projectType,p.contextDetail].filter(Boolean);
 const n=p.name.length,scale=p.bulletin.phases?3.95:n>31?3.12:n>24?3.45:n>15?3.95:4.5;
 if(!projectDialog.open)returnTo=document.activeElement===document.body?$('.cta'):document.activeElement;
 dialogShell.innerHTML=`<header class="running"><p class="folio-label">${pad(i+1)} <span>/</span> ${esc(c.name)}</p>
  <button class="dismiss" aria-label="Close case study" autofocus>${icons.close}</button></header>
  <article class="spread">
   <div class="copy"><header class="headline"><p class="company">${esc(p.company)}</p>
    <h2 id="case-title" style="--scale:${scale}">${esc(p.name)}</h2>
    ${meta.length?`<div class="meta">${meta.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`:''}
   </header>
   <div class="narrative">${narrative(p)}</div></div>${editorialGallery(p)}
  </article>${figures(p)}`;
 projectDialog.dataset.id=p.id;
 for(const btn of list("[data-print]",dialogShell)){
  btn.onclick=()=>showPrint(p.bulletin.media[Number(btn.dataset.print)],btn);
 }
 $('.dismiss',dialogShell).onclick=closePublication;
 if(!projectDialog.open)projectDialog.showModal();
 projectDialog.scrollTop=0;
 $('.dismiss',dialogShell).focus({preventScroll:true});pageTitle(p.name);
}
function hidePublication(){
 if(lightbox.open)lightbox.close();
 const finish=()=>{
  projectDialog.close();
  if(returnTo?.isConnected)returnTo.focus({preventScroll:true});
  closing=false;exitMotion=null;
  dialogShell.replaceChildren();lightbox.replaceChildren();
  if(wheel)pageTitle(selected(collection(page)).company+' · '+collection(page).name);
 };
 if(motion.matches){finish();return}
 closing=true;
 exitMotion=projectDialog.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(8px) scale(.993)'}],{duration:180,easing:'ease-in',fill:'forwards'});
 exitMotion.onfinish=()=>{exitMotion.cancel();finish()};
}
function closePublication(){
 if(closing)return;
 if(history.state?.bulletin){history.back();return}
 try {history.replaceState({selection:chosen[page]},'','#'+page);}
 catch(error){console.warn('Case study URL could not be reset',error);}
 if(projectDialog.open)hidePublication();
}
projectDialog.addEventListener('cancel',e=>{e.preventDefault();closePublication()});
for(const modal of [projectDialog,lightbox]){
 let outside=false;
 modal.onpointerdown=e=>{outside=e.target===modal};
 modal.onclick=e=>{if(outside&&e.target===modal){if(modal===lightbox)modal.close();else closePublication()}};
}
// Dialog autofocus also runs for pointer opens. Only show the close ring
// when entering or navigating a dialog with the keyboard.
function markInput(keyboard){
 for(const modal of [projectDialog,lightbox])modal.toggleAttribute('data-keyboard',keyboard);
}
document.addEventListener('pointerdown',()=>markInput(false),true);
document.addEventListener('keydown',e=>{
 if(!e.altKey&&!e.ctrlKey&&!e.metaKey)markInput(true);
},true);
