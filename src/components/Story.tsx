import { Coffee, Croissant, Heart, Wifi } from 'lucide-react';
import { images, business } from '@/data/content';
import { Reveal } from '@/components/Navbar';

const features = [
  { icon: Coffee, title: 'Small-Batch Roasts', text: 'Beans roasted in small batches so every cup is fresh, never stale.' },
  { icon: Croissant, title: 'Baked Every Morning', text: 'Croissants, danishes and breads straight from our oven at sunrise.' },
  { icon: Wifi, title: 'Work Friendly', text: 'Fast wifi, comfy seats and zero pressure to order and leave.' },
  { icon: Heart, title: 'Made With Care', text: 'Baristas who remember your name, and exactly how you like it.' },
];

export default function Story() {
  return (
    <section id="story" className="bg-cream-50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <img
                src={images.interior}
                alt="BrewTon reading corner"
                className="aspect-[4/5] w-full rounded-3xl object-cover shadow-xl"
              />
              <img
                src={images.barista}
                alt="Barista at work"
                className="absolute -bottom-10 -right-6 hidden w-52 rounded-2xl border-8 border-cream-50 object-cover shadow-xl sm:block lg:w-64"
              />
              <div className="absolute -top-6 -left-4 rounded-2xl bg-espresso-800 px-6 py-5 text-cream-50 shadow-lg">
                <p className="font-display text-3xl font-semibold">8+</p>
                <p className="text-sm text-cream-200">years pouring</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-caramel-500">
              Our Story
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-espresso-900 lg:text-5xl">
              A neighbourhood cafe, built on good coffee and better company
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-espresso-700/80">
              {business.name} started with a simple idea: a cafe should feel
              like an extension of your living room. Since day one we have
              sourced our beans responsibly, baked fresh every morning, and
              treated every guest like a regular — from their very first visit.
            </p>
            <p className="mt-4 leading-relaxed text-espresso-700/80">
              Whether you are grabbing a quick espresso on the way to work or
              settling in for a slow Sunday brunch, there is always a warm
              seat and a warmer welcome waiting.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-espresso-800/5 text-caramel-500">
                    <feature.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-espresso-900">{feature.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-espresso-700/75">
                      {feature.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
