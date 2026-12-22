import {useLayoutEffect, useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function useEditorialReveal() {
 const root = useRef(null);
 useLayoutEffect(() => {
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
   const context = gsap.context(() => {
    const hero = root.current.querySelector('.about-hero, .craft-hero');
    if (hero) {
     const heroText = hero.querySelectorAll('small, .about-kicker, h1, p, a');
     gsap.from(heroText, {autoAlpha: 0, y: 24, duration: .75, stagger: .14, ease: 'power2.out', clearProps: 'all'});
    }
    const elements = Array.from(root.current.querySelectorAll(
     'h2, h3, h4, p, .craft-heading > span, .about-kicker, .support-badge, .support-availability, .about-journey-grid article > span'
    )).filter(element => !hero?.contains(element) && !element.closest('.craft-closing, .closing-messages, .craft-service-rows'));
    gsap.set(elements, {autoAlpha: 0, y: 22});
    ScrollTrigger.batch(elements, {
     start: 'top 88%',
     once: true,
     onEnter: batch => gsap.to(batch, {
      autoAlpha: 1, y: 0, duration: .7, stagger: .09, ease: 'power2.out', clearProps: 'opacity,visibility,transform'
     })
    });
   }, root);
   return () => context.revert();
  });
  return () => media.revert();
 }, []);
 return root;
}
