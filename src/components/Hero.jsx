import SocialLinks from './SocialLinks';
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play } from 'lucide-react';
import { HERO, BRAND } from '../data/portfolioData';
import { waLink } from '../utils/whatsapp';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const glareRef = useRef(null);
  const spotlightRef = useRef(null);
  const textRef = useRef(null);

  const developerRoles = HERO.marqueeRoles;
  const rollingTexts = HERO.rollingTexts;

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    if (!section || !card || !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    gsap.to(card, {
      y: 70,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: 1.2,
      }
    });

    gsap.to(textRef.current, {
      y: -40,
      opacity: 0.8,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: 1.2,
      }
    });

    const xTilt = gsap.quickTo(card, "rotationY", { duration: 0.4, ease: "power3.out" });
    const yTilt = gsap.quickTo(card, "rotationX", { duration: 0.4, ease: "power3.out" });
    const glareX = gsap.quickTo(glareRef.current, "x", { duration: 0.3, ease: "power2.out" });
    const glareY = gsap.quickTo(glareRef.current, "y", { duration: 0.3, ease: "power2.out" });

    const handleMouseMove = (e) => {
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`;
      }

      const cardRect = card.getBoundingClientRect();
      const cardCenterX = cardRect.left + cardRect.width / 2 - rect.left;
      const cardCenterY = cardRect.top + cardRect.height / 2 - rect.top;

      const rotateX = -((y - cardCenterY) / (cardRect.height / 2)) * 14;
      const rotateY = ((x - cardCenterX) / (cardRect.width / 2)) * 14;

      xTilt(rotateY);
      yTilt(rotateX);

      if (glareRef.current) {
        glareX((x - cardRect.left) - cardRect.width / 2);
        glareY((y - cardRect.top) - cardRect.height / 2);
      }
    };

    const handleMouseEnter = () => {
      if (spotlightRef.current) gsap.to(spotlightRef.current, { opacity: 1, duration: 0.3 });
    };

    const handleMouseLeave = () => {
      if (spotlightRef.current) gsap.to(spotlightRef.current, { opacity: 0, duration: 0.3 });
      xTilt(0);
      yTilt(0);
    };

    section.addEventListener("mousemove", handleMouseMove);
    section.addEventListener("mouseenter", handleMouseEnter);
    section.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      section.removeEventListener("mousemove", handleMouseMove);
      section.removeEventListener("mouseenter", handleMouseEnter);
      section.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-canvas overflow-hidden flex flex-col justify-between pt-28 pb-16 select-none bg-grid-pattern"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-canvas via-inset/90 to-canvas z-0">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden opacity-[0.04]" aria-hidden="true">
          <div className="flex whitespace-nowrap animate-marquee">
            {[...developerRoles, ...developerRoles].map((role, idx) => (
              <span key={idx} data-decoration={role + " •"} className="text-[12vw] font-black font-netflix text-brand-readable mx-8 uppercase tracking-tighter" />
            ))}
          </div>
        </div>
      </div>

      <div
        ref={spotlightRef}
        className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full pointer-events-none z-10 opacity-0 blur-[100px] transition-opacity duration-300"
        style={{
          background: 'radial-gradient(circle, rgba(75,114,232,0.3) 0%, rgba(56,189,248,0.1) 40%, transparent 70%)'
        }}
      ></div>

      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 h-full flex flex-col justify-between my-auto">
        
        <div className="flex items-center justify-between w-full mb-6 max-[375px]:mb-3">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 max-[360px]:text-[10px] max-[360px]:px-2 rounded bg-inset/80 backdrop-blur-2xl border border-[#4B72E8]/40 text-xs font-mono uppercase tracking-widest text-ink shadow-2xl">
            <span className="w-2 h-2 rounded-full bg-[#4B72E8] animate-ping"></span>
            <span className="text-brand-readable font-bold tracking-wider">{HERO.badge}</span>
            <span aria-hidden="true" className="text-readable-muted">|</span>
            <span className="text-ink/80">{HERO.badgeRight}</span>
          </div>
          <div className="hidden md:flex items-center gap-2 text-xs font-mono text-readable-muted tracking-wider">
            <span className="px-2.5 py-1 border border-ink/20 rounded bg-inset/40 text-success">{HERO.availability}</span>
            <span className="px-2.5 py-1 border border-ink/20 rounded bg-inset/40">{HERO.deliveredBadge}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
          
          <div ref={textRef} className="lg:col-span-7 @container flex flex-col items-start space-y-4 max-[375px]:space-y-3 sm:space-y-5 text-left will-change-transform">
            
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-brand-action text-white font-black text-xs rounded tracking-widest hero-badge-glow">{HERO.topPercentLabel}</span>
              <span className="text-ink/80 text-xs font-mono tracking-widest uppercase">{HERO.topPercentSub}</span>
            </div>

            <div className="flex flex-col w-full">
              <h1 className="text-[min(7.75cqw,3.75rem)] font-black tracking-tight text-ink leading-none">
                VIGNESH <span className="gold-gradient-text">GROWTH LAB</span>
              </h1>
              
              <div aria-hidden="true" className="text-[min(6.5cqw,3rem)] leading-[1.25] h-[1.25em] overflow-hidden relative mt-1">
                <div className="animate-text-roll flex flex-col">
                  {rollingTexts.map((text, idx) => (
                    <div
                      key={idx}
                      className="font-black uppercase tracking-tighter whitespace-nowrap text-transparent [-webkit-text-stroke:0.035em_var(--color-brand-readable)]"
                    >
                      {text}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-brand-readable font-bold">
              {HERO.chips.map((chip, i) => (
                <React.Fragment key={chip}>
                  {i > 0 && <span aria-hidden="true" className="text-readable-muted">•</span>}
                  <span className={i === 0 ? "px-2.5 py-1 bg-[#4B72E8]/10 border border-[#4B72E8]/30 rounded text-brand-readable" : "text-ink/90"}>
                    {chip}
                  </span>
                </React.Fragment>
              ))}
            </div>

            <p className="text-base max-[375px]:text-sm sm:text-lg text-ink/80 font-light leading-relaxed max-[375px]:leading-snug max-w-xl">
              I’m <strong className="text-ink font-semibold">{BRAND.founder}</strong>. {HERO.intro}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={waLink("Hi Vignesh, I'd like to discuss a project.")}
                target="_blank"
                rel="noreferrer"
                className="netflix-red-btn px-7 max-sm:px-3 max-sm:tracking-normal max-sm:text-[11px] py-3.5 rounded text-xs font-mono uppercase tracking-widest flex items-center gap-2.5 shadow-[0_0_25px_rgba(75,114,232,0.6)] hover:scale-105 active:scale-95 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                {HERO.ctaPrimary}
              </a>
              <a
                href="#work"
                className="px-6 max-sm:px-3 max-sm:tracking-normal max-sm:text-[11px] py-3.5 bg-panel text-ink border border-control-edge font-mono text-xs uppercase tracking-widest rounded hover:bg-selected transition-all duration-300 backdrop-blur-md flex items-center gap-2 hover:scale-105 active:scale-95 cursor-pointer"
              >
                {HERO.ctaSecondary}
              </a>
            </div>

            <SocialLinks />

          </div>

          <div className="lg:col-span-5 flex justify-center perspective-[1200px]" data-aos="fade-left" data-aos-delay="200">
            <div 
              ref={cardRef}
              className="relative group transform-gpu transition-transform duration-100 ease-out will-change-transform w-full max-w-sm"
            >
              <div className="absolute -inset-3 bg-gradient-to-r from-[#4B72E8]/70 via-indigo-600/40 to-sky-500/20 rounded-3xl blur-3xl opacity-90 group-hover:opacity-100 animate-pulse duration-1000"></div>
              
              <div className="relative p-4 bg-panel/90 backdrop-blur-2xl rounded-2xl border border-[#4B72E8]/40 shadow-elevated overflow-hidden">
                
                <div 
                  ref={glareRef}
                  className="absolute inset-[-50%] w-[200%] h-[200%] bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none transform-gpu z-40"
                ></div>

                <div className="absolute top-6 left-6 z-30 px-3 py-1 bg-brand-action text-white font-mono text-[10px] font-bold tracking-widest rounded shadow-xl">
                  {HERO.cardBadge}
                </div>

                <div className="relative w-full aspect-[4/4] rounded-xl overflow-hidden mb-4 bg-black">
                  <img
                    fetchPriority="high"
                    src="/images/proof/founder.webp"
                    srcSet="/images/proof/founder-small.webp 320w, /images/proof/founder.webp 840w"
                    sizes="(max-width: 640px) 75vw, 400px"
                    alt={`${BRAND.founder}, founder of ${BRAND.name}`}
                    width={840}
                    height={1050}
                    className="w-full h-full object-cover object-top filter brightness-105 contrast-110 group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                  
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                    <div>
                      <p className="font-bold text-lg font-heading">{BRAND.founder}</p>
                      <p className="text-xs text-[#779BFF] font-mono font-bold uppercase">{HERO.cardRole}</p>
                    </div>
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-black/80 border border-white/20 text-[10px] text-emerald-400 font-mono">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Active Now
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="p-3 rounded-xl bg-inset/60 border border-ink/10 flex flex-col">
                    <span className="text-xl font-black text-ink font-heading">{HERO.cardStat1.value}</span>
                    <span className="text-[10px] font-mono text-readable-muted uppercase tracking-wider">{HERO.cardStat1.label}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-inset/60 border border-ink/10 flex flex-col">
                    <span className="text-xl font-black text-brand-readable font-heading">{HERO.cardStat2.value}</span>
                    <span className="text-[10px] font-mono text-readable-muted uppercase tracking-wider">{HERO.cardStat2.label}</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;
