import { useState, useEffect, useRef } from 'react';
import { meta } from '../data';
import { LogoMark } from './Logo';

const links = [
  { label: 'Projects', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        open
          ? 'bg-[#070e1c]'
          : scrolled
          ? 'glass border-b border-white/[0.06]'
          : ''
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="min-h-11 flex items-center gap-2.5 group">
          <LogoMark size={28} />
          <span className="font-display font-semibold text-sm text-slate-300 group-hover:text-white transition-colors duration-200">
            {meta.name.split(' ')[0]}
            <span className="text-slate-400 font-normal"> {meta.name.split(' ')[1]}</span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-slate-400 hover:text-slate-200 transition-colors duration-200 font-medium"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={`mailto:${meta.email}`}
              className="text-sm px-4 py-1.5 rounded-full border border-sky-500/30 text-sky-400 hover:bg-sky-500/10 hover:border-sky-400/50 transition-all duration-200 font-medium"
            >
              Hire Me
            </a>
          </li>
        </ul>

        <button
          ref={toggleRef}
          type="button"
          className="md:hidden -mr-3 w-11 h-11 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
          onClick={() => setOpen(o => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <svg aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            }
          </svg>
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="md:hidden bg-[#070e1c] border-b border-white/10 px-6 pt-2 pb-5 shadow-2xl shadow-black/60">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-base text-slate-200 hover:text-sky-400 transition-colors"
            >
              {l.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href={`mailto:${meta.email}`}
              className="inline-block text-sm px-5 py-3 rounded-full border border-sky-500/30 text-sky-400"
            >
              Hire Me
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
