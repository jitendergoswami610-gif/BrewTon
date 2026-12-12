import { Coffee, Facebook, Instagram, Twitter } from 'lucide-react';
import { business } from '@/data/content';

export default function Footer() {
  return (
    <footer className="bg-espresso-900 pb-8 pt-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8 border-b border-cream-50/10 pb-10 md:flex-row md:justify-between">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cream-50/10 text-caramel-400">
              <Coffee className="h-5 w-5" />
            </span>
            <span className="font-display text-2xl font-semibold text-cream-50">
              {business.name}
            </span>
          </a>

          <div className="flex items-center gap-4">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#top"
                aria-label="Social link"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-cream-50/10 text-cream-200 transition-colors duration-200 hover:bg-caramel-400 hover:text-espresso-900"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="grid gap-8 py-10 text-center sm:grid-cols-3 sm:text-left">
          <div>
            <h3 className="text-sm font-medium uppercase tracking-[0.15em] text-caramel-400">
              Find Us
            </h3>
            <p className="mt-3 text-cream-200/80">{business.address}</p>
            <p className="mt-1 text-cream-200/80">{business.phone}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium uppercase tracking-[0.15em] text-caramel-400">
              Hours
            </h3>
            {business.hours.map((h) => (
              <p key={h.days} className="mt-1 text-cream-200/80">
                {h.days}: {h.time}
              </p>
            ))}
          </div>
          <div>
            <h3 className="text-sm font-medium uppercase tracking-[0.15em] text-caramel-400">
              Say Hello
            </h3>
            <p className="mt-3 text-cream-200/80">{business.email}</p>
            <p className="mt-3 italic text-cream-200/60">“{business.tagline}”</p>
          </div>
        </div>

        <p className="pt-6 text-center text-sm text-cream-200/50">
          © {new Date().getFullYear()} {business.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
