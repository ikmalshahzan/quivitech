import React from 'react';
import { Facebook, Instagram, Linkedin, Youtube } from 'iconoir-react';
import { socialLinks, whatsappUrl } from './enquiry';

const icons = {Facebook, Instagram, LinkedIn: Linkedin, YouTube: Youtube};

export function SocialLinks() {
 if (!socialLinks.length) return null;
 return <div className="footer-social">
  {socialLinks.map(([name, url]) => {
   const Icon = icons[name];
   return <a href={url} key={name} aria-label={name}><Icon aria-hidden="true" /></a>;
  })}
 </div>;
}

export function ContactChannels() {
 return <>
  {whatsappUrl && <a className="round-btn outline" href={whatsappUrl}>Message us on WhatsApp</a>}
  {socialLinks.length > 0 && <SocialLinks />}
 </>;
}
