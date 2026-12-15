import { SplitText } from 'gsap/SplitText';
import Swiper from 'swiper';
import { Navigation, Pagination, A11y } from 'swiper/modules';
import 'swiper/css';
import { Phone, Mail, Facebook, Instagram, Linkedin, Youtube, Cpu, Expand, Wind, ArrowUpRight, ArrowDownRight, ArrowDown, ArrowLeft, ArrowRight, Play, Pause, Sparks, Star, Heart, Flash, ArrowSeparate } from 'iconoir-react';
import React,{useEffect,useRef} from 'react';
import parse from 'html-react-parser';
import {useLocation} from 'react-router-dom';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import pages from '../pages/content.json';
import CustomerReviewRibbon from './CustomerReviewRibbon';
gsap.registerPlugin(ScrollTrigger, SplitText);
const contentIcons = {Phone, Mail, Facebook, Instagram, Linkedin, Youtube, Cpu, Expand, Wind, ArrowUpRight, ArrowDownRight, ArrowDown, ArrowLeft, ArrowRight, Play, Pause, Sparks, Star, Heart, Flash, ArrowSeparate};

const contentOptions = {
 replace: ({attribs}) => {
  if (attribs && Object.hasOwn(attribs, 'data-customer-review-ribbon')) return <CustomerReviewRibbon />;
  const name = attribs?.['data-icon'];
  if (!name || !Object.hasOwn(contentIcons, name)) return;
  const Icon = contentIcons[name];
  return <Icon className="content-icon" aria-hidden="true" focusable="false" />;
 },
};
export default function ContentPage(){
 const {pathname, search}=useLocation();
 const root=useRef(null);
 const page=pages[pathname]||pages['/'];
 useEffect(()=>{
  document.title=page.title;
  let meta=document.querySelector('meta[name="description"]');
  if(!meta){meta=document.createElement('meta');meta.name='description';document.head.appendChild(meta)}
  meta.content=page.description;
  const node=root.current;
  const controller=new AbortController(),signal=controller.signal;
  node.querySelectorAll('.faq-trigger').forEach(btn=>btn.addEventListener('click',()=>btn.setAttribute('aria-expanded',String(btn.getAttribute('aria-expanded')!=='true')),{signal}));
  node.querySelectorAll('.slider input').forEach(input=>input.addEventListener('input',e=>e.target.closest('.slider').style.setProperty('--split',e.target.value+'%'),{signal}));
  node.querySelectorAll('[data-demo-form]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const status=form.querySelector('.form-error');if(status)status.textContent='Your enquiry could not be sent. Please try again later.'},{signal}));
  const enquiryService = node.querySelector('#quote-request select[name="service"]');
  if (enquiryService) {
   const budget = node.querySelector('.contact-budget');
   const syncBudget = () => {
    const isBuild = enquiryService.value === 'custom-pc';
    budget.hidden = !isBuild;
    budget.querySelector('input').disabled = !isBuild;
   };
   if (new URLSearchParams(search).get('service') === 'custom-pc') enquiryService.value = 'custom-pc';
   syncBudget();
   enquiryService.addEventListener('change', syncBudget, {signal});
  }

  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reviewTrack = node.querySelector('.review-slider .review-grid');
  if (reviewTrack) {
   const reviews = Array.from(reviewTrack.children);
   const previous = node.querySelector('.reviews-prev');
   const next = node.querySelector('.reviews-next');
   const status = node.querySelector('.review-position');
   const currentReview = () => Math.round(reviewTrack.scrollLeft / (reviewTrack.clientWidth || 1));
   const updateControls = () => {
    const index = currentReview();
    status.textContent = `${index + 1} / ${reviews.length}`;
    previous.disabled = index === 0;
    next.disabled = index === reviews.length - 1;
   };
   const moveReview = (direction) => {
    const index = Math.max(0, Math.min(reviews.length - 1, currentReview() + direction));
    reviewTrack.scrollTo({left: index * reviewTrack.clientWidth, behavior: reduced ? 'instant' : 'smooth'});
   };
   previous.addEventListener('click', () => moveReview(-1), {signal});
   next.addEventListener('click', () => moveReview(1), {signal});
   reviewTrack.addEventListener('scroll', updateControls, {passive: true, signal});
   updateControls();
  }

  const video = node.querySelector('.hero-video, .merch-hero-video');
  if (video && !reduced) {
   video.muted = true;
   video.play().catch(() => {});
  }
  const heroGallery = node.querySelector('.frostbyte-hero-gallery');
  const heroGallerySwiper = heroGallery ? new Swiper(heroGallery.querySelector('.swiper'), {
   modules: [Navigation, Pagination, A11y],
   speed: reduced ? 0 : 350,
   rewind: true,
   navigation: {
    prevEl: heroGallery.querySelector('.frostbyte-photo-prev'),
    nextEl: heroGallery.querySelector('.frostbyte-photo-next'),
   },
   pagination: {el: heroGallery.querySelector('.frostbyte-photo-count'), type: 'fraction'},
   a11y: {prevSlideMessage: 'Previous photo', nextSlideMessage: 'Next photo'},
  }) : undefined;

  const showcase = node.querySelector('.frostbyte-showcase');
  let showcaseSwiper;
  let stopShowcase;
  if (showcase) {
   const videos = Array.from(showcase.querySelectorAll('video'));
   const playback = showcase.querySelector('.frostbyte-playback');
   let playing = !reduced;
   let inView = false;

   const syncVideos = () => {
    const activeIndex = showcaseSwiper.activeIndex;
    videos.forEach((clip, index) => {
     if (index === activeIndex && playing && inView && !document.hidden) {
      clip.play().catch(() => {});
     } else {
      clip.pause();
     }
    });
   };

   const syncPlaybackControl = () => {
    playback.setAttribute('aria-label', playing ? 'Pause clips' : 'Play clips');
    playback.classList.toggle('is-paused', !playing);
   };

   showcaseSwiper = new Swiper(showcase.querySelector('.swiper'), {
    modules: [Navigation, Pagination, A11y],
    speed: reduced ? 0 : 450,
    rewind: true,
    navigation: {
     prevEl: showcase.querySelector('.frostbyte-prev'),
     nextEl: showcase.querySelector('.frostbyte-next'),
    },
    pagination: {el: showcase.querySelector('.frostbyte-progress'), type: 'fraction'},
    a11y: {prevSlideMessage: 'Previous clip', nextSlideMessage: 'Next clip'},
   });
   showcaseSwiper.on('slideChange', () => {
    const previous = videos[showcaseSwiper.previousIndex];
    if (previous?.currentTime) previous.currentTime = 0;
    syncVideos();
   });
   videos.forEach((clip, index) => {
    clip.addEventListener('ended', () => {
     if (playing && inView && showcaseSwiper.activeIndex === index) showcaseSwiper.slideNext();
    }, {signal});
    clip.addEventListener('error', () => {
     if (showcaseSwiper.activeIndex === index) {
      playing = false;
      syncPlaybackControl();
     }
    }, {signal});
   });
   playback.addEventListener('click', () => {
    playing = !playing;
    syncPlaybackControl();
    syncVideos();
   }, {signal});
   document.addEventListener('visibilitychange', syncVideos, {signal});
   const observer = new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= 0.25;
    syncVideos();
   }, {threshold: 0.25});
   observer.observe(showcase);
   syncPlaybackControl();
   stopShowcase = () => {
    observer.disconnect();
    videos.forEach(clip => clip.pause());
   };
  }

  const merchFilters = Array.from(node.querySelectorAll('[data-merch-filter]'));
  const merchItems = Array.from(node.querySelectorAll('[data-merch-category]'));
  merchFilters.forEach(filter => {
   filter.addEventListener('click', () => {
    const category = filter.dataset.merchFilter;
    merchFilters.forEach(button => button.setAttribute('aria-pressed', String(button === filter)));
    merchItems.forEach(item => { item.hidden = category !== 'all' && item.dataset.merchCategory !== category; });
   }, {signal});
  });

  const guide = node.querySelector('.craft-guide');
  if (guide) {
   const tabs = Array.from(guide.querySelectorAll('[role="tab"]'));
   const panels = tabs.map(tab => guide.querySelector('#' + tab.getAttribute('aria-controls')));
   const select = (index, focus = false) => {
    tabs.forEach((tab, position) => {
     const active = position === index;
     tab.setAttribute('aria-selected', String(active));
     tab.tabIndex = active ? 0 : -1;
     panels[position].hidden = !active;
    });
    if (focus) tabs[index].focus();
   };
   tabs.forEach((tab, index) => {
    tab.addEventListener('pointerenter', event => {
     if (event.pointerType === 'mouse' && window.matchMedia('(any-hover: hover)').matches) select(index);
    }, {signal});
    tab.addEventListener('click', () => select(index), {signal});
    tab.addEventListener('keydown', event => {
     const target = {
      ArrowUp: (index + tabs.length - 1) % tabs.length,
      ArrowDown: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
     }[event.key];
     if (target === undefined) return;
     event.preventDefault();
     select(target, true);
    }, {signal});
   });
  }

  node.querySelectorAll('.craft-flip').forEach(card => {
   const front = card.querySelector('.craft-flip-front');
   const back = card.querySelector('.craft-flip-back');
   const open = front.querySelector('button');
   const close = back.querySelector('button');
   const hover = window.matchMedia('(hover: hover) and (pointer: fine)');
   const flip = (show, focusTarget) => {
    card.classList.toggle('is-flipped', show);
    open.setAttribute('aria-expanded', String(show));
    front.inert = show;
    back.inert = !show;
    focusTarget?.focus({preventScroll: true});
   };
   open.addEventListener('click', () => flip(true, close), {signal});
   close.addEventListener('click', () => flip(false, open), {signal});
   card.addEventListener('pointerenter', event => {
    if (hover.matches && event.pointerType === 'mouse' && !front.contains(document.activeElement)) flip(true);
   }, {signal});
   card.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse' && !back.contains(document.activeElement)) flip(false);
   }, {signal});
   card.addEventListener('keydown', event => {
    if (event.key === 'Escape' && card.classList.contains('is-flipped')) flip(false, open);
   }, {signal});
  });

  const journeyWord = node.querySelector('.journey-word');
  let journeyTimer;
  if (journeyWord && !reduced) {
   const words = ['Build.', 'Journey.', 'Ecosystem.'];
   let wordIndex = 0;
   let length = words[0].length;
   let deleting = true;

   const typeNext = () => {
    length += deleting ? -1 : 1;
    journeyWord.textContent = words[wordIndex].slice(0, length);
    if (length === 0) {
     wordIndex = (wordIndex + 1) % words.length;
     deleting = false;
     journeyTimer = window.setTimeout(typeNext, 250);
    } else if (length === words[wordIndex].length) {
     deleting = true;
     journeyTimer = window.setTimeout(typeNext, 1300);
    } else {
     journeyTimer = window.setTimeout(typeNext, deleting ? 65 : 110);
    }
   };

   journeyTimer = window.setTimeout(typeNext, 1300);
  }

  let ctx, motion, heroSplit;
  let firstJourneySplit, secondJourneySplit;
  if(!reduced){
   const experience = node.querySelector('.experience-stage');
   if (experience) {
    motion = gsap.matchMedia();
    motion.add('(min-width: 901px) and (min-height: 640px), (min-height: 800px)', () => {
     const track = experience.querySelector('.experience-stack');
     const cards = Array.from(track.children);
     const header = document.querySelector('.header');
     experience.classList.add('experience-stage--pinned');
     const heading = experience.querySelector('.editorial-heading');
     const title = heading.querySelector('h2');
     const details = heading.querySelectorAll('.kicker, p');
     const entranceDuration = 0.9;

     const timeline = gsap.timeline({
      scrollTrigger: {
       trigger: experience,
       start: () => {
         const available = window.innerHeight - header.offsetHeight;
         const inset = Math.max(12, (available - experience.offsetHeight) / 2);
         return `top ${header.offsetHeight + inset}px`;
        },
       end: () => `+=${window.innerHeight * (cards.length - 1 + entranceDuration)}`,
       pin: true,
       scrub: true,
       invalidateOnRefresh: true,
       refreshPriority: 1,
      },
     });

     timeline.from(title, {
      y: () => {
       const stage = experience.getBoundingClientRect();
       const bounds = title.getBoundingClientRect();
       return stage.top + (stage.height - bounds.height) / 2 - bounds.top + gsap.getProperty(title, 'y');
      },
      duration: 0.45,
      ease: 'power2.inOut',
     }, 0);
     timeline.from(details, {autoAlpha: 0, y: 12, duration: 0.2}, 0.45);
     timeline.from(cards[0], {autoAlpha: 0, duration: 0.37}, 0.53);

     cards.forEach((card, index) => {
      timeline.addLabel(`card-${index}`, index + entranceDuration);
      if (index === 0) return;
      gsap.set(card, {yPercent: 105, y: index * 10, opacity: 0, pointerEvents: 'none'});
      const entrance = entranceDuration + index - 0.8;
      timeline.set(card, {pointerEvents: 'auto'}, entrance);
      timeline.to(card, {opacity: 1, duration: 0.12, ease: 'none'}, entrance);
      timeline.to(card, {
       yPercent: 0,
       duration: 0.65,
       ease: 'power1.inOut',
      }, entrance);
     });
     timeline.to({}, {duration: 0.2}, cards.length - 1 + entranceDuration);

     return () => {
      experience.classList.remove('experience-stage--pinned');
     };
    });
   }

   const ecosystem = node.querySelector('.home-ecosystem');
   if (ecosystem) {
    motion ??= gsap.matchMedia();
    motion.add('(min-width: 801px) and (min-height: 560px)', () => {
     const viewport = ecosystem.querySelector('.eco-viewport');
     const track = viewport.querySelector('.eco-grid');
     const header = document.querySelector('.header');
     ecosystem.classList.add('ecosystem-pinned');
     const cards = Array.from(track.querySelectorAll('.eco-card'));
     const lastCard = cards.at(-1);
     const heading = ecosystem.querySelector('.editorial-heading');
     const title = heading.querySelector('h2');
     const headingDetails = heading.querySelectorAll('.kicker, p');
     const travel = () => {
      const cardEnd = lastCard.getBoundingClientRect().right - track.getBoundingClientRect().left;
      const gutter = parseFloat(getComputedStyle(track).paddingInlineEnd);
      return Math.max(0, cardEnd + gutter - viewport.clientWidth);
     };
     const entranceDuration = 0.38;
     const animation = gsap.timeline({
      scrollTrigger: {
       trigger: ecosystem,
       start: () => `top ${header.offsetHeight}px`,
       end: () => `+=${Math.max(travel(), window.innerHeight) * (1 + entranceDuration)}`,
       pin: true,
       scrub: true,
       invalidateOnRefresh: true,
       refreshPriority: 1.5,
      },
     });
     animation.from(title, {
      x: () => {
       const bounds = title.getBoundingClientRect();
       const section = ecosystem.getBoundingClientRect();
       return section.left + (section.width - title.offsetWidth) / 2 - (bounds.left - gsap.getProperty(title, 'x'));
      },
      y: () => {
       const bounds = title.getBoundingClientRect();
       const section = ecosystem.getBoundingClientRect();
       return section.top + (section.height - title.offsetHeight) / 2 - (bounds.top - gsap.getProperty(title, 'y'));
      },
      duration: 0.22,
      ease: 'power2.inOut',
     }, 0);
     animation.from(headingDetails, {opacity: 0, y: 12, duration: 0.1}, 0.22);
     animation.from(viewport, {opacity: 0, duration: 0.14}, 0.24);
     animation.to(track, {x: () => -travel(), duration: 1, ease: 'none'}, entranceDuration);

     const showFocusedCard = ({target}) => {
      const card = target.closest('.eco-card');
      if (!card) return;
      const bounds = card.getBoundingClientRect();
      const frame = viewport.getBoundingClientRect();
      if (animation.time() >= entranceDuration && bounds.left >= frame.left - 1 && bounds.right <= frame.right + 1) return;
      const trigger = animation.scrollTrigger;
      const offset = bounds.left - track.getBoundingClientRect().left;
      const progress = gsap.utils.clamp(0, 1, offset / (travel() || 1));
      trigger.scroll(trigger.start + ((entranceDuration + progress) / (1 + entranceDuration)) * (trigger.end - trigger.start));
     };
     let lastTravel = travel();
     let refreshFrame;
     const layoutObserver = new ResizeObserver(() => {
      const nextTravel = travel();
      if (nextTravel === lastTravel) return;
      lastTravel = nextTravel;
      cancelAnimationFrame(refreshFrame);
      refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
     });
     layoutObserver.observe(viewport);
     cards.forEach(card => layoutObserver.observe(card));
     track.addEventListener('focusin', showFocusedCard);
     return () => {
      layoutObserver.disconnect();
      cancelAnimationFrame(refreshFrame);
      track.removeEventListener('focusin', showFocusedCard);
      ecosystem.classList.remove('ecosystem-pinned');
     };
    });
   }

   ctx=gsap.context(()=>{
    const experienceSection = node.querySelector('.editorial-home .experience.section');
    if (experienceSection) {
     gsap.fromTo(experienceSection, {'--experience-dissolve': 1}, {
      '--experience-dissolve': 0,
      ease: 'none',
      scrollTrigger: {
       trigger: experienceSection,
       start: 'top bottom',
       end: 'top 30%',
       scrub: true,
      },
     });
    }
    const heroTitle = node.querySelector('.home-hero .hero-center h1');
    if (heroTitle) {
     heroSplit = SplitText.create(heroTitle, {type: 'words', mask: 'words'});
     gsap.from(heroSplit.words, {
      yPercent: 110,
      delay: 0.55,
      duration: 0.78,
      stagger: 0.12,
      ease: 'power3.out',
      onComplete: () => heroSplit.revert(),
     });
    }
    const statement = node.querySelector('.journey-statement');
    if (statement) {
     const header = document.querySelector('.header');
     const section = statement.closest('.one-journey');
     const [first, second] = statement.querySelectorAll('p');
     firstJourneySplit = SplitText.create(first, {type: 'words,chars'});
     secondJourneySplit = SplitText.create(second, {type: 'words,chars'});
     const firstChars = firstJourneySplit.chars;
     const secondChars = secondJourneySplit.chars;
     gsap.set(statement, {display: 'grid'});
     gsap.set([first, second], {gridArea: '1 / 1', marginTop: 0});
     gsap.set([...firstChars, ...secondChars], {opacity: 0});
     const reveal = gsap.timeline({
      scrollTrigger: {
       trigger: section,
       start: () => `top ${header.offsetHeight}px`,
       end: () => `+=${Math.round(window.innerHeight * 2.4)}`,
       pin: true,
       scrub: true,
       refreshPriority: 2,
      },
     });
     reveal.to(firstChars, {opacity: 1, duration: 0.01, stagger: {amount: 1.2}, ease: 'none'}, 0);
     reveal.to(first, {opacity: 0, duration: 0.35, ease: 'sine.inOut'}, 2.25);
     reveal.to(section.querySelector('.journey-image-first'), {opacity: 0, duration: 0.35}, 2.25);
     reveal.to(section.querySelector('.journey-image-second'), {opacity: 1, duration: 0.35}, 2.25);
     reveal.to(secondChars, {opacity: 1, duration: 0.01, stagger: {amount: 1.35}, ease: 'none'}, 2.6);
     reveal.to({}, {duration: 1}, '>');
    }

    gsap.from('.hero .kicker,.hero h1,.hero-aside,.hero-center .micro-label,.hero-center p',{y:40,autoAlpha:0,duration:1,stagger:.13,ease:'power3.out',clearProps:'all'});
    gsap.utils.toArray('[data-reveal]:not(.experience-card)').forEach(el=>gsap.from(el,{scrollTrigger:{trigger:el,start:'top 90%',once:true},autoAlpha:0,y:42,duration:.8,ease:'power2.out',clearProps:'all'}));
    gsap.utils.toArray('[data-stagger]').forEach(group=>gsap.from(group.children,{scrollTrigger:{trigger:group,start:'top 90%',once:true},autoAlpha:0,y:40,duration:.8,stagger:.1,ease:'power2.out',clearProps:'all'}));
    gsap.utils.toArray('.experience-art .kiwi').forEach(el=>gsap.to(el,{y:-12,rotation:8,duration:2.8,repeat:-1,yoyo:true,ease:'sine.inOut'}));
    gsap.utils.toArray('[data-parallax]').forEach(el=>gsap.fromTo(el,{yPercent:-5},{yPercent:5,ease:'none',scrollTrigger:{trigger:el.parentElement,start:'top bottom',end:'bottom top',scrub:true}}));
   },node);
   node.querySelectorAll('.tier').forEach(card=>{
    card.addEventListener('pointermove',e=>{if(window.innerWidth<900)return;const r=card.getBoundingClientRect();card.style.transform=`perspective(1000px) rotateY(${((e.clientX-r.left)/r.width-.5)*9}deg) rotateX(${((e.clientY-r.top)/r.height-.5)*-9}deg) translateY(-5px)`},{signal});
    card.addEventListener('pointerleave',()=>card.style.transform='',{signal});
   });
  }
  return ()=>{window.clearTimeout(journeyTimer);controller.abort();heroGallerySwiper?.destroy();stopShowcase?.();showcaseSwiper?.destroy();ctx?.revert();heroSplit?.revert();firstJourneySplit?.revert();secondJourneySplit?.revert();motion?.revert();ScrollTrigger.refresh()};
 },[pathname,search,page.title,page.description]);
 const html = import.meta.env.MODE === 'pages'
  ? page.html
   .replace(/href="(\/[^"/][^"]*)"/g, (_, href) => {
    const path = href.split(/[?#]/, 1)[0];
    return /\.[a-z0-9]+$/i.test(path) ? `href=".${href}"` : `href="#${href}"`;
   })
   .replace(/href="#([a-z][\w-]*)"/gi, (_, anchor) => `href="#${pathname}#${anchor}"`)
   .replace(/(src|poster)="\/([^"/][^"]*)"/g, '$1="./$2"')
  : page.html;
 return <div ref={root} key={pathname}>{parse(html, contentOptions)}</div>;
}
