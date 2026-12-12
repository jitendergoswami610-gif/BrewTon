import { useState } from 'react';
import { images, coffeeMenu, foodMenu, type MenuItem } from '@/data/content';
import { Reveal } from '@/components/Navbar';

function MenuCard({ item }: { item: MenuItem }) {
  return (
    <div className="group flex items-start justify-between gap-4 rounded-2xl bg-cream-50 p-5 transition-all duration-200 hover:bg-white hover:shadow-lg hover:shadow-espresso-900/5">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-display text-lg font-semibold text-espresso-900">
            {item.name}
          </h3>
          {item.tag && (
            <span className="rounded-full bg-caramel-400/15 px-2.5 py-0.5 text-xs font-medium uppercase tracking-wide text-caramel-500">
              {item.tag}
            </span>
          )}
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-espresso-700/70">
          {item.description}
        </p>
      </div>
      <span className="font-display text-lg font-semibold text-caramel-500">
        {item.price}
      </span>
    </div>
  );
}

export default function Menu() {
  const [tab, setTab] = useState<'coffee' | 'food'>('coffee');

  return (
    <section id="menu" className="relative bg-espresso-900 py-24 lg:py-32">
      <div className="absolute inset-0 opacity-[0.06]">
        <img src={images.mugStack} alt="" className="h-full w-full object-cover" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-caramel-400">
            The Menu
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold text-cream-50 lg:text-5xl">
            Crafted to make you stay a little longer
          </h2>
          <p className="mt-5 leading-relaxed text-cream-200/80">
            From our signature latte to slow Sunday brunch plates — everything
            is made to order, with ingredients we are proud of.
          </p>
        </Reveal>

        <Reveal delay={100} className="mt-10 flex justify-center">
          <div className="inline-flex rounded-full bg-cream-50/10 p-1 backdrop-blur">
            {(['coffee', 'food'] as const).map((key) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={`rounded-full px-8 py-3 text-sm font-medium capitalize transition-all duration-200 ${
                  tab === key
                    ? 'bg-caramel-400 text-espresso-900 shadow'
                    : 'text-cream-200 hover:text-cream-50'
                }`}
              >
                {key === 'coffee' ? 'Coffee & Drinks' : 'Food & Bakes'}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {(tab === 'coffee' ? coffeeMenu : foodMenu).map((item, i) => (
            <Reveal key={item.name} delay={i * 60}>
              <MenuCard item={item} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <p className="text-cream-200/70">
            Oat, almond and soy milk available on any drink — no extra charge.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
