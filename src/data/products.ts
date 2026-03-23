// products.ts - Sample modern electronics product data with categories

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
  isNew?: boolean;
  rating?: number;
  reviews?: number;
}

export const categories = ['All', 'Phones', 'Laptops', 'Audio', 'Wearables', 'Gaming', 'Cameras', 'Tablets', 'Smart Home'];

const products: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    price: 1199,
    image: 'https://picsum.photos/seed/iphone15promax/500/500',
    description:
      'Forged in titanium and featuring the groundbreaking A17 Pro chip, a customizable Action button, and the most powerful iPhone camera system ever.',
    category: 'Phones',
    isNew: true,
    rating: 4.9,
    reviews: 1245,
  },
  {
    id: '2',
    name: 'Samsung Galaxy S24 Ultra',
    price: 1299,
    image: 'https://picsum.photos/seed/s24ultra/500/500',
    description:
      'Galaxy AI is here. Welcome to the era of mobile AI. With Galaxy S24 Ultra in your hands, you can unleash whole new levels of creativity, productivity and possibility.',
    category: 'Phones',
    isNew: true,
    rating: 4.8,
    reviews: 832,
  },
  {
    id: '3',
    name: 'MacBook Pro 16" M3 Max',
    price: 3499,
    image: 'https://picsum.photos/seed/macbookm3/500/500',
    description:
      'Mind-blowing. Head-turning. The 16-inch MacBook Pro blasts forward with M3 Max, an insanely advanced chip that brings mind-bending performance.',
    category: 'Laptops',
    rating: 4.9,
    reviews: 456,
  },
  {
    id: '4',
    name: 'Dell XPS 15',
    price: 1899,
    image: 'https://picsum.photos/seed/dellxps/500/500',
    description:
      'Stunning 15.6" OLED display and 13th Gen Intel Core processors make the XPS 15 the perfect balance of power and portability for creators.',
    category: 'Laptops',
    rating: 4.6,
    reviews: 620,
  },
  {
    id: '5',
    name: 'Sony WH-1000XM5',
    price: 398,
    image: 'https://picsum.photos/seed/sonyxm5/500/500',
    description:
      'Industry-leading noise cancellation. Two processors control 8 microphones for unprecedented noise cancellation and exceptional call quality.',
    category: 'Audio',
    rating: 4.8,
    reviews: 2150,
  },
  {
    id: '6',
    name: 'AirPods Pro (2nd Gen)',
    price: 249,
    image: 'https://picsum.photos/seed/airpodspro2/500/500',
    description:
      'Rich, high-quality audio and voice with up to 2x more Active Noise Cancellation. Now with USB-C and lossless audio support.',
    category: 'Audio',
    isNew: true,
    rating: 4.7,
    reviews: 3200,
  },
  {
    id: '7',
    name: 'Apple Watch Ultra 2',
    price: 799,
    image: 'https://picsum.photos/seed/watchultra2/500/500',
    description:
      'The most rugged and capable Apple Watch. Designed for outdoor adventures and supercharged workouts with a lightweight titanium case.',
    category: 'Wearables',
    rating: 4.8,
    reviews: 950,
  },
  {
    id: '8',
    name: 'Garmin Fenix 7 Pro',
    price: 799,
    image: 'https://picsum.photos/seed/garminfenix/500/500',
    description:
      'Premium multisport GPS smartwatch with solar charging, advanced performance metrics, and built-in LED flashlight.',
    category: 'Wearables',
    rating: 4.7,
    reviews: 420,
  },
  {
    id: '9',
    name: 'PlayStation 5 Slim',
    price: 499,
    image: 'https://picsum.photos/seed/ps5slim/500/500',
    description:
      'Experience lightning-fast loading, deeper immersion with haptic feedback, adaptive triggers, and 3D Audio, in a slimmer console design.',
    category: 'Gaming',
    isNew: true,
    rating: 4.9,
    reviews: 5800,
  },
  {
    id: '10',
    name: 'Steam Deck OLED',
    price: 549,
    image: 'https://picsum.photos/seed/steamdeck/500/500',
    description:
      'The most powerful, full-featured gaming handheld in the world. Now with an HDR OLED display, longer battery life, and faster downloads.',
    category: 'Gaming',
    rating: 4.9,
  },
  {
    id: '11',
    name: 'Sony A7 IV',
    price: 2499,
    image: 'https://picsum.photos/seed/sonya7iv/500/500',
    description: 'The Sony Alpha 7 IV sets the bar for full-frame cameras, featuring a true 33MP sensor, incredible autofocus, and 4K 60p video capabilities.',
    category: 'Cameras',
    isNew: true,
    rating: 4.9,
    reviews: 845,
  },
  {
    id: '12',
    name: 'Canon EOS R5',
    price: 3899,
    image: 'https://picsum.photos/seed/canonr5/500/500',
    description: 'Power through any shoot with the 45MP full-frame CMOS sensor, 8K video, and lightning-fast autofocus that redefines professional photography.',
    category: 'Cameras',
    rating: 4.8,
    reviews: 620,
  },
  {
    id: '13',
    name: 'iPad Pro M4 13-inch',
    price: 1299,
    image: 'https://picsum.photos/seed/ipadprom4/500/500',
    description: 'Outrageously thin and impossibly powerful with the all-new M4 chip. Features the breakthrough Ultra Retina XDR display.',
    category: 'Tablets',
    isNew: true,
    rating: 4.9,
    reviews: 1540,
  },
  {
    id: '14',
    name: 'Samsung Galaxy Tab S9 Ultra',
    price: 1199,
    image: 'https://picsum.photos/seed/tabs9ultra/500/500',
    description: 'Unleash your creativity on the massive 14.6" Dynamic AMOLED 2X display. Water and dust resistant with S-Pen included.',
    category: 'Tablets',
    rating: 4.8,
    reviews: 890,
  },
  {
    id: '15',
    name: 'Amazon Echo Dot (5th Gen)',
    price: 49,
    image: 'https://picsum.photos/seed/echodot5/500/500',
    description: 'Our best sounding Echo Dot yet. Enjoy an improved audio experience and keep your smart home connected seamlessly.',
    category: 'Smart Home',
    rating: 4.6,
    reviews: 12500,
  },
  {
    id: '16',
    name: 'Google Nest Hub Max',
    price: 229,
    image: 'https://picsum.photos/seed/nesthubmax/500/500',
    description: 'Control your smart home, make video calls, and keep an eye on things with the built-in Nest Cam. Features a 10-inch HD screen.',
    category: 'Smart Home',
    rating: 4.7,
    reviews: 950,
  },
  {
    id: '17',
    name: 'Nintendo Switch OLED',
    price: 349,
    image: 'https://picsum.photos/seed/switcholed/500/500',
    description: 'Feast your eyes on vivid colors and crisp contrast when you play on-the-go. See the difference the vibrant OLED screen makes.',
    category: 'Gaming',
    rating: 4.9,
    reviews: 8400,
  },
  {
    id: '18',
    name: 'MacBook Air 15" M3',
    price: 1299,
    image: 'https://picsum.photos/seed/macbookairm3/500/500',
    description: 'Lean. Mean. M3 machine. The 15-inch MacBook Air gives you more room to work and play, supported by the superfast M3 chip.',
    category: 'Laptops',
    isNew: true,
    rating: 4.8,
    reviews: 640,
  },
  {
    id: '19',
    name: 'Google Pixel 8 Pro',
    price: 999,
    image: 'https://picsum.photos/seed/pixel8pro/500/500',
    description: 'Meet Pixel 8 Pro. Featuring the all-new Tensor G3 chip, advanced AI features, and the best Pixel camera yet for pro-level photos.',
    category: 'Phones',
    rating: 4.7,
    reviews: 1100,
  },
  {
    id: '20',
    name: 'Bose QuietComfort Ultra',
    price: 429,
    image: 'https://picsum.photos/seed/boseqcultra/500/500',
    description: 'Breakthrough spatial audio for more immersive listening that makes your music feel more real than ever before—no matter the content or source.',
    category: 'Audio',
    isNew: true,
    rating: 4.8,
    reviews: 875,
  }
];

export default products;
