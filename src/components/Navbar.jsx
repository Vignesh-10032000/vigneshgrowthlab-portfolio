import WhatsAppIcon from './WhatsAppIcon';
import ThemeToggle from './ThemeToggle';
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Play } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/portfolioData';
import { waLink } from '../utils/whatsapp';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = NAV_LINKS;
  const menuToggleRef = useRef(null);

  const handleMenuKeyDown = (event) => {
    if (event.key !== "Escape" || !mobileMenuOpen) return;
    event.preventDefault();
    setMobileMenuOpen(false);
    menuToggleRef.current?.focus();
  };

  return (
    <header onKeyDown={handleMenuKeyDown} className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-4 transition-all duration-300">
      <div
        className={`max-w-7xl mx-auto rounded-2xl px-5 py-3 transition-all duration-300 flex items-center justify-between ${
          scrolled
            ? 'glass-nav shadow-2xl shadow-depth/90 py-2.5 border-[#4B72E8]/30'
            : 'bg-inset/40 backdrop-blur-md border border-ink/10'
        }`}
      >
        <a href="#home" className="flex items-center gap-3 group lg:shrink-0">
          <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-[#4B72E8]/60 p-0.5 bg-black transition-transform duration-300 group-hover:scale-105 shadow-[0_0_15px_rgba(75,114,232,0.4)]">
            <img
              src="/brand/vgl-logo-navigation.webp"
              width={120}
              height={59}
              alt=""
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col lg:max-xl:sr-only">
            <span className="font-black text-lg tracking-tight text-ink font-netflix leading-none flex items-center gap-1">
              VIGNESH <span className="text-brand-readable">GROWTH LAB</span>
            </span>
            <span className="text-[9px] text-readable-muted uppercase tracking-widest font-mono">
              {BRAND.tagline}
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-3 2xl:gap-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-mono uppercase tracking-normal xl:tracking-wider text-ink/70 hover:text-brand-readable transition-colors relative py-1 group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#4B72E8] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2 whitespace-nowrap">
          <ThemeToggle />
          <a
            href="/projects/"
            className="px-2 2xl:px-3.5 py-2 rounded-lg text-xs font-mono uppercase tracking-wider text-ink/70 bg-ink/5 border border-ink/15 hover:bg-ink/10 transition-all"
          >
            Portfolio
          </a>
          <a
            href={waLink()}
            target="_blank"
            rel="noreferrer"
            className="px-2 2xl:px-3.5 py-2 rounded-lg text-xs font-mono uppercase tracking-wider text-success bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 flex items-center gap-1.5 transition-all"
          >
            <WhatsAppIcon className="size-4" />
            <span>WhatsApp</span>
          </a>

          <a
            href="#contact"
            className="netflix-red-btn px-3 2xl:px-5 py-2.5 rounded-lg text-xs font-mono uppercase tracking-widest flex items-center gap-2 group shadow-[0_0_20px_rgba(75,114,232,0.6)] hover:scale-105 active:scale-95"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            Start Project
          </a>
        </div>

        <button
          ref={menuToggleRef}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2.5 rounded-xl bg-panel border border-control-edge text-ink hover:text-brand-readable transition-colors"
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
          aria-controls={mobileMenuOpen ? "mobile-navigation" : undefined}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            data-lenis-prevent
            className="lg:hidden fixed inset-x-4 top-20 z-50 max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain glass-nav p-6 rounded-2xl border border-[#4B72E8]/30 bg-canvas/95 shadow-2xl backdrop-blur-2xl flex flex-col gap-4"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-mono uppercase tracking-widest text-ink/80 hover:text-brand-readable py-2.5 px-3 rounded-lg hover:bg-ink/5 transition-all"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="pt-4 border-t border-ink/10 flex flex-col gap-3">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="netflix-red-btn text-center py-3 rounded-xl text-xs font-mono uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-[#4B72E8]/40"
              >
                <Play className="w-3.5 h-3.5 fill-current" /> Start Project
              </a>
              <a
                href={waLink()}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 rounded-xl text-xs font-mono uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/30 text-success flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4" /> Direct WhatsApp
              </a>
              <ThemeToggle showLabel />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
