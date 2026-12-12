import { images, galleryImages } from '@/data/content';
import { Reveal } from '@/components/Navbar';

export default function Gallery() {
  return (
    <section id="gallery" className="bg-cream-100 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-caramel-500">
            Gallery
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold text-espresso-900 lg:text-5xl">
            Little moments, every single day
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          <Reveal className="col-span-2 row-span-2">
            <img
              src={galleryImages[0].src}
              alt={galleryImages[0].alt}
              className="group h-full w-full rounded-2xl object-cover shadow-md transition-transform duration-500 hover:scale-[1.02]"
            />
          </Reveal>
          {galleryImages.slice(1).map((image, i) => (
            <Reveal key={image.src} delay={i * 70}>
              <img
                src={image.src}
                alt={image.alt}
                className="aspect-square w-full rounded-2xl object-cover shadow-md transition-transform duration-500 hover:scale-[1.03]"
              />
            </Reveal>
          ))}
          <Reveal delay={350} className="col-span-2 hidden md:block">
            <div className="relative h-full w-full overflow-hidden rounded-2xl shadow-md">
              <img
                src={images.pastries2}
                alt="Bakery display case"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-espresso-900/70 to-transparent p-6">
                <p className="font-display text-xl text-cream-50">
                  Fresh bakes, out of the oven at 7 AM
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
