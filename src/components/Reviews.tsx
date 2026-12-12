import { Quote, Star } from 'lucide-react';
import { reviews, images } from '@/data/content';
import { Reveal } from '@/components/Navbar';

export default function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-espresso-800 py-24 lg:py-32">
      <div className="absolute inset-0 opacity-10">
        <img src={images.espresso} alt="" className="h-full w-full object-cover" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-caramel-400">
            Reviews
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold text-cream-50 lg:text-5xl">
            Loved by our regulars
          </h2>
          <div className="mt-5 flex items-center justify-center gap-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-caramel-400 text-caramel-400" />
            ))}
            <span className="ml-2 text-cream-200">4.9 average rating</span>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {reviews.map((review, i) => (
            <Reveal key={review.name} delay={i * 100}>
              <figure className="flex h-full flex-col rounded-3xl bg-cream-50 p-8 shadow-lg transition-transform duration-300 hover:-translate-y-1">
                <Quote className="h-8 w-8 text-caramel-400" />
                <blockquote className="mt-4 flex-1 leading-relaxed text-espresso-800">
                  “{review.text}”
                </blockquote>
                <figcaption className="mt-6 border-t border-espresso-900/10 pt-5">
                  <p className="font-semibold text-espresso-900">{review.name}</p>
                  <p className="text-sm text-espresso-700/70">{review.detail}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
