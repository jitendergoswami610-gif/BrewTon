import { ArrowRight, MapPin, Star } from 'lucide-react';
import { images, business } from '@/data/content';

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={images.hero}
          alt="Inside the BrewTon cafe"
          className="animate-slow-zoom h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso-900/85 via-espresso-900/55 to-espresso-900/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso-900/60 via-transparent to-espresso-900/30" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 pb-24 pt-32 lg:px-8">
        <div className="max-w-2xl">
          <div className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full bg-cream-50/10 px-4 py-2 backdrop-blur">
            <Star className="h-4 w-4 fill-caramel-400 text-caramel-400" />
            <span className="text-sm tracking-wide text-cream-100">
              Rated 4.9 by our locals
            </span>
          </div>

          <h1
            className="animate-fade-up font-display text-5xl font-semibold leading-[1.1] text-cream-50 sm:text-6xl lg:text-7xl"
            style={{ animationDelay: '120ms' }}
          >
            Where every cup
            <br />
            feels like <span className="italic text-caramel-400">home</span>
          </h1>

          <p
            className="animate-fade-up mt-6 max-w-xl text-lg leading-relaxed text-cream-200"
            style={{ animationDelay: '240ms' }}
          >
            Small-batch roasts, pastries baked at sunrise, and a warm corner
            seat that is always waiting for you. Welcome to {business.name}.
          </p>

          <div
            className="animate-fade-up mt-10 flex flex-col gap-4 sm:flex-row"
            style={{ animationDelay: '360ms' }}
          >
            <a
              href="#menu"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-caramel-400 px-8 py-4 text-base font-medium text-espresso-900 transition-all duration-200 hover:bg-cream-50"
            >
              Explore the Menu
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <a
              href="#visit"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cream-50/40 px-8 py-4 text-base font-medium text-cream-50 backdrop-blur transition-all duration-200 hover:border-cream-50 hover:bg-cream-50/10"
            >
              <MapPin className="h-4 w-4" />
              Find Us
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-cream-50/40 p-1.5">
          <div className="h-2 w-1 animate-bounce rounded-full bg-cream-50/70" />
        </div>
      </div>
    </section>
  );
}
