import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Coffee, Menu as MenuIcon, X } from 'lucide-react';

const navLinks = [
  { label: 'Menu', href: '#menu' },
  { label: 'Our Story', href: '#story' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit Us', href: '#visit' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solid = scrolled || open;

  const linkClasses = (extra: string) =>
    `text-sm tracking-wide transition-colors duration-200 ${
      solid
        ? 'text-espresso-800 hover:text-caramel-500'
        : 'text-cream-50 hover:text-caramel-400'
    } ${extra}`;

  return (
    <header
      ref={ref}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        solid
          ? 'bg-cream-50/95 backdrop-blur shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-300 ${
              solid ? 'bg-espresso-800 text-cream-50' : 'bg-cream-50/15 text-cream-50 backdrop-blur'
            }`}
          >
            <Coffee className="h-5 w-5" />
          </span>
          <span
            className={`font-display text-2xl font-semibold tracking-tight transition-colors duration-300 ${
              solid ? 'text-espresso-900' : 'text-cream-50'
            }`}
          >
            BrewTon
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className={linkClasses('')}>
              {link.label}
            </a>
          ))}
          <a
            href="#visit"
            className={`rounded-full px-5 py-2.5 text-sm font-medium tracking-wide transition-all duration-200 ${
              solid
                ? 'bg-espresso-800 text-cream-50 hover:bg-espresso-700'
                : 'bg-cream-50 text-espresso-900 hover:bg-caramel-400 hover:text-espresso-900'
            }`}
          >
            Book a Table
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className={`md:hidden ${solid ? 'text-espresso-900' : 'text-cream-50'}`}
        >
          {open ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-espresso-900/10 bg-cream-50 px-6 pb-6 pt-2 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-espresso-800 hover:text-caramel-500"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#visit"
            onClick={() => setOpen(false)}
            className="mt-3 block rounded-full bg-espresso-800 py-3 text-center text-cream-50"
          >
            Book a Table
          </a>
        </div>
      )}
    </header>
  );
}

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
