export const images = {
  hero: 'https://images.pexels.com/photos/35518412/pexels-photo-35518412.jpeg?auto=compress&cs=tinysrgb&w=1920',
  interior: 'https://images.pexels.com/photos/2079452/pexels-photo-2079452.jpeg?auto=compress&cs=tinysrgb&w=1200',
  interior2: 'https://images.pexels.com/photos/15860802/pexels-photo-15860802.jpeg?auto=compress&cs=tinysrgb&w=1200',
  barista: 'https://images.pexels.com/photos/4927237/pexels-photo-4927237.jpeg?auto=compress&cs=tinysrgb&w=1200',
  barista2: 'https://images.pexels.com/photos/4353571/pexels-photo-4353571.jpeg?auto=compress&cs=tinysrgb&w=1200',
  pastries: 'https://images.pexels.com/photos/2245293/pexels-photo-2245293.jpeg?auto=compress&cs=tinysrgb&w=1200',
  pastries2: 'https://images.pexels.com/photos/7405059/pexels-photo-7405059.jpeg?auto=compress&cs=tinysrgb&w=1200',
  espresso: 'https://images.pexels.com/photos/287975/pexels-photo-287975.jpeg?auto=compress&cs=tinysrgb&w=1200',
  latte: 'https://images.pexels.com/photos/2128026/pexels-photo-2128026.jpeg?auto=compress&cs=tinysrgb&w=1200',
  cappuccino: 'https://images.pexels.com/photos/6747870/pexels-photo-6747870.jpeg?auto=compress&cs=tinysrgb&w=1200',
  mugStack: 'https://images.pexels.com/photos/10206600/pexels-photo-10206600.jpeg?auto=compress&cs=tinysrgb&w=1200',
  pour: 'https://images.pexels.com/photos/2036776/pexels-photo-2036776.jpeg?auto=compress&cs=tinysrgb&w=1200',
};

export type MenuItem = {
  name: string;
  description: string;
  price: string;
  tag?: string;
};

export const coffeeMenu: MenuItem[] = [
  { name: 'Signature BrewTon Latte', description: 'Double espresso, silk-steamed milk, house caramel drizzle.', price: '$4.80', tag: 'House favourite' },
  { name: 'Classic Espresso', description: 'Single-origin beans, pulled slow for a rich golden crema.', price: '$3.20' },
  { name: 'Velvet Cappuccino', description: 'Perfectly balanced shots under a cloud of microfoam.', price: '$4.20' },
  { name: 'Cold Brew Tonic', description: '18-hour cold brew over ice with a bright citrus twist.', price: '$5.00', tag: 'Summer pick' },
  { name: 'Mocha Noir', description: 'Dark chocolate, espresso and steamed milk, dusted with cocoa.', price: '$4.90' },
  { name: 'Honey Oat Flat White', description: 'Oat milk, wildflower honey and a double ristretto shot.', price: '$5.20' },
];

export const foodMenu: MenuItem[] = [
  { name: 'Butter Croissant', description: 'Baked fresh every morning, flaky and golden.', price: '$3.50' },
  { name: 'Almond Danish', description: 'Twice-baked with frangipane and toasted almonds.', price: '$4.30' },
  { name: 'Avocado Sourdough Toast', description: 'Smashed avocado, chilli flakes, feta on house sourdough.', price: '$8.90', tag: 'Best seller' },
  { name: 'Banana Walnut Bread', description: 'Toasted, served with salted espresso butter.', price: '$4.10' },
  { name: 'Club Sandwich', description: 'Roast chicken, smoked bacon, tomato and herb aioli.', price: '$9.50' },
  { name: 'Berry Cheesecake', description: 'Creamy baked cheesecake with a seasonal berry compote.', price: '$5.60' },
];

export const reviews = [
  {
    text: 'The flat white here ruined every other coffee for me. Warm staff, gorgeous space, and the pastries sell out by noon for a reason.',
    name: 'Sarah M.',
    detail: 'Regular since 2019',
  },
  {
    text: 'Best laptop-friendly cafe in town. Fast wifi, big wooden tables, and they never rush you. The cold brew tonic is a must-try.',
    name: 'Daniel K.',
    detail: 'Works here most weekdays',
  },
  {
    text: 'We had our book club meeting at BrewTon and the team set up a corner for us without us even asking. That kind of care keeps us coming back.',
    name: 'Priya R.',
    detail: 'Book club host',
  },
];

export const galleryImages = [
  { src: images.barista, alt: 'Barista pouring latte art' },
  { src: images.pastries, alt: 'Fresh pastries on marble counter' },
  { src: images.interior, alt: 'Cafe reading corner with bookshelves' },
  { src: images.latte, alt: 'Latte art in a warm cup' },
  { src: images.pour, alt: 'Milk pouring into coffee' },
  { src: images.interior2, alt: 'Sunlit modern cafe interior' },
];

export const business = {
  name: 'BrewTon',
  tagline: 'Where every cup feels like home',
  address: '12 Riverside Lane, Your Town',
  phone: '(555) 012-3456',
  email: 'hello@brewton.cafe',
  hours: [
    { days: 'Monday – Friday', time: '7:30 AM – 7:00 PM' },
    { days: 'Saturday', time: '8:00 AM – 8:00 PM' },
    { days: 'Sunday', time: '8:00 AM – 5:00 PM' },
  ],
};
