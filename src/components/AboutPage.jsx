import React, {useState} from 'react';
import {Link} from 'react-router-dom';
import {Closing} from './CraftLanding';
import ArrowIcon from './ArrowIcon';
import useEditorialReveal from './useEditorialReveal';
import './about.css';

const services = [
 {name:'QuiviCraft', type:'Custom PC building', text:'A PC shaped around your needs, from the first conversation to the final power-on.', link:'/quivicraft', color:'#cd9558'},
 {name:'QuiviPlus', type:'Maintenance & upgrades', text:'Keep your PC running at its best with maintenance, repairs and thoughtful upgrades.', link:'/quiviplus', color:'#d9d9d9'},
 {name:'QuiviMerch', type:'Collectibles & merchandise', text:'Take a little piece of Quivitech home with accessories and collectibles for the Quivies.', link:'/quivimerch', color:'#f185af'}
];
const journey = [
 ['Listen','We start with your ideas, your priorities and the way you use your PC.'],
 ['Craft','We select, assemble and test the hardware with attention to every detail.'],
 ['Stay close','Our support and upgrade services help keep your build at its best over time.']
];

export default function AboutPage() {
 const pageRef=useEditorialReveal();
 const [active,setActive] = useState(0);
 const service=services[active];
 return <main ref={pageRef} className="about-page">
  <section className="about-hero">
   <div className="about-hero-photo" aria-hidden="true"></div>
   <div className="about-hero-copy">
    <span className="about-kicker">ABOUT QUIVITECH</span>
    <h1>Built around<br/><em>people.</em></h1>
    <p>Custom PCs, considered craftsmanship and a community that stays with you beyond the build.</p>
    <Link to="#services" className="about-hero-link text-link">Explore our ecosystem <ArrowIcon name="ArrowDown" /></Link>
   </div>
  </section>
  <section className="about-section about-intro">
   <span className="about-kicker">THE QUIVITECH WAY</span>
   <div><h2>More than a PC.<br/><em>Part of your journey.</em></h2>
   <p>Quivitech brings custom building, ongoing care and merchandise together in one ecosystem. We believe in transparent advice, careful work and being there when your needs change.</p></div>
  </section>
  <section className="about-section about-services" id="services">
   <div className="about-section-head"><span className="about-kicker">OUR ECOSYSTEM</span><h2>Find your <em>service.</em></h2><p>Explore what each part of Quivitech brings to your setup.</p></div>
   <div className="about-service-layout">
    <div className="about-service-list" aria-label="Explore services">
     {services.map((item,i)=><button key={item.name} type="button" aria-pressed={active===i} onClick={()=>setActive(i)} style={{'--service-accent':item.color}}>
      <span className="about-service-number">0{i+1}</span><span><strong>{item.name}</strong><small>{item.type}</small></span><span className="about-selection" aria-hidden="true">{active===i ? "✓" : ""}</span>
     </button>)}
    </div>
    <article className="about-service-feature" data-service={active}>
     <div className="about-feature-copy" aria-live="polite"><span className="about-kicker">{service.type}</span><h3>{service.name}</h3><p>{service.text}</p><Link className="text-link" to={service.link}>Discover {service.name} <ArrowIcon name="ArrowUpRight" /></Link></div>
    </article>
   </div>
   <nav className="about-specialties" aria-label="QuiviCraft services">
    <span>Within QuiviCraft</span>
    <Link to="/quivicraft/serve">QuiviServe · Support <ArrowIcon name="ArrowUpRight" /></Link>
    <Link to="/quivicraft/care">QuiviCare · Protection <ArrowIcon name="ArrowUpRight" /></Link>
    <Link to="/quivicraft/thread">QuiviThread · Custom cables <ArrowIcon name="ArrowUpRight" /></Link>
   </nav>
  </section>
  <section className="about-section about-journey">
   <div className="about-section-head"><span className="about-kicker">THE EXPERIENCE</span><h2>From first hello<br/><em>to long after.</em></h2></div>
   <div className="about-journey-grid">{journey.map(([title,body],i)=><article key={title}><span>0{i+1}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
  </section>
  <section className="about-section about-values">
   <div className="about-values-photo" aria-hidden="true"></div>
   <div><span className="about-kicker">OUR STANDARD</span><h2>Harga Telus.<br/><em>Kualiti Premium.</em></h2><p>Clear pricing, considered component choices and attention to the details help you make confident decisions about your build.</p><Link className="text-link" to="/quivicraft/guide/investment">Understand your investment <ArrowIcon name="ArrowUpRight" /></Link></div>
  </section>
  <Closing />
 </main>;
}
