import React, {useLayoutEffect, useRef, useState} from 'react';
import './experience-storyboard.css';

const acts = [
 {label:'Act I', title:'The Dream', copy:"Everyone has a dream. If yours happens to be a custom PC, you've come to the right place. Tell us what you have in mind, and let's make it yours."},
 {label:'Act II', title:'The Set-up', copy:"Excited already? So are we. A little prep, a little testing, a little happy dance \u2014 and we're ready for the big day."},
 {label:'Act III', title:'The Moment', copy:"Lights, camera, screwdriver! It's time to bring your dream PC to life."},
 {label:'Encore', title:'Beyond the Build', copy:"Cue the credits? Not quite. We're sticking around to keep your PC happy, healthy and running at its best."}
];
const num=i=>String(i+1).padStart(2,'0');

export default function ExperienceJourney(){
 const board=useRef(null), pins=useRef([]), [route,setRoute]=useState(null), [open,setOpen]=useState(null);
 useLayoutEffect(()=>{
  const measure=()=>{
   const el=board.current;if(!el||window.innerWidth<=700)return;
   const bounds=el.getBoundingClientRect();
   const points=pins.current.map(pin=>{const r=pin.getBoundingClientRect();return [r.left+r.width/2-bounds.left,r.top+r.height/2-bounds.top]});
   if(points.length!==4)return;
   let d='M 0 '+points[0][1]+' L '+points[0].join(' ');
   for(let i=1;i<points.length;i++){
    const [x0,y0]=points[i-1],[x1,y1]=points[i],mid=(x0+x1)/2;
    d+=' C '+(x0+(x1-x0)*0.35)+' '+(y0+(i%2===1?24:-24))+' '+(x0+(x1-x0)*0.65)+' '+(y1+(i%2===1?-24:24))+' '+x1+' '+y1;
   }
   d+=' L '+bounds.width+' '+points[3][1];
   setRoute({d,width:bounds.width,height:Math.max(...points.map(p=>p[1]))+28});
  };
  measure();const observer=new ResizeObserver(measure);observer.observe(board.current);
  window.addEventListener('resize',measure);
  return ()=>{observer.disconnect();window.removeEventListener('resize',measure)};
 },[]);
 useLayoutEffect(()=>{
  const el=board.current;
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(!el||!('IntersectionObserver' in window)||media.matches)return;
  const stops=Array.from(el.querySelectorAll('.map-stop'));
  el.classList.add('journey-armed');
  const cardsObserver=new IntersectionObserver(entries=>{
   entries.forEach(entry=>entry.target.classList.toggle('stop-visible',entry.isIntersecting));
  },{threshold:0.15,rootMargin:'0px 0px -8% 0px'});
  const routeObserver=new IntersectionObserver(entries=>{
   entries.forEach(entry=>el.classList.toggle('journey-entered',entry.isIntersecting));
  },{threshold:0.08,rootMargin:'0px 0px -8% 0px'});
  stops.forEach(stop=>cardsObserver.observe(stop));
  routeObserver.observe(el);
  return ()=>{
   cardsObserver.disconnect();routeObserver.disconnect();
   el.classList.remove('journey-armed','journey-entered');
   stops.forEach(stop=>stop.classList.remove('stop-visible'));
  };
 },[]);
 return <section id="experience" className="journey-map-section" aria-labelledby="journey-map-title">
  <div className="container map-intro"><header className="map-heading">
   <div><span className="kicker">THE QUIVICRAFT EXPERIENCE</span><h2 id="journey-map-title" className="headline h2">The experience<span className="dot-accent">.</span></h2></div>
   <p>From your first idea to support after handover. Follow the journey in four acts.</p>
  </header></div>
  <div className="map-board" ref={board}>
   {route&&<svg className="full-route" viewBox={'0 0 '+route.width+' '+route.height} preserveAspectRatio="none" aria-hidden="true">
    <path className="route-edge" d={route.d}/><path className="route-fill" d={route.d}/><path className="route-dashes" d={route.d}/>
   </svg>}
   <ol className="map-stops" aria-label="The four stages of the experience">
    {acts.map((act,i)=><li className="map-stop" key={act.title} style={{'--stop-index':i}}>
     <span className="map-pin" ref={el=>pins.current[i]=el} aria-hidden="true">{num(i)}</span>
     <button type="button" className={'map-stop-body photo-card'+(open===i?' is-open':'')} aria-expanded={open===i} aria-controls={'scene-description-'+i} onClick={()=>setOpen(open===i?null:i)} onKeyDown={e=>{if(e.key==='Escape')setOpen(null)}}>
      <img src={'./experience-act-'+(i+1)+'-photo.png'} alt="" loading={i===0?'eager':'lazy'} decoding="async"/>
      <span className="photo-card-shade" aria-hidden="true"></span>
      <span className="photo-card-copy"><strong>{act.title}</strong><span className="photo-card-description" id={'scene-description-'+i}>{act.copy}</span></span>
     </button>
    </li>)}
   </ol>
  </div>
 </section>;
}
