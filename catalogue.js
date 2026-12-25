const main = document.querySelector('#main');
const lightbox = document.querySelector('#lightbox');
const projectDialog = document.querySelector('#project-dialog');
const dialogShell = document.querySelector('#dialog-shell');
// Keep the original project records intact, combining the marketing collections at navigation level.
const sourceDigital=COLLECTIONS.find(c=>c.id==="digital");
const sourceCampaigns=COLLECTIONS.find(c=>c.id==="communications");
const sourceInteraction=COLLECTIONS.find(c=>c.id==="interaction");
const DISCIPLINES = [
  {id:"marketing",name:"Marketing & Communications",short:"Marketing & Communications",color:"#BFC1F6",projects:[...sourceDigital.projects,...sourceCampaigns.projects]},
  sourceInteraction
];
const MARKETING = DISCIPLINES[0].projects;
const OBJECTS = [
 {name:"Amazon",specialisation:"Digital Campaign Strategy",tile:"#dfc7a0",ambient:"#efe9df",art:"delivery box containing home décor"},
 {name:"SJM",specialisation:"Social Media Strategy",tile:"#c5c9eb",ambient:"#e8e8ef",art:"folded newspaper and microphone"},
 {name:"Orchestra",specialisation:"Brand Launch",tile:"#e0b9ad",ambient:"#f0e7e2",art:"children’s clothing storefront"},
 {name:"Mamico",specialisation:"Marketing & Creative Strategy",tile:"#a9c7e2",ambient:"#e4ebed",art:"smartphone and clapperboard"},
 {name:"Ecover",specialisation:"Sustainability Campaign",tile:"#c2d0b4",ambient:"#e9ede3",art:"hourglass formed from refill bottles"},
 {name:"Taylors of Harrogate",specialisation:"Experiential Marketing",tile:"#d6c2b4",ambient:"#ebe5e0",art:"giant teacup photobooth"}
];
const INTERACTION_OBJECTS=[
 {name:"L’Oréal Brandstorm",title:"Smart Refill Station",discipline:"Product & service design",tile:"#d6dbe2",art:"Miniature smart refill station"},
 {name:"Acasă 124",title:"Acasă 124",discipline:"Tangible interaction & physical computing",tile:"#e4d8c7",art:"Illuminated wooden house"},
 {name:"Rescue Station",title:"Rescue Station",discipline:"Creative computing & tangible interaction",tile:"#cdd9e2",art:"Miniature Morse code communication device"},
 {name:"Participatory Forest Experience",title:"Participatory Forest Experience",discipline:"Immersive & participatory design",tile:"#dfd9e8",art:"Miniature planetarium dome containing a forest"}
];
const EXPERTISE = [
  {title:"Marketing & strategy",skills:["Brand strategy","Go-to-market","Integrated campaigns","Market research","Creative briefing","Experiential marketing"]},
  {title:"Digital marketing",skills:["Paid media","Social media","Content strategy","Campaign optimisation","Performance analytics","E-commerce"]},
  {title:"Interaction & design",skills:["Design research","UX/UI design","Concept development","Experience design","Prototyping","Physical computing"]},
  {title:"Communication & delivery",skills:["Brand storytelling","Pitching","Team collaboration","Project management","Stakeholder relations","AI workflows"]}
];
const TOOLKIT = [
  {name:"Figma",logo:"figma",group:"Design"},
  {name:"Canva",logo:"canva",group:"Design"},
  {name:"Adobe Photoshop",logo:"photoshop",detail:"Intermediate",group:"Design"},
  {name:"Adobe Illustrator",logo:"illustrator",detail:"Intermediate",group:"Design"},
  {name:"Claude",logo:"claude",detail:"Anthropic",group:"AI"},
  {name:"Meta Ads Manager",logo:"meta",group:"Marketing"},
  {name:"Google Analytics",logo:"analytics",group:"Marketing"},
  {name:"Microsoft 365",logo:"microsoft",detail:"Word · Excel · PowerPoint",group:"Productivity"},
  {name:"Arduino",logo:"arduino",detail:"IDE & App Lab",group:"Prototyping"},
  {name:"OpenSCAD",logo:"openscad",group:"Prototyping"}
];
const esc = value => String(value??'').replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v]));
const pad = n => String(n).padStart(2,'0');
const safeUrl = v => typeof v==='string' && (/^https?:\/\//i.test(v)||/^assets\/[\w./-]+$/i.test(v)) ? esc(v) : '';
const introduction = `
            <p>What makes someone stop scrolling, walk into a store or remember an experience long after it's over? That's a question I keep coming back to.</p>
            <p>My work has taken me from digital campaigns at Amazon to launching a retail brand in Moldova, and now to a Master's in Interaction Design at Malmö University.</p>
            <p>I've worked with brands, audiences, budgets and creative concepts. These days, I also work with sensors, prototypes and interactive spaces.</p>
            <p>The mediums have changed, but my curiosity hasn't. I'm still interested in how a good idea can become something people genuinely want to engage with.</p>
`;
const svg=(path,box='0 0 24 24')=>`<svg viewBox="${box}" aria-hidden="true"><path d="${path}"/></svg>`;
const icons={
 up:svg('M4 20 20 4 M6 4H20V18'),left:svg('M15.5 5 8.5 12 15.5 19'),right:svg('M8.5 5 15.5 12 8.5 19'),
 prev:svg('M21 12H3M11 4 3 12 11 20'),next:svg('M3 12H21M13 4 21 12 13 20'),
 expand:svg('M14 3H21V10M21 3 14 10 M10 21H3V14M3 21 10 14'),close:svg('M5 5 19 19 M5 19 19 5'),
 spin:svg('M88 84A48 48 0 1 1 88 16L86 6 M88 16 78 17','0 0 104 104'),
 drag:svg('M4 3Q61 34 118 3M5 8 4 3 10 3M112 3H118L117 8','0 0 122 21')
};
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const cycle=(v,n)=>(v%n+n)%n;
const $=(s,root=document)=>root.querySelector(s);
const list=(s,root=document)=>[...root.querySelectorAll(s)];
const arrowButton=(label,icon,action)=>`<button type="button" class="round" aria-label="${label}" data-action="${action}">${icons[icon]}</button>`;
const facts={
 'brandstorm-smart-refill':[['3','Team members'],['Brandstorm','Competition concept']],
 'acasa-124':[['Arduino','Nano 33 BLE Sense'],['RGB','LED ring'],['Piezo','Speaker']],
 'rescue-station':[['3','Team members'],['1 week','Development time'],['UNO Q','Arduino board']],
 'participatory-forest-experience':[['4','Tree types'],['Unity','3D environment'],['DomeTools','Fisheye projection']]
};
const projectIntro=['A smart refill station and digital platform for professional hairstylists.','Turn the house toward home to light it up and hear a Romanian carol.','Send a signal to Earth using Morse code.','Choose a tree on your phone and watch it grow in the dome.'];
function tabs(id,items,heading){
 return `<div class="tabs" role="tablist" aria-label="${esc(heading)}">${items.map(([label],i)=>`<button role="tab" id="${id}-t${i}" aria-selected="${i===0}" tabindex="${i===0?0:-1}" aria-controls="${id}-p${i}">${esc(label)}</button>`).join('')}</div>
 <div class="panels">${items.map(([,html],i)=>`<div id="${id}-p${i}" role="tabpanel" aria-labelledby="${id}-t${i}" tabindex="0" ${i?'hidden':''}>${html}</div>`).join('')}</div>`;
}
function activateTabs(root){
 const buttons=list('[role=tab]',root),panels=list('[role=tabpanel]',root);
 function reveal(i){
   buttons.forEach((btn,j)=>{btn.setAttribute('aria-selected',i===j);btn.tabIndex=i===j?0:-1;panels[j].hidden=i!==j});
 }
 buttons.forEach((btn,i)=>{
   btn.onclick=()=>reveal(i);
   btn.onkeydown=e=>{
    const next={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:buttons.length-1}[e.key];
    if(next==null)return;
    e.preventDefault();const j=cycle(next,buttons.length);reveal(j);buttons[j].focus({preventScroll:true});
   };
 });
}
const alignSkills=new ResizeObserver(([{target}])=>{
 for(const group of list('.skill-list',target)){
  let top;
  for(const item of group.children){item.classList.toggle('line-start',item.offsetTop!==top);top=item.offsetTop}
 }
});
function about(){
 const groups=[['Marketing',[...EXPERTISE[0].skills,...EXPERTISE[1].skills]],['Interaction Design',EXPERTISE[2].skills],['Communication',EXPERTISE[3].skills]];
 main.innerHTML=`<section class="about page"><h1>A little about me.</h1>
 <div class="intro">${introduction}</div>
 <section class="expertise" aria-label="Expertise">${tabs('skills',groups.map(([label,skills])=>[label,`<ul class="skill-list">${skills.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`]),'Skill categories')}</section>
 <ul class="dock" aria-label="Toolkit">${TOOLKIT.map(tool=>`<li tabindex="0" aria-label="${esc(tool.name)}" data-logo="${tool.logo}"><img src="assets/tool-logos/${tool.logo}.png" alt=""><span>${esc(tool.name)}${tool.detail?`<small>${esc(tool.detail)}</small>`:''}</span></li>`).join('')}</ul>
 </section>`;
 activateTabs(main);alignSkills.observe($('.expertise'));
}
function contact(){main.innerHTML=`<section class="contact page"><h1>Let's connect.</h1><a href="mailto:${esc(PROFILE.email)}">${esc(PROFILE.email)}</a></section>`}
