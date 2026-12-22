import React from 'react';

const setups = {
 Gamer: {
  image: 'desk-gamer.jpg', credit: 'Corsair',
  source: 'https://cwsmgmt.corsair.com/pdp/headsets/hs55-stereo/assets/images/hs55-gaming-gear-black.jpg',
  points: [['Keyboard',50,18],['Controller',12,62],['Headset',50,58],['Mouse',85,62]]
 },
 Creator: {
  image: 'desk-creator.jpg', credit: 'Mimochai Studio',
  source: 'https://mimizchao.com/blogs/thoughts/best-sketchbook-drawing-tools',
  points: [['Sketchbook',55,35],['Camera',95,55],['Art tools',13,57],['Photo prints',36,60]]
 },
 Professional: {
  image: 'desk-professional.jpg', credit: 'Habr',
  source: 'https://habrastorage.org/getpro/habr/upload_files/7db/91d/b2a/7db91db2a460e2efd4a776c00b8d2c4f.jpg',
  points: [['Tablet',17,20],['Notebook',79,69],['Pen',74,55],['Coffee',25,73]]
 },
 Enthusiast: {
  image: 'desk-enthusiast.webp', credit: 'ASUS ROG',
  source: 'https://rog.asus.com/fr/articles/guides/life-at-300hz-optimize-your-games-to-take-advantage-of-high-refresh-rates/',
  points: [['Graphics card',72,28],['Motherboard',48,48],['RAM',24,78],['Screwdriver',67,88]]
 },
 Perfectionist: {
  image: 'desk-perfectionist.jpg', credit: 'Unsplash',
  source: 'https://unsplash.com/photos/t-IawtswXrs',
  points: [['Keyboard',50,75],['Mouse',74,48],['Ruler',35,51],['Trackpad',34,28]]
 }
};

export default function DeskScene({personality}) {
 const setup = setups[personality];
 return <div className="desk-photo-display">
  <div className="desk-photo">
   <img onLoad={event=>{const image=event.currentTarget; image.parentElement.style.setProperty('--image-ratio', image.naturalWidth / image.naturalHeight);}} src={'./'+setup.image} alt={personality+' desk setup featuring '+setup.points.map(point=>point[0]).join(', ')} />
   {setup.points.map(([label,x,y])=><span key={label} className="desk-photo-label"
    data-edge={x>85?'right':x<15?'left':'center'} style={{left:x+'%',top:y+'%'}}>
    {label}
   </span>)}
  </div>
 </div>;
}