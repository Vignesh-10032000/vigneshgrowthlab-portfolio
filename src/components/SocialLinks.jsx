import { Github, Globe, Instagram, Mail } from 'lucide-react';
import { BRAND, CONTACT, SOCIALS } from '../data/portfolioData';
import { waHref } from '../utils/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M12 4c-2.9 0-6.4.1-8.1.5A3.6 3.6 0 0 0 1.2 7.2a25 25 0 0 0 0 9.6 3.6 3.6 0 0 0 2.7 2.7c1.7.4 5.2.5 8.1.5s6.4-.1 8.1-.5a3.6 3.6 0 0 0 2.7-2.7 25 25 0 0 0 0-9.6 3.6 3.6 0 0 0-2.7-2.7C18.4 4.1 14.9 4 12 4ZM10 8.4v7.2l6.2-3.6Z" />
    </svg>
  );
}

const links = [
  ['LinkedIn', SOCIALS.linkedin, LinkedInIcon, '#0a66c2'],
  ['Instagram', SOCIALS.instagram, Instagram, '#bd2067'],
  ['YouTube', SOCIALS.youtube, YouTubeIcon, '#d90016'],
  ['GitHub', SOCIALS.github, Github, '#24292f'],
  ['Website', BRAND.siteUrl + '/', Globe, '#345bd9'],
  ['Email', 'mailto:' + CONTACT.email, Mail, '#6442c7'],
  ['WhatsApp', waHref(), WhatsAppIcon, '#087b45'],
];

export default function SocialLinks({ footer = false }) {
  return (
    <nav className={footer ? 'social-links footer-profiles' : 'social-links hero-profiles'}
      aria-label={footer ? 'Social profiles' : 'Connect with Vignesh Growth Lab'}>
      {links.map(([name, href, Icon, accent]) => (
        <a key={name} href={href} title={name} aria-label={name}
          style={{ '--social-accent': accent }}
          target={href.startsWith('https:') ? '_blank' : undefined} rel="noreferrer">
          <Icon aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}
