import React, {useEffect, useRef, useState} from 'react';
import {Link, useLocation} from 'react-router-dom';
import './craft.css';
import useEditorialReveal from './useEditorialReveal';
import DeskScene from './DeskScene';
import {enquiryLink} from './enquiry';
import ArrowIcon from './ArrowIcon';

const personalities = [
 ['Gamer','Just one more game.',"Whether you're chasing frames, climbing ranks or getting lost in another world, we'll craft a PC that keeps up with every adventure.",'#b71c38',['Controller','Headset','Keyboard','Mouse']],
 ['Creator','An idea at 3 AM? Why not.',"From the first spark of inspiration to the final render, your imagination deserves a PC that never gets in the way.",'#087e73',['Camera','Sketchbook','Pencils','Memory cards']],
 ['Professional','Too many tabs. Too little time.',"Between deadlines, endless spreadsheets and ambitious projects, you deserve a PC that works as hard as you do.",'#98673e',['Tablet','Notebook','Pen','Coffee']],
 ['Enthusiast','Do I need it? Probably not.',"The latest hardware, the extra performance and the excitement of pushing boundaries. Trust us, we get it.",'#456c88',['Graphics card','Processor','RAM','Screwdriver']],
 ['Perfectionist',"It's just 0.5 mm off.","Perfectly matched colours, immaculate cables and not a single detail out of place. Because almost perfect isn't quite perfect.",'#78649a',['Keyboard','Mouse','Ruler','Microfibre cloth','Plant']]
];
const stages = [
 ['Selection','Every piece has a purpose.','Carefully selected components, brought together with your needs, preferences and vision in mind.','frostbyte-parts'],
 ['Preparation','A little check goes a long way.','From checking component compatibility to preparing the hardware, we make sure everything is ready before the craftsmanship begins.','frostbyte-motherboard'],
 ['Craftsmanship',"Good enough isn't enough.",'Every screw, every connection and every little detail receives the attention it deserves. Getting it right matters more than getting it done.','frostbyte-workbench'],
 ['Completion','And there it is. Yours.','Assembled, tested and refined. What began as a collection of components is now something uniquely yours.','frostbyte-finished-build']
];
const guides = [
 ['building-journey','Your Building Journey','From our first hello to your first power-on.','Initial consultation|Component selection and proposal|Quotation and approval|Payment and component procurement|Hardware preparation|Assembly and testing|Delivery and handover'],
 ['investment','Understanding Your Investment',"What you're paying for, and what's included.",'RM600 craftsmanship fee|Craftsmanship fee inclusions|Hardware pricing|Experience category eligibility|Complimentary merchandise contents|Additional services and optional charges'],
 ['finer-details','The Finer Details','The little things worth knowing before we begin.','Customer unboxing preferences|Optional pre-build hardware testing|Mandatory post-build performance, thermal and stability testing|Component packaging and box retention|Warranty and RMA arrangements|Delivery arrangements|Service policies'],
 ['faq','Frequently Asked Questions','A few answers to those curious thoughts.','Providing personal components|Build completion timeframe|Component selection|Being present during assembly|Delivery outside Klang Valley|After-sales assistance']
];
const messages = [
 ['Enough about us.',"Let's talk about you.","Tell us what you've been dreaming of. We'll figure out the little details together."],
 ["So, what's cooking?",'A little PC magic, perhaps?',"Got a wishlist, a wild idea or absolutely no clue where to start? We're all ears."],
 ['Every great build','begins with an idea.',"Whatever you've imagined, let's create something that's unmistakably yours."]
];
function Heading({kicker, first, second, children, level = "h2"}) {
 return <header className="craft-heading"><span>{kicker}</span>{React.createElement(level, null, <>{first}<br/><em>{second}</em></>)}{children && <p>{children}</p>}</header>;
}
function Personality() {
 const [selected,setSelected] = useState(0);
 const p = personalities[selected];
 return <section id="personalities" className="craft-section" style={{'--personality':p[3]}}>
  <header className="craft-heading"><h2>What kind of <em>Quivie</em> are you?</h2><p>Everyone's a little different. Your PC should be too.</p></header>
  <div className="personality-layout">
   <div className="personality-controls">
    <div className="craft-tabs" role="group" aria-label="Choose personality">{personalities.map((item,i)=><button key={item[0]} aria-pressed={i===selected} onClick={()=>setSelected(i)}>The {item[0]}</button>)}</div>
    <div className="personality-copy" aria-live="polite" key={p[0]}><h3>{p[1]}</h3><p>{p[2]}</p></div>
   </div>
   <DeskScene key={p[0]} personality={p[0]}/>
  </div> </section>;
}
function Craftsmanship() {
 const ref=useRef(null);
 const [stage,setStage]=useState(0);
 useEffect(()=>{
  const update=()=>{
   const el=ref.current;
   if(!el)return;
   const rect=el.getBoundingClientRect();
   const progress=Math.max(0,Math.min(.999,(window.innerHeight*.65-rect.top)/rect.height));
   setStage(Math.floor(progress*stages.length));
  };
  update(); window.addEventListener('scroll',update,{passive:true}); window.addEventListener('resize',update);
  return ()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update);};
 },[]);
 return <section id="craftsmanship" className="craft-section craftsmanship">
  <Heading kicker="THE ART OF CRAFTSMANSHIP" first="It's the little things." second="And the big things, too.">From the very first component to the final power-on, there's a little bit of us in every build.</Heading>
  <div className="stage-scroll" ref={ref}>
   <div className="stage-media">{stages.map((s,i)=><video key={s[0]} className={stage===i?'visible':''} src={'./'+s[3]+'.mp4'} poster={'./'+s[3]+'.jpg'} muted loop playsInline preload="none" ref={video=>{if(video){if(stage===i&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)video.play().catch(()=>{});else video.pause();}}}/>)}
   <div className="stage-caption" aria-live="polite"><small>{String(stage+1).padStart(2,'0')} / 04 · {stages[stage][0]}</small><h3>{stages[stage][1]}</h3><p>{stages[stage][2]}</p></div></div>
   <div className="stage-markers">{stages.map(s=><div key={s[0]}>{s[0]}</div>)}</div>
  </div>
 </section>;
}
const tiers=[
 ['Beyond Kiwi','Below RM7,000','Essential Kit','1 year','serve-essential-kit.svg','experience-box-beyond.svg'],
 ['Limitless Kiwi','RM7,000 to below RM10,000','Prime Series','2 years','serve-prime-series.svg','experience-box-limitless.svg'],
 ['Transcendent Kiwi','RM10,000 and above',"Collector’s Edition",'5 years','serve-collectors-edition.svg','experience-box-transcendent.svg']
];
function Extras() {
 const [open,setOpen]=useState(null);
 return <section id="extras" className="craft-section"><Heading kicker="THE QUIVICRAFT EXPERIENCE" first="More than just a PC." second="It's the little extras.">Because what comes with your dream PC should be just as thoughtfully considered as the PC itself.</Heading>
 <div className="craft-grid three">{tiers.map((t,i)=><article className={'tier-card '+(open===i?'open':'')} key={t[0]} onPointerEnter={e=>{if(e.pointerType==='mouse')setOpen(i);}} onPointerLeave={()=>setOpen(null)} tabIndex={0} onFocus={()=>setOpen(i)} onBlur={()=>setOpen(null)}>
  <div className="tier-art"><img className="tier-cover" src={'./'+t[5]} alt=""/><img className="tier-contents" src={'./'+t[4]} alt=""/></div><h3>{t[0]}</h3><p>{t[1]}</p><ul><li>Personalised craftsmanship</li><li>{t[2]} · Complimentary</li><li>QuiviServe · {t[3]} included</li><li>QuiviCare · Available separately</li></ul>
 </article>)}</div><div className="craft-endnote"><h3>Different ambitions. The same dedication.</h3><p>Every QuiviCraft creation is individually designed and quoted.</p><p>Experience category follows final build cost. QuiviCare eligibility is based on the combined cost of eligible components.</p></div></section>;
}
const services=[
 ['QuiviServe','After-sales support','Here for the long run.','Dedicated support to keep your PC at its best.',"From everyday questions to unexpected hiccups, we're here to help you and your PC throughout your journey.",'Included with every QuiviCraft build.','/quivicraft/serve','quivi-serve.svg','#a7d7ff'],
 ['QuiviThread','Custom cables','Every connection, considered.','Personalised cable finishes for your build.','Match your cable colours and finishes to the look of your PC.','Custom cable options.','/quivicraft/thread','quivi-thread.svg','#cfa7ff'],
 ['QuiviCare','Additional protection','A little extra peace of mind.',"Extra protection for life's unexpected hiccups.","Life happens. With additional protection and substitute component support, we'll help you get back to doing what you love.",'Available separately.','/quivicraft/care','quivi-care.svg','#5ac7b7']
];
const servicePhotos = {QuiviServe: 'frostbyte-workbench.jpg', QuiviCare: 'frostbyte-finished-build.jpg', QuiviThread: 'custom-cable-build.jpg'};
function Support() {
 const [active,setActive]=useState(0);
 return <section id="support" className="craft-section"><Heading kicker="BEYOND THE BUILD" first="Built for you." second="Here for you.">Building your dream PC is only the beginning. We're here to keep it at its best, long after the first power-on.</Heading>
 <div className="craft-service-rows">{services.map((s,i)=>
  <article className={'craft-service-row '+(active===i?'is-active':'')} key={s[0]}
   style={{'--service-color':s[8], '--support-photo':'url("./'+servicePhotos[s[0]]+'")'}}
   onPointerEnter={event=>{if(event.pointerType==='mouse')setActive(i);}}>
   <h3><button type="button" aria-expanded={active===i} aria-controls={'craft-service-'+i}
    onFocus={()=>setActive(i)} onClick={()=>setActive(i)}>
    <span>Quivi<strong>{s[0].slice(5)}</strong></span><small>{s[1]}</small><ArrowIcon name="NavArrowDown" className="craft-service-chevron" />
   </button></h3>
   <div className="craft-service-details" id={'craft-service-'+i} hidden={active!==i}>
    <div className="craft-service-mascot" aria-hidden="true"><img src={'./'+s[7]} alt=""/></div>
    <div className="craft-service-copy">
     <h4>{s[2]}</h4><div className="craft-service-descriptions"><p>{s[3]}</p><p>{s[4]}</p></div>
     <div className="craft-service-meta"><span className="craft-service-availability">{s[5]}</span>
     <Link to={s[6]}>Discover {s[0]} <ArrowIcon name="ArrowUpRight" /></Link></div>
    </div>
   </div>
  </article>
 )}</div></section>;
}
function GuideCards() {
 return <section id="guide" className="craft-section"><Heading kicker="THE QUIVIE'S GUIDE" first="A little curious?" second="That's a good thing.">From planning your first build to understanding the finer details, here's everything you need to know before we begin.</Heading>
 <div className="craft-grid two">{guides.map((g,i)=><Link className="guide-card" key={g[0]} to={'/quivicraft/guide/'+g[0]}><img src="./journey-first.svg" alt=""/><div><h3>{g[1]}</h3><p>{g[2]}</p><strong>Explore <ArrowIcon name="ArrowUpRight" /></strong></div></Link>)}</div>
 <Link className="pedia-banner" to="/quiviepedia/pc-sizes"><small>FROM THE QUIVIEPEDIA</small><h3>Not sure if you have room for a PC?<br/><em>Let's measure up.</em></h3><p>Big or small, there's a PC for almost every space.</p><strong>Explore PC sizes <ArrowIcon name="ArrowUpRight" /></strong></Link></section>;
}
const closingPhotoCount = 5;
function differentIndex(current, count) { return (current + 1 + Math.floor(Math.random() * (count - 1))) % count; }
const closingActions = {
 '/quivicraft/details': ['Plan a build like this', 'custom-pc'],
 '/quivicraft/serve': ['Ask about membership', 'maintenance-membership'],
 '/quivicraft/care': ['Ask about warranty', 'component-warranty'],
 '/quivicraft/thread': ['Ask about custom cables', 'custom-cables'],
 '/quiviplus': ['Request a service quote', 'pc-service'],
 '/quivimerch': ['Enquire about merch', 'merch'],
};

export function Closing() {
 const {pathname} = useLocation();
 const [label, service] = closingActions[pathname] || ['Plan my build', 'custom-pc'];
 const isBuild = service === 'custom-pc';
 const ref=useRef(null);
 const [photo,setPhoto]=useState(0);
 const [index,setIndex]=useState(0),[hover,setHover]=useState(false),[visible,setVisible]=useState(false);
 useEffect(()=>{const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting));observer.observe(ref.current);return ()=>observer.disconnect();},[]);
 useEffect(()=>{if(!visible||hover||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const timer=setInterval(()=>setIndex(i=>differentIndex(i,messages.length)),8000);return ()=>clearInterval(timer);},[visible,hover]);
 return <section className="craft-closing" ref={ref} data-photo={photo} onPointerEnter={event=>{if(event.pointerType==='mouse')setPhoto(i=>differentIndex(i,closingPhotoCount));}} onPointerMove={event=>{if(event.pointerType!=='mouse')return; const box=event.currentTarget.getBoundingClientRect(); event.currentTarget.style.setProperty('--reveal-x',(event.clientX-box.left)+'px'); event.currentTarget.style.setProperty('--reveal-y',(event.clientY-box.top)+'px');}}><div className="closing-messages">{messages.map((m,i)=><div key={m[0]} className={index===i?'shown':''} aria-hidden={index!==i}><h2>{m[0]}<br/><em>{m[1]}</em></h2><p>{m[2]}</p></div>)}</div>
 <Link className="round-btn craft-contact" onPointerEnter={()=>setHover(true)} onPointerLeave={()=>setHover(false)} onFocus={()=>setHover(true)} onBlur={()=>setHover(false)} to={enquiryLink(service)}>{isBuild && <span className="craft-wave" aria-hidden="true" />}<span>{label}</span><ArrowIcon name="ArrowUpRight" /></Link>
 </section>;
}
export default function CraftLanding() {
 const pageRef=useEditorialReveal();
 return <main ref={pageRef} className="craft-landing"><section className="craft-hero"><video autoPlay muted loop playsInline preload="metadata" poster="./frostbyte-home-banner.jpg" src="./frostbyte-hero-crop.mp4" aria-hidden="true"/><div><small>QUIVICRAFT</small><h1>Your Vision.<br/><em>Our Craft.</em></h1><p>Every detail, every component, every little touch. Crafted around you.</p></div></section>
 <nav className="craft-jump-nav" aria-label="On this page"><Link to="#personalities">Your style</Link><Link to="#craftsmanship">Craftsmanship</Link><Link to="#extras">Experience</Link><Link to="#support">Support</Link><Link to="#guide">Guide</Link></nav><Personality/><Craftsmanship/><Extras/><Support/><GuideCards/><Closing/></main>;
}
export function GuidePage() {
 const {pathname}=useLocation();
 const slug=pathname.split('/').filter(Boolean).at(-1);
 const selected=guides.find(g=>g[0]===slug)||guides[0];
 return <main className="craft-section guide-page"><Heading level="h1" kicker="THE QUIVIE'S GUIDE" first="A little curious?" second="That's a good thing."/>
 <nav className="craft-tabs">{guides.map(g=><Link key={g[0]} aria-current={g===selected?'page':undefined} to={'/quivicraft/guide/'+g[0]}>{g[1]}</Link>)}</nav>
 <article><h3>{selected[1]}</h3><p>{selected[2]}</p><ul>{selected[3].split('|').map(s=><li key={s}>{s}</li>)}</ul></article><Link to="/quiviepedia/pc-sizes">Quiviepedia · How big is a PC? <ArrowIcon name="ArrowUpRight" /></Link></main>;
}
export function WikiPage() {
 return <main className="craft-section guide-page"><Heading level="h1" kicker="THE QUIVIEPEDIA" first="How big is" second="a PC?"/><p>PC size depends on the chassis and motherboard form factor. Mini ITX systems save desk space, while larger ATX cases offer more room for cooling and upgrades.</p><h3>Measure before you build</h3><p>Check the case dimensions, GPU clearance, cooler height and power supply support. Leave space around vents for airflow and consider future upgrades.</p><Link to="/quivicraft/guide/building-journey">Visit The Quivie's Guide <ArrowIcon name="ArrowUpRight" /></Link></main>;
}
