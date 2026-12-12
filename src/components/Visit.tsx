import { useState, type FormEvent } from 'react';
import { CalendarCheck, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { business, images } from '@/data/content';
import { Reveal } from '@/components/Navbar';

export default function Visit() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="visit" className="bg-cream-50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2">
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-caramel-500">
              Visit Us
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold text-espresso-900 lg:text-5xl">
              Come say hello
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-espresso-700/80">
              We would love to save you a seat. Drop by, call ahead, or send us
              a message — we usually reply within a few hours.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-espresso-800/5 text-caramel-500">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-espresso-900">Address</h3>
                  <p className="mt-1 text-espresso-700/80">{business.address}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-espresso-800/5 text-caramel-500">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-espresso-900">Phone</h3>
                  <p className="mt-1 text-espresso-700/80">{business.phone}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-espresso-800/5 text-caramel-500">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-espresso-900">Email</h3>
                  <p className="mt-1 text-espresso-700/80">{business.email}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-espresso-800/5 text-caramel-500">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-espresso-900">Opening Hours</h3>
                  <div className="mt-1 space-y-1">
                    {business.hours.map((h) => (
                      <p key={h.days} className="flex gap-3 text-espresso-700/80">
                        <span className="w-40">{h.days}</span>
                        <span>{h.time}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-3xl bg-espresso-900 p-8 shadow-xl lg:p-10">
              {sent ? (
                <div className="flex h-full min-h-[420px] flex-col items-center justify-center text-center">
                  <CheckCircle2 className="h-14 w-14 text-caramel-400" />
                  <h3 className="mt-6 font-display text-2xl font-semibold text-cream-50">
                    Request received!
                  </h3>
                  <p className="mt-3 max-w-sm text-cream-200/80">
                    Thanks for reaching out — we will confirm your table by
                    email shortly. See you soon at {business.name}.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-8 rounded-full border border-cream-50/30 px-6 py-3 text-sm text-cream-50 transition-colors hover:bg-cream-50/10"
                  >
                    Send another request
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3">
                    <CalendarCheck className="h-6 w-6 text-caramel-400" />
                    <h3 className="font-display text-2xl font-semibold text-cream-50">
                      Book a table
                    </h3>
                  </div>
                  <p className="mt-2 text-sm text-cream-200/70">
                    Tell us when you are coming and we will keep a spot warm.
                  </p>
                  <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="block">
                        <span className="mb-2 block text-sm text-cream-200">Name</span>
                        <input
                          required
                          type="text"
                          placeholder="Jane Doe"
                          className="w-full rounded-xl border border-cream-50/15 bg-cream-50/5 px-4 py-3 text-cream-50 placeholder:text-cream-200/40 outline-none transition-colors focus:border-caramel-400"
                        />
                      </label>
                      <label className="block">
                        <span className="mb-2 block text-sm text-cream-200">Email</span>
                        <input
                          required
                          type="email"
                          placeholder="jane@email.com"
                          className="w-full rounded-xl border border-cream-50/15 bg-cream-50/5 px-4 py-3 text-cream-50 placeholder:text-cream-200/40 outline-none transition-colors focus:border-caramel-400"
                        />
                      </label>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="block">
                        <span className="mb-2 block text-sm text-cream-200">Date</span>
                        <input
                          required
                          type="date"
                          className="w-full rounded-xl border border-cream-50/15 bg-cream-50/5 px-4 py-3 text-cream-50 outline-none transition-colors focus:border-caramel-400 [color-scheme:dark]"
                        />
                      </label>
                      <label className="block">
                        <span className="mb-2 block text-sm text-cream-200">Guests</span>
                        <select
                          className="w-full rounded-xl border border-cream-50/15 bg-cream-50/5 px-4 py-3 text-cream-50 outline-none transition-colors focus:border-caramel-400"
                          defaultValue="2"
                        >
                          {[1, 2, 3, 4, 5, 6, '7+'].map((n) => (
                            <option key={n} value={n} className="text-espresso-900">
                              {n} {n === 1 ? 'guest' : 'guests'}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>
                    <label className="block">
                      <span className="mb-2 block text-sm text-cream-200">
                        Anything else? (optional)
                      </span>
                      <textarea
                        rows={3}
                        placeholder="Birthday, window seat, high chair..."
                        className="w-full rounded-xl border border-cream-50/15 bg-cream-50/5 px-4 py-3 text-cream-50 placeholder:text-cream-200/40 outline-none transition-colors focus:border-caramel-400"
                      />
                    </label>
                    <button
                      type="submit"
                      className="w-full rounded-full bg-caramel-400 py-4 font-medium text-espresso-900 transition-all duration-200 hover:bg-cream-50"
                    >
                      Request My Table
                    </button>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
