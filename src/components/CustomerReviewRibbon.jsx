import React, {useId, useState} from 'react';
import {Pause, Play, Xmark} from 'iconoir-react';
import reviews from '../pages/customer-reviews.json';

const kiwiAssets = [
 'journey-first.svg', 'ecosystem-craft.svg', 'quivi-serve.svg', 'ecosystem-plus.svg',
 'quivi-care.svg', 'ecosystem-merch.svg', 'quivi-thread.svg', 'journey-second.svg',
];

export default function CustomerReviewRibbon() {
 const panelId = useId();
 const [paused, setPaused] = useState(false);
 const [hovered, setHovered] = useState(null);
 const [selected, setSelected] = useState(null);
 const [lastIndex, setLastIndex] = useState(null);
 const activeIndex = selected ?? hovered;
 const review = reviews[activeIndex ?? lastIndex];
 const isOpen = activeIndex !== null;

 if (!reviews.length) return null;

 const close = () => {
  setHovered(null);
  setSelected(null);
 };

 const renderReview = (entry, index, duplicate) => (
  <button
   type="button"
   className="review-ribbon-excerpt"
   tabIndex={duplicate ? -1 : undefined}
   aria-controls={panelId}
   aria-expanded={activeIndex === index}
   onPointerEnter={event => {
    if (event.pointerType === 'mouse') {
     setSelected(null);
     setHovered(index);
     setLastIndex(index);
    }
   }}
   onPointerLeave={() => setHovered(null)}
   onClick={() => {
    setHovered(null);
    setLastIndex(index);
    setSelected(current => current === index ? null : index);
   }}
  >
   
   {entry.excerpt}
  </button>
 );

 const renderGroup = duplicate => Array.from({length: Math.max(reviews.length, kiwiAssets.length)}, (_, position) => {
  const index = position % reviews.length;
  return (
   <div key={position} className="review-ribbon-item">
    {renderReview(reviews[index], index, duplicate || position >= reviews.length)}
    <span className="review-ribbon-kiwi" aria-hidden="true">
     <img src={"./" + kiwiAssets[position % kiwiAssets.length]} alt="" decoding="async" />
    </span>
   </div>
  );
 });

 return (
  <section
   aria-label="Customer reviews"
   className="customer-review-ribbon"
   data-paused={paused || isOpen}
   onKeyDown={event => {
    if (event.key === 'Escape' && isOpen) {
     event.preventDefault();
     close();
     if (event.target.closest('.review-ribbon-panel')) {
      event.currentTarget.querySelector(".review-ribbon-excerpt[aria-expanded=true]:not([tabindex='-1'])")?.focus();
     }
    }
   }}
   onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) close();
   }}
  >
   <button type="button" className="review-ribbon-toggle" onClick={() => setPaused(value => !value)}>
    {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
    {paused ? 'Resume reviews' : 'Pause reviews'}
   </button>
   <div id={panelId} className="review-ribbon-panel" data-open={isOpen} data-interactive={selected !== null} aria-hidden={!isOpen} inert={selected === null ? "" : undefined}>
    {review && (
     <article className="review-ribbon-testimonial" data-photo={Boolean(review.photo)}>
      {selected !== null && <button type="button" className="review-ribbon-close" aria-label="Close review" onClick={event => {
       const ribbon = event.currentTarget.closest(".customer-review-ribbon");
       close();
       ribbon.querySelector(".review-ribbon-excerpt[aria-expanded=true]:not([tabindex='-1'])")?.focus();
      }}><Xmark aria-hidden="true" /></button>}
      {review.photo && <img src={review.photo} alt={review.photoAlt || 'Completed customer PC'} />}
      <div className="review-ribbon-copy">
       {review.sample && <p className="review-sample-label">Sample review · Fictional example</p>}
       {review.rating && <p className="review-ribbon-rating">{review.rating} / 5 stars</p>}
       <blockquote>{review.review}</blockquote>
       {[review.firstName, review.location, review.service].filter(Boolean).length > 0 && (
        <p>{[review.firstName, review.location, review.service].filter(Boolean).join(' · ')}</p>
       )}
       {review.specs && <p>{review.specs}</p>}
      </div>
     </article>
    )}
   </div>
   <div className="review-ribbon-crossing"><div className="review-emotions" aria-hidden="true"><div className="review-emotions-track">{[0, 1].map(copy => <div className="review-emotions-group" key={copy}>{["Loved it", "So happy", "Impressed", "Thank you", "Delighted", "Fantastic"].map(word => <span key={word}>{word} ✦ </span>)}</div>)}</div></div>
    <div className="review-ribbon-viewport">
     <div className="review-ribbon-track">
      <div className="review-ribbon-group">{renderGroup(false)}</div>
      <div className="review-ribbon-group" aria-hidden="true">{renderGroup(true)}</div>
     </div>
    </div>
   </div>
  </section>
 );
}
