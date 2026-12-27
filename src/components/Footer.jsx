import {
  ArrowUp, ArrowUpRight, BadgeCheck, Facebook, Github, Instagram, Linkedin,
  Mail, MapPin, MessageCircle, Phone, Youtube,
} from 'lucide-react';
import { BRAND, CONTACT, NAV_LINKS, SOCIALS } from '../data/portfolioData';
import { services, servicePath, policyPages } from '../data/marketingPages';
import { waLink } from '../utils/whatsapp';
import { emitConversion } from '../utils/conversions';
import AnalyticsConsent from './AnalyticsConsent';

const profiles = [
  ['LinkedIn', SOCIALS.linkedin, Linkedin],
  ['Instagram', SOCIALS.instagram, Instagram],
  ['Facebook', SOCIALS.facebook, Facebook],
  ['YouTube', SOCIALS.youtube, Youtube],
  ['GitHub', SOCIALS.github, Github],
];

function backToTop() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
}

export default function Footer({ home = false, staticPage = false }) {
  const topLabel = <>Back to top <ArrowUp aria-hidden="true" size={16} /></>;
  return (
    <footer className="site-footer">
      <div className="footer-wrap">
        <div className="footer-masthead">
          <div>
            <a className="footer-brand" href="/">
              <img src="/brand/vgl-logo-navigation.webp" loading="lazy" width="120" height="59" alt="" />
              <span>{BRAND.name}<small>{BRAND.tagline}</small></span>
            </a>
            <p>Websites, POS &amp; WhatsApp automation for Tamil Nadu businesses.</p>
          </div>
          <nav aria-label="Social profiles" className="footer-profiles">
            {profiles.map(([name, href, Icon]) => (
              <a key={name} href={href} aria-label={name} title={name} target="_blank" rel="noreferrer">
                <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>

        <div className="footer-directory">
          <nav aria-label="Solutions">
            <h2>Solutions</h2>
            <ul>
              {services.map(({ slug, name }) => (
                <li key={slug}>
                  <a href={servicePath(slug)} onClick={() => emitConversion('service_select', slug)}>{name}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h2>Company</h2>
            <ul>
              {NAV_LINKS.map(({ name, href }) => (
                <li key={href}><a href={home ? href : '/' + href}>{name}</a></li>
              ))}
              <li><a href="/projects/">Project portfolio</a></li>
            </ul>
          </nav>

          <nav aria-label="Policies">
            <h2>Legal &amp; Support</h2>
            <ul>
              {policyPages.map(({ path, name }) => (
                <li key={path}><a href={path}>{name}</a></li>
              ))}
            </ul>
          </nav>

          <section className="footer-contact">
            <h2>Contact</h2>
            <address>
              <a href={CONTACT.phoneHref}><Phone aria-hidden="true" />{CONTACT.phoneDisplay}</a>
              <a href={'mailto:' + CONTACT.email}><Mail aria-hidden="true" />{CONTACT.email}</a>
              <p><MapPin aria-hidden="true" />{CONTACT.location}</p>
              <a className="footer-whatsapp" href={waLink()} target="_blank" rel="noreferrer">
                <MessageCircle aria-hidden="true" />Direct founder WhatsApp
              </a>
            </address>
            <a href="/msme/" className="footer-msme">
              <BadgeCheck aria-hidden="true" size={24} />
              <span>MSME registered<small>{BRAND.msmeId}</small></span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </section>
        </div>

        <div className="footer-meta">
          <p>{BRAND.copyright}</p>
          <div>
            <AnalyticsConsent />
            {staticPage
              ? <a href="#top">{topLabel}</a>
              : <button type="button" onClick={backToTop}>{topLabel}</button>}
          </div>
        </div>
      </div>
    </footer>
  );
}
