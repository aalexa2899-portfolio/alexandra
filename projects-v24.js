/*
  PORTFOLIO CONTENT
  Each compact array is an illustrative sample. To replace a sample or add a
  real project, use a project object in that collection's projects array:
  { id: "unique-slug", name: "Project name", discipline: "Discipline",
    description: "Short preview", cover: "assets/my-cover.webp",
    alt: "Descriptive alt text", sample: false,
    modules: [{type:"overview",title:"Context & objectives",text:"..."}] }
  The case page renders the modules in the order of its modules array. You can
  omit, reorder and repeat modules; choose overview, role, approach, gallery,
  process, media, outcome or skills. Use the existing sample modules for shapes.
  Add assets under dist/assets/.
  Media supports image, video (local file), embed (approved iframe URL), and
  link (a live prototype or demonstration). Supply real alt text and captions.
  Profile contact fields are intentionally empty until confirmed.
*/
const PROFILE = {
  name: "Alexandra Alexa",
  intro: "Creative thinking, from the stories we tell to the experiences we design.",
  bio: "I’m a multidisciplinary creative with a background in marketing, media and communications, currently pursuing a Master’s in Interaction Design.",
  portrait: null,
  cv: null,
  email: "aalexa2899@gmail.com",
  phone: null,
  linkedin: null
};
const COLLECTIONS = [
  {id:"interaction", name:"Interaction Design", short:"Interaction Design", description:"Interfaces, tangible objects and experiences.", color:"#A3B5E4", projects:[
    {
      id:"brandstorm-smart-refill",
      name:"Smart Refill Station",
      discipline:"Interaction Design",
      company:"L'Oréal Brandstorm",
      description:"Product & Service Design Concept",
      projectType:"Brandstorm competition concept",
      contextDetail:"Team of 3 · Not commercially launched",
      cardNumber:"01",
      cover:"assets/brandstorm/refill-station.webp",
      alt:"L’Oréal Smart Refill Station dispenser render",
      cardMedia:["assets/brandstorm/refill-station.webp","assets/brandstorm/smart-refill-workstation.png"],
      hideOriginalImageLink:true,
      sample:false,
      layout:"bulletin",
      bulletin:{
        mosaic:"brandstorm-mosaic",
        galleryTitle:"Concept visuals",
        overview:"Developed a smart refill station for professional hairstylists, supported by a dedicated digital platform designed to enhance the salon experience and reduce plastic waste.",
        personalContribution:"Led the development of the core idea, shaping the product concept, creative direction and campaign narrative within a team of three.",
        concept:{
          tagline:"Refill Today. Save Tomorrow.",
          text:"The concept combines physical and digital experiences to rethink how professional haircare products are used, experienced and replenished in salons."
        },
        contributionHeading:"Key design elements",
        contribution:[
          "Smart refill station for professional salon environments.",
          "Dedicated digital platform for hairstylists.",
          "Integration of physical and digital touchpoints.",
          "Sustainable product replenishment.",
          "Brand storytelling aligned with L’Oréal’s sustainability vision."
        ],
        skills:["Product innovation","Interaction design","Service design","Concept development","Creative direction","Sustainability","Multidisciplinary collaboration"],
        media:[
          {type:"image",src:"assets/brandstorm/refill-station.webp",alt:"Close-up concept render of a black L’Oréal refill bottle and silver dispenser bays",caption:"Smart Refill Station render"},
          {type:"image",src:"assets/brandstorm/smart-refill-workstation.png",alt:"Smart Refill workstation infographic showing the touchscreen, product catalogue, volume selection, refillable bottle, stock sensor and dispenser",caption:"Touchscreen interface and station features"}
        ]
      }
    },
    {
      id:"acasa-124",
      name:"Acasă 124",
      discipline:"Interaction Design",
      company:"Malmö University",
      description:"Tangible Interaction & Physical Computing",
      cardNumber:"02",
      year:"2026",
      period:"2026",
      cover:"assets/acasa/studio.webp",
      alt:"Acasă 124 wooden house lit with blue LEDs",
      cardMedia:["assets/acasa/construction.webp","assets/acasa/studio.webp"],
      hideOriginalImageLink:true,
      sample:false,
      layout:"bulletin",
      bulletin:{
        mosaic:"acasa-mosaic",
        galleryTitle:"Object, interaction & making",
        overview:"Acasă 124 is an interactive wooden house designed to transform homesickness into a meaningful everyday ritual. It creates a symbolic connection between my current home in Malmö and my hometown, Chișinău, Moldova.",
        concept:{
          heading:"Interaction concept",
          tagline:"Rotate the house to find home.",
          text:"When the house aligns with the geographical direction of Chișinău, its lighting changes and it plays the traditional Romanian Christmas carol “O, brad frumos.”"
        },
        contributionHeading:"My contribution",
        contribution:[
          "Concept development and personal storytelling.",
          "Physical interaction design.",
          "Electronics integration and Arduino programming.",
          "Laser-cut wooden enclosure design.",
          "Sensor calibration, prototyping and testing."
        ],
        technology:"Arduino Nano 33 BLE Sense, magnetometer, RGB LED ring, piezo speaker and laser cutting.",
        skills:["Physical computing","Tangible interaction","Creative coding","Emotional design","Digital fabrication","Rapid prototyping"],
        media:[
          {type:"image",src:"assets/acasa/construction.webp",preview:"assets/acasa/construction-preview.webp",alt:"Exploded view of the laser cut wooden enclosure, Arduino, magnetometer, LED ring and piezo buzzer",caption:"Construction and electronics"},
          {type:"image",src:"assets/acasa/studio.webp",preview:"assets/acasa/studio-preview.webp",alt:"Acasă 124 illuminated with blue light shining through the wooden cutouts",caption:"The illuminated house"}
        ]
      }
    },
    {
      id:"rescue-station",
      name:"Rescue Station",
      discipline:"Interaction Design",
      company:"Malmö University × Arduino Workshop",
      description:"Tangible Interaction & Creative Computing",
      cardNumber:"03",
      year:"2026",
      period:"2026",
      projectType:"Arduino workshop · 2026",
      contextDetail:"Team of 3 · Developed in 1 week",
      cover:"assets/rescue-station/studio.webp",
      alt:"White Rescue Station with physical Morse code buttons",
      cardMedia:["assets/rescue-station/studio.webp","assets/rescue-station/system.webp","assets/rescue-station/digital-interface.webp"],
      hideOriginalImageLink:true,
      sample:false,
      layout:"bulletin",
      bulletin:{
        mosaic:"rescue-mosaic",
        galleryTitle:"Prototype, interface & making",
        overview:"A tangible communication device for a fictional space survival scenario. Stranded on an unknown planet, the user must send Morse code signals to Earth to request assistance.",
        concept:{
          heading:"Interaction concept",
          tagline:"Send a signal to Earth.",
          text:"Physical buttons represent dots and dashes. The system interprets the transmitted signals and responds through audio and the digital interface."
        },
        contributionHeading:"My contribution",
        contribution:[
          "Creative concept development.",
          "Hardware experimentation with Arduino Modulino modules.",
          "Python and C++ programming in Arduino App Lab.",
          "Enclosure design and 3D modelling in OpenSCAD.",
          "Interaction prototyping and functional testing."
        ],
        technology:"Arduino UNO Q, Modulino Buttons, Modulino Buzzer, Arduino App Lab, OpenSCAD and 3D printing.",
        skills:["Physical computing","Creative coding","Tangible interaction","3D modelling","Digital fabrication","Rapid prototyping","Teamwork"],
        externalLink:{url:"https://projecthub.arduino.cc/sbrbs90/rescue-station-3cece0",label:"Explore on Arduino Project Hub"},
        media:[
          {type:"image",src:"assets/rescue-station/studio.webp",preview:"assets/rescue-station/studio-preview.webp",alt:"Rescue Station with three physical Morse code buttons and a white enclosure",caption:"The finished prototype"},
          {type:"image",src:"assets/rescue-station/system.webp",preview:"assets/rescue-station/system-preview.webp",alt:"Exploded view of the UNO Q, buttons and buzzer with the sequence for transmitting signals",caption:"Components and interaction"},
          {type:"image",src:"assets/rescue-station/digital-interface.webp",alt:"Full-screen Rescue Station web interface displaying a successful Morse code distress signal",caption:"Digital interface & signal feedback"}
        ]
      }
    },
    {
      id:"participatory-forest-experience",
      name:"Participatory Forest Experience",
      discipline:"Interaction Design",
      company:"Malmö University × Wisdome",
      description:"Immersive environment & interactive prototyping",
      year:"2026",
      period:"2026",
      projectType:"Fulldome interaction prototype",
      contextDetail:"Collaborative project",
      cardNumber:"04",
      cover:"assets/forest/dome-testing.png",
      alt:"Forest environment projected during testing inside the dome",
      cardMedia:["assets/forest/dome-testing.png","assets/forest/participation.png","assets/forest/unity-environment.png"],
      hideOriginalImageLink:true,
      sample:false,
      layout:"bulletin",
      bulletin:{
        mosaic:"forest-mosaic",
        galleryTitle:"Environment, dome & prototyping",
        overview:"The project investigates how a fulldome cinema can move beyond passive viewing to offer an experience that is both interactive and relaxing. The idea is to transform a dry, empty landscape into a living forest through the participation of the audience.",
        concept:{
          heading:"Interaction concept",
          tagline:"A forest created together.",
          text:"Visitors scan a QR code, choose from four types of trees on their phones, and watch their trees grow in the dome in real time. As more people join, the landscape gradually comes to life."
        },
        contributionHeading:"Approach & prototyping",
        contribution:[
          "Developed and tested the 3D landscape, terrain, trees and atmosphere in Unity.",
          "Explored a fantasy-inspired visual style and fisheye projection with DomeTools.",
          "Mapped the interaction journey from phone selection to tree growth.",
          "Designed automatic placement to prevent trees overlapping.",
          "Tested the interactive experience in the dome."
        ],
        technology:"Unity, DomeTools, 3D environments, real-time animation and mobile web interaction.",
        skills:["Immersive design","Interaction design","3D environments","Experience prototyping","Collaborative design","User interaction"],
        media:[
          {type:"image",src:"assets/forest/dome-testing.png",alt:"Photograph documenting the actual forest prototype test inside the dome",caption:"Testing the interactive experience in the dome"},
          {"type":"image","src":"assets/forest/participation.png","preview":"assets/forest/participation-preview.webp","width":1672,"height":941,"alt":"A visitor scans a QR code, selects a tree on their phone and watches it grow in the dome","caption":"From tree selection to dome projection"},
          {type:"image",src:"assets/forest/unity-environment.png",alt:"Unity development screenshot showing the environment and a 3D tree",caption:"Environment development in Unity"}
        ]
      }
    }
  ]},
  {id:"digital", name:"Digital Marketing", short:"Digital Marketing", description:"Campaigns, content and digital strategy.", color:"#BFC1F6", projects:[
    {
      id:"amazon-home-trends",
      name:"Home Trends",
      discipline:"Digital Marketing",
      description:"Turning consumer trends into commercial opportunities.",
      company:"Amazon EU SARL",
      year:"2025",
      period:"January to June 2025",
      cover:"assets/amazon-home-trends/product-collages.png",
      alt:"Amazon product collages in seafoam green and butter yellow",
      cardMedia:[
        "assets/amazon-home-trends/product-collages.png",
        "assets/amazon-home-trends/tiktok-butter-yellow.png",
        "assets/amazon-home-trends/pinterest-mocha.png"
      ],
      hideOriginalImageLink:true,
      sample:false,
      layout:"bulletin",
      bulletin:{
        overview:"I originated and owned Home Trends from concept to execution, translating consumer trends and seasonal occasions into product selections and digital campaigns across five European markets.",
        contribution:[
          "Researched emerging trends and curated commercially relevant products.",
          "Developed strategic presentations for TikTok and Pinterest activations.",
          "Coordinated stakeholders and agencies to optimise campaign preparation."
        ],
        impact:[
          {value:"10,000+",label:"Sales"},
          {value:"Top 10",label:"Most accessed landing pages",detail:"Butter Yellow in June, out of thousands"},
          {value:"67%",label:"Reduction in preparation time"},
          {value:"6 → 2",unit:"weeks",label:"Paid social preparation"},
          {value:"5",label:"European markets",detail:"UK, Germany, France, Italy, Spain"}
        ],
        highlights:["Mother’s Day","Father’s Day","Easter","Back to School","Dark Academia","Leopard Print"],
        skills:["Digital marketing strategy","Trend research","Product curation","Paid social strategy","Stakeholder coordination","Process optimisation"],
        media:[
          {type:"image",src:"assets/amazon-home-trends/product-collages.png",alt:"Product collages in seafoam green and butter yellow",caption:"Product curation"},
          {type:"image",src:"assets/amazon-home-trends/tiktok-butter-yellow.png",alt:"Butter Yellow sponsored TikTok post",caption:"TikTok"},
          {type:"image",src:"assets/amazon-home-trends/pinterest-mocha.png",alt:"A Moment for Mocha sponsored Pinterest pin",caption:"Pinterest"},
          {type:"image",src:"assets/amazon-home-trends/matcha-landing-page.png",alt:"Matcha Heaven landing page on Amazon UK",caption:"Matcha Heaven"},
          {type:"image",src:"assets/amazon-home-trends/whats-trending-now.png",alt:"What’s Trending Now product selections",caption:"What’s Trending Now"}
        ]
      }
    },
    {
      id:"sjm-social-media",
      name:"Digital Content & Social Media Strategy",
      discipline:"Digital Marketing",
      company:"Moldova School of Journalism",
      cardNumber:"02",
      cover:"assets/sjm/journalism-tips.png",
      alt:"Moldova School of Journalism educational social media post",
      cardMedia:["assets/sjm/journalism-tips.png","assets/sjm/instagram-profile.png","assets/sjm/journalism-meme.png"],
      hideOriginalImageLink:true,
      sample:false,
      layout:"bulletin",
      bulletin:{
        overview:"Developed a recurring social media content strategy for the Moldova School of Journalism, combining educational content, industry news and entertainment to make journalism more accessible and engaging to digital audiences.",
        calendar:[
          {cadence:"Every Friday",title:"Friday News Bulletin",text:"International journalism news and industry developments."},
          {cadence:"Every 2 weeks",title:"Journalism Memes",text:"Relatable, industry-specific humorous content."},
          {cadence:"Weekly, alternating",title:"Facts & Quizzes",text:"Educational facts and interactive quizzes in stories."},
          {cadence:"Per event",title:"Event Campaigns",text:"Tailored communication strategies and promotional content."}
        ],
        contribution:[
          "Social media strategy and editorial planning",
          "Creative concept development and content production",
          "Event promotion and campaign strategy",
          "Sponsorship outreach and marketing budget management",
          "Collaboration with project managers"
        ],
        impact:[
          {value:"50+",label:"Content pieces produced"},
          {value:"30K+",label:"Views"},
          {value:"60K",label:"Reach"}
        ],
        skills:["Content strategy","Copywriting","Visual communication","Audience engagement","Campaign planning","Budget management"],
        languageNote:"Original campaign materials were developed in Romanian for the Moldovan audience.",
        media:[
          {type:"image",src:"assets/sjm/journalism-tips.png",alt:"Instagram post sharing three common content creation mistakes in Romanian",caption:"Educational content"},
          {type:"image",src:"assets/sjm/journalism-meme.png",alt:"Romanian journalism meme about an overdue article",caption:"Journalism memes"},
          {type:"image",src:"assets/sjm/seasonal-reel.png",alt:"School of Journalism Secret Santa Instagram reel",caption:"Seasonal & event content"},
          {type:"image",src:"assets/sjm/instagram-profile.png",alt:"Moldova School of Journalism Instagram profile and content feed",caption:"Instagram content feed"}
        ]
      }
    }
  ]},
  {id:"communications", name:"360° Marketing & Communications", short:"360° Marketing & Communications", description:"Integrated campaigns, brands and real-world activations.", color:"#E9BA9F", projects:[
    {
      id:"orchestra-brand-launch",
      name:"Brand Launch & Integrated Marketing",
      discipline:"360° Marketing & Communications",
      company:"Orchestra",
      role:"Marketing Manager",
      cardNumber:"01",
      year:"2025–2026",
      period:"2025–2026",
      cover:"assets/orchestra/influencer-box.webp",
      alt:"Orchestra influencer gift box and brand materials collage",
      cardMedia:["assets/orchestra/brand-concept.webp","assets/orchestra/gift-box-detail.webp","assets/orchestra/packaging-detail.webp"],
      hideOriginalImageLink:true,
      sample:false,
      layout:"bulletin",
      bulletin:{
        mosaic:"orchestra-mosaic",
        overview:"Led the 360° marketing campaign for Orchestra’s first store opening in Moldova, combining digital communication, influencer partnerships, offline advertising and in-store brand experiences.",
        contribution:[
          "Store launch strategy and campaign execution.",
          "Influencer marketing and collaborations.",
          "Back-to-school campaign and window merchandising.",
          "In-store visual communication, including branded mirror stickers.",
          "Creative development of printed checklists, branded stickers and promotional materials."
        ],
        impact:[
          {value:"500+",label:"Opening weekend visitors"},
          {value:"80K+",label:"Digital campaign reach"},
          {value:"20%",label:"Above projected revenue"}
        ],
        skills:["Brand launch","Integrated marketing","Influencer marketing","Visual merchandising","Creative direction","Experiential marketing"],
        media:[
          {type:"image",src:"assets/orchestra/influencer-box.webp",alt:"Orchestra influencer box creative concept and branded gift packaging",caption:"Influencer box concept"},
          {type:"image",src:"assets/orchestra/voucher.jpg",alt:"Orchestra 500 lei gift voucher beside its matching sleeve",caption:"Orchestra gift voucher"},
          {type:"image",src:"assets/orchestra/storefront.jpg",alt:"Orchestra storefront with Back to School window displays and red promotional signs",caption:"Back to School window displays"}
        ]
      }
    },
    {
      id:"mamico-marketing-strategy",
      name:"Marketing Management & Creative Strategy",
      discipline:"360° Marketing & Communications",
      company:"Mamico",
      role:"Marketing Manager",
      cardNumber:"02",
      year:"2025–2026",
      period:"2025–2026",
      cover:"assets/mamico/instagram-reels.webp",
      alt:"Mamico Instagram Reels, product promotions and campaign content",
      cardMedia:["assets/mamico/reels-card.webp","assets/mamico/influencer-product.webp","assets/mamico/creative-kit-detail.webp"],
      hideOriginalImageLink:true,
      sample:false,
      layout:"bulletin",
      bulletin:{
        mosaic:"mamico-mosaic",
        overview:"Led marketing activities for Mamico, combining commercial objectives with creative strategy, content development and audience engagement across digital channels.",
        contribution:[
          "Marketing strategy, budget planning and management.",
          "Influencer marketing and partnership coordination.",
          "Creative concepts and script development for Instagram Reels.",
          "Management of creative briefs and collaboration with video editors, copywriters and social media specialists.",
          "Seasonal campaign planning and product promotion.",
          "Market research, competitor analysis and performance monitoring."
        ],
        impact:[
          {value:"90%",label:"Of listed products sold out"},
          {value:"1+",label:"Creative brief per day",detail:"During peak campaign periods"}
        ],
        skills:["Marketing management","Budget allocation","Creative strategy","Campaign planning","Influencer marketing","Team coordination","Performance analysis"],
        media:[
          {type:"image",src:"assets/mamico/instagram-reels.webp",alt:"Mamico Instagram Reels grid with product promotions, creative concepts and view counts",caption:"Reels & product promotions"},
          {type:"image",src:"assets/mamico/influencer-content.webp",alt:"Influencer story collage of Mamico painting kits and branded gift bag",caption:"Influencer content"},
          {type:"image",src:"assets/mamico/participatory-campaign.webp",alt:"Mamico drawing campaign with participatory art wall, QR sign and paints",caption:"Campaign activation"},
          {type:"image",src:"assets/mamico/influencer-product.webp",alt:"Influencer story featuring a child with Mamico art supplies and a promotional voucher",caption:"Product seeding"},
          {type:"image",src:"assets/mamico/illustrated-tote.jpg",alt:"Mamico canvas tote with a drawing of a rainbow, two children and a bee",caption:"Illustrated Mamico tote"}
        ]
      }
    },
    {
      id:"ecover-refill-campaign",
      name:"Refill Today, Save Tomorrow",
      discipline:"360° Marketing & Communications",
      company:"Ecover",
      role:"360° Creative Campaign",
      cardNumber:"03",
      cover:"assets/ecover/billboard.png",
      alt:"Ecover outdoor advertising concept with refill bottles forming an hourglass",
      cardMedia:["assets/ecover/holiday.png","assets/ecover/hourglass.png","assets/ecover/billboard.png"],
      hideOriginalImageLink:true,
      sample:false,
      layout:"bulletin",
      bulletin:{
        mosaic:"ecover-mosaic",
        galleryTitle:"Campaign concepts",
        overview:"Led the development of an integrated marketing campaign encouraging families to adopt refill habits. Through audience research, I identified an emotional connection between sustainable consumption and parents’ desire to protect their children’s future.",
        concept:{
          tagline:"For Our Children, For Our Planet.",
          text:"Two refill bottles form an hourglass, symbolising time, environmental responsibility and the future of younger generations."
        },
        contribution:[
          "Outdoor advertising: “Refill for Their Future.”",
          "Social media content and seasonal creative concepts.",
          "Digital promotional advertising encouraging refill purchases through discounts.",
          "Integrated campaign messaging and visual identity."
        ],
        skills:["Consumer research","Creative strategy","Copywriting","Art direction","Visual storytelling","Integrated campaign planning","Sustainability marketing"],
        media:[
          {"type":"image","src":"assets/ecover/holiday.png","preview":"assets/ecover/holiday-preview.webp","width":893,"height":1761,"alt":"Ecover Instagram post with sparkling dishware arranged as a Christmas tree","caption":"Seasonal Instagram concept"},
          {"type":"image","src":"assets/ecover/hourglass.png","preview":"assets/ecover/hourglass-preview.webp","width":1374,"height":1145,"alt":"Two refill bottles form an hourglass beside an offer for a refill discount","caption":"Digital promotional concept"},
          {"type":"image","src":"assets/ecover/billboard.png","preview":"assets/ecover/billboard-preview.webp","width":1484,"height":1060,"alt":"Ecover billboard showing two refill bottles and the line “Refill for Their Future”","caption":"Outdoor advertising concept"}
        ]
      }
    },
    {
      id:"taylors-cup-of-tea",
      name:"What's Your Cup of Tea?",
      discipline:"360° Marketing & Communications",
      company:"Taylors of Harrogate",
      role:"Creative Director",
      projectType:"Integrated Marketing Campaign Concept",
      market:"Germany",
      cardNumber:"04",
      cover:"assets/taylors/activation.png",
      alt:"Concept for a giant Taylors teacup-shaped photobooth",
      cardMedia:["assets/taylors/activation.png","assets/taylors/poster-series.webp","assets/taylors/german-posters.webp"],
      hideOriginalImageLink:true,
      sample:false,
      layout:"bulletin",
      bulletin:{
        mosaic:"taylors-mosaic",
        galleryTitle:"Campaign moodboard",
        overview:"Developed a research-led campaign concept positioning Taylors of Harrogate as a lifestyle brand that celebrates individuality and the different ways people unwind, targeting German millennials.",
        insight:"Through 14 in-depth interviews, our team found that relaxation is deeply personal. Only one participant was familiar with the brand.",
        concept:{
          tagline:"Everyone has their own way to unwind. What's your cup of tea?",
          text:"Wordplay connects personal interests, individual lifestyles and different tea varieties."
        },
        phases:[
          {title:"Awareness",text:"Outdoor advertising, TV, YouTube, Meta Ads and localised German creatives."},
          {title:"Activation",text:"A giant teacup photobooth with QR codes leading to an interactive quiz that matches consumers with their ideal tea and relaxation activity."},
          {title:"Loyalty",text:"User-generated content via #MyTaylorsCupOfTea, personalised recommendations and promotional discounts."}
        ],
        planningFigures:[
          {value:"14",label:"In-depth consumer interviews"},
          {value:"3",label:"Integrated campaign phases"},
          {value:"£300,000",label:"Proposed campaign budget"}
        ],
        skills:["Creative direction","Consumer research","Art direction","Copywriting","Campaign localisation","Experiential marketing","Brand positioning","Integrated campaign strategy"],
        media:[
          {"type":"image","src":"assets/taylors/activation.png","preview":"assets/taylors/activation-preview.webp","width":1672,"height":941,"alt":"Taylors teacup, photo strip, QR quiz and tea selection buttons","caption":"Photobooth and quiz journey"},
          {type:"image",src:"assets/taylors/poster-series.webp",alt:"Eight campaign posters showing different ways people unwind paired with tea varieties",caption:"Advertising poster series"},
          {type:"image",src:"assets/taylors/german-posters.webp",alt:"Two German-language campaign posters featuring surfing and yoga",caption:"German adaptations"},
          {"type":"image","src":"assets/taylors/teacup.png","preview":"assets/taylors/teacup-preview.webp","width":1672,"height":941,"alt":"Giant navy Taylors teacup photobooth in a shopping centre with QR code signage","caption":"Experiential activation concept"}
        ]
      }
    }
  ]}
].map(c=>({...c,projects:c.projects.map((p,i)=>!Array.isArray(p)?p:({
  id:p[0],name:p[1],discipline:p[2],description:p[3],sample:true,cover:`assets/${c.id}-${i+1}.webp`,alt:`Illustrative ${p[1].toLowerCase()} sample cover`,
  modules:[
    {type:"overview",title:"Context & objectives",text:"Introduce the brief and the problem or opportunity. Explain who the project was for, what mattered to them and the objective that guided the work."},
    {type:"role",title:"My role & responsibilities",text:"Describe your own contribution, responsibilities, collaborators and the scope of your work. Add the project type, timeframe and deliverables when available."},
    {type:"approach",title:"Creative & strategic approach",text:"Explain the thinking behind the work. Share the research or insight that informed the concept, the choices you made and why those choices mattered."},
    {type:"gallery",title:"Visual moodboard",description:"Replace these illustrative visuals with real references, concept sketches, campaign assets or project photographs.",items:[
      {type:"image",src:`assets/${c.id}-${i+1}.webp`,alt:"Illustrative concept reference",caption:"Sample direction"},
      {type:"image",src:`assets/${c.id}-6.webp`,alt:"Illustrative visual reference",caption:"Sample supporting material"}
    ]},
    {type:"process",title:"Process & development",steps:[{title:"Understand",text:"Add your initial brief, research and key insights."},{title:"Develop",text:"Document concepts, experimentation and decisions."},{title:"Refine",text:"Show feedback, iteration and the final execution."}]},
    {type:"media",title:"Project in action",text:"Add a campaign video, a prototype walkthrough, an interactive demonstration or a live project link here.",items:[]},
    {type:"outcome",title:"Final outcome & impact",text:"Add the final deliverables, verified results, feedback, or lessons learned. No project outcomes or metrics are assumed in this template."},
    {type:"skills",title:"Skills & tools",items:[]}
  ]
}))}));
