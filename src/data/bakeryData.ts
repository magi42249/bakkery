export type CakeCategory = 'birthday' | 'wedding' | 'custom';

export interface CakeItem {
  id: string;
  name: string;
  category: CakeCategory;
  price: number;
  weight: string;
  description: string;
  image: string;
  imagePosition?: string;
}

export interface ChefMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  image: string;
  imagePosition?: string;
  instagram: string;
  email: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  quote: string;
  orderType: string;
  rating: number;
}

export interface CartItem {
  item: CakeItem;
  quantity: number;
}

export const BAKERY_IMAGES = {
  hero: '/src/assets/images/hero_cherry_cupcakes_1797955243711.jpg',
  about: '/src/assets/images/about_cookies_cake_1797955244225.jpg',
  wedding: '/src/assets/images/menu_wedding_cake_1797955243694.jpg',
  chefRajesh: '/src/assets/images/chef_head_baker_1797955245524.jpg',
  chefRohan: '/src/assets/images/chef_cake_designer_1797955243467.jpg',
  chefMeera: '/src/assets/images/chef_pastry_chef_1797955246558.jpg',
} as const;

export const SHOP_CONTACT = {
  brandName: 'CakeZone',
  tagline: 'Fresh Artisan Cakes Baked Daily',
  email: 'orders@cakezone.in',
  phone: '+91 98400 24680',
  address: '18 Cathedral Road, Teynampet, Chennai 600086',
  hours: 'Daily: 8:00 AM – 10:00 PM',
  freeDeliveryAbove: 1500,
};

export const BAKERY_STATS = [
  { id: 'experience', label: 'Years Experience', value: '18+' },
  { id: 'bakers', label: 'Master Bakers', value: '24' },
  { id: 'orders', label: 'Cakes Delivered', value: '8,450+' },
  { id: 'clients', label: 'Happy Clients', value: '4,920+' },
];

export const MENU_ITEMS: CakeItem[] = [
  // Birthday Cakes
  {
    id: 'bd-1',
    name: 'Belgian Chocolate Truffle',
    category: 'birthday',
    price: 950,
    weight: '1 kg',
    description: 'Three layers of moist Dutch cocoa sponge wrapped in silky 70% dark chocolate ganache.',
    image: BAKERY_IMAGES.about,
    imagePosition: 'object-center',
  },
  {
    id: 'bd-2',
    name: 'Cookies & Cream Crunch',
    category: 'birthday',
    price: 890,
    weight: '1 kg',
    description: 'Crushed dark chocolate biscuit crumbs folded into whipped vanilla bean mascarpone cream.',
    image: BAKERY_IMAGES.about,
    imagePosition: 'object-left',
  },
  {
    id: 'bd-3',
    name: 'Black Forest Cherry Reserve',
    category: 'birthday',
    price: 1050,
    weight: '1 kg',
    description: 'Classic chocolate sponge steeped in cherry compote, vanilla chantilly, and chocolate curls.',
    image: BAKERY_IMAGES.hero,
    imagePosition: 'object-right',
  },
  {
    id: 'bd-4',
    name: 'Salted Caramel Hazelnut',
    category: 'birthday',
    price: 1180,
    weight: '1 kg',
    description: 'Roasted Piedmont hazelnuts layered with house-made sea salt caramel and milk fudge.',
    image: BAKERY_IMAGES.about,
    imagePosition: 'object-right',
  },
  {
    id: 'bd-5',
    name: 'Red Velvet Cream Cheese',
    category: 'birthday',
    price: 980,
    weight: '1 kg',
    description: 'Velvety crimson cocoa crumb balanced with tangy whipped cream cheese frosting.',
    image: BAKERY_IMAGES.hero,
    imagePosition: 'object-[70%_35%]',
  },
  {
    id: 'bd-6',
    name: 'Espresso Mocha Gateau',
    category: 'birthday',
    price: 1120,
    weight: '1 kg',
    description: 'Chikmagalur single-origin coffee soak layered with whipped dark chocolate buttercream.',
    image: BAKERY_IMAGES.about,
    imagePosition: 'object-[30%_60%]',
  },

  // Wedding Cakes
  {
    id: 'wd-1',
    name: 'Ivory Rose Two-Tier Classic',
    category: 'wedding',
    price: 4800,
    weight: '3 kg · 2 Tiers',
    description: 'Vanilla almond sponge with Swiss meringue buttercream, fresh ivory roses, and gold leaf.',
    image: BAKERY_IMAGES.wedding,
    imagePosition: 'object-center',
  },
  {
    id: 'wd-2',
    name: 'Champagne Berry Tiered',
    category: 'wedding',
    price: 6200,
    weight: '4 kg · 3 Tiers',
    description: 'Delicate elderflower sponge layered with raspberry coulis and silky mascarpone cream.',
    image: BAKERY_IMAGES.wedding,
    imagePosition: 'object-[50%_20%]',
  },
  {
    id: 'wd-3',
    name: 'Royal Pistachio Cardamom',
    category: 'wedding',
    price: 5400,
    weight: '3 kg · 2 Tiers',
    description: 'Roasted Iranian pistachio layers infused with green cardamom and rosewater buttercream.',
    image: BAKERY_IMAGES.wedding,
    imagePosition: 'object-[50%_75%]',
  },
  {
    id: 'wd-4',
    name: 'Belgian White Velvet Tier',
    category: 'wedding',
    price: 5900,
    weight: '4 kg · 2 Tiers',
    description: 'Rich white chocolate ganache dressed in hand-troweled satin ivory frosting.',
    image: BAKERY_IMAGES.wedding,
    imagePosition: 'object-left',
  },
  {
    id: 'wd-5',
    name: 'Dark Chocolate Reception',
    category: 'wedding',
    price: 5200,
    weight: '3.5 kg · 2 Tiers',
    description: 'Decadent espresso dark sponge contrasted with pearl-white buttercream and floral stems.',
    image: BAKERY_IMAGES.about,
    imagePosition: 'object-center',
  },
  {
    id: 'wd-6',
    name: 'Grand Celebration Three-Tier',
    category: 'wedding',
    price: 8900,
    weight: '6 kg · 3 Tiers',
    description: 'Custom flavor pairing across three tiers finished with edible 24k gold accents.',
    image: BAKERY_IMAGES.wedding,
    imagePosition: 'object-right',
  },

  // Custom & Cupcake Boxes
  {
    id: 'cs-1',
    name: 'Cherry Swirl Cupcake Box',
    category: 'custom',
    price: 680,
    weight: 'Box of 6',
    description: 'Dark chocolate cupcakes crowned with vanilla bean swirl, chocolate shavings, and glossy cherry.',
    image: BAKERY_IMAGES.hero,
    imagePosition: 'object-[75%_40%]',
  },
  {
    id: 'cs-2',
    name: 'Artisan Celebration Combo',
    category: 'custom',
    price: 1450,
    weight: '1 kg + 6 Cupcakes',
    description: 'Our signature Cookies & Cream cake paired with 6 freshly piped Cherry Swirl cupcakes.',
    image: BAKERY_IMAGES.hero,
    imagePosition: 'object-[65%_50%]',
  },
  {
    id: 'cs-3',
    name: 'Assorted Truffle Pastry Box',
    category: 'custom',
    price: 760,
    weight: 'Box of 6 Slices',
    description: 'Chef selection of truffle, cookies crunch, mocha, and berry chantilly slices.',
    image: BAKERY_IMAGES.about,
    imagePosition: 'object-[50%_55%]',
  },
  {
    id: 'cs-4',
    name: 'Eggless Chocolate Photo Cake',
    category: 'custom',
    price: 1290,
    weight: '1 kg · Eggless',
    description: '100% eggless rich sponge printed with edible sugar sheet artwork and piped borders.',
    image: BAKERY_IMAGES.about,
    imagePosition: 'object-[35%_40%]',
  },
  {
    id: 'cs-5',
    name: 'Mini Tiered Milestone Cake',
    category: 'custom',
    price: 2450,
    weight: '1.5 kg · 2 Tiers',
    description: 'Intimate celebration cake tailored to your theme colors, floral finish, and message.',
    image: BAKERY_IMAGES.wedding,
    imagePosition: 'object-[50%_35%]',
  },
  {
    id: 'cs-6',
    name: 'Midnight Cravings Brownie Box',
    category: 'custom',
    price: 590,
    weight: 'Box of 8',
    description: 'Crackle-top walnut and double dark chocolate fudge brownies baked every afternoon.',
    image: BAKERY_IMAGES.hero,
    imagePosition: 'object-[80%_65%]',
  },
];

export const COMBO_ITEM: CakeItem = MENU_ITEMS[13]; // Artisan Celebration Combo

export const SERVICE_CARDS = [
  {
    id: 'birthday',
    title: 'Birthday Cakes',
    description:
      'From rich chocolate truffle to fluffy vanilla bean sponges, baked fresh every morning for unforgettable birthdays.',
    targetCategory: 'birthday' as CakeCategory,
  },
  {
    id: 'wedding',
    title: 'Wedding Cakes',
    description:
      'Bespoke multi-tier masterpieces crafted with Swiss meringue buttercream, sugar florals, and private tasting consultations.',
    targetCategory: 'wedding' as CakeCategory,
  },
  {
    id: 'custom',
    title: 'Custom Orders',
    description:
      'Share your occasion theme, preferred eggless or classic recipe, and flavors—our chefs design it exclusively for you.',
    targetCategory: 'custom' as CakeCategory,
  },
];

export const MASTER_CHEFS: ChefMember[] = [
  {
    id: 'chef-1',
    name: 'Rajesh Kumar',
    role: 'Head Pastry Chef',
    specialty: 'Belgian Ganache & European Tortes',
    experience: '18 years experience',
    image: BAKERY_IMAGES.chefRajesh,
    imagePosition: 'object-top',
    instagram: '#chefs',
    email: 'rajesh@cakezone.in',
  },
  {
    id: 'chef-2',
    name: 'Rohan Iyer',
    role: 'Artisan Cake Designer',
    specialty: 'Tiered Wedding Sculptures & Sugar Art',
    experience: '11 years experience',
    image: BAKERY_IMAGES.chefRohan,
    imagePosition: 'object-top',
    instagram: '#chefs',
    email: 'rohan@cakezone.in',
  },
  {
    id: 'chef-3',
    name: 'Meera Nair',
    role: 'Senior Patissier',
    specialty: 'Choux Pastries, Fruit Tarts & Eggless Bakes',
    experience: '15 years experience',
    image: BAKERY_IMAGES.chefMeera,
    imagePosition: 'object-top',
    instagram: '#chefs',
    email: 'meera@cakezone.in',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Ananya Krishnan',
    role: 'Bride & Event Host',
    location: 'Adyar, Chennai',
    orderType: '3-Tier Wedding Cake',
    rating: 5,
    quote:
      'Our ivory rose wedding cake looked breathtaking and tasted even better. Every guest asked where we ordered it from, and delivery arrived chilled right on time.',
  },
  {
    id: 't-2',
    name: 'Suresh Balasubramanian',
    role: 'Software Architect',
    location: 'Velachery, Chennai',
    orderType: 'Cookies & Cream Cake',
    rating: 5,
    quote:
      'Ordered the Cookies & Cream cake for my daughter’s 7th birthday. The sponge was unbelievably soft, not overly sweet, and the chocolate crumble finish was spotless.',
  },
  {
    id: 't-3',
    name: 'Divya Natarajan',
    role: 'Boutique Founder',
    location: 'Nungambakkam, Chennai',
    orderType: 'Artisan Celebration Combo',
    rating: 5,
    quote:
      'The Celebration Combo Box saved our office launch party. Fresh cherry cupcakes and a rich truffle cake packed neatly—definitely our go-to bakery now.',
  },
  {
    id: 't-4',
    name: 'Vikramaditya Rao',
    role: 'Hospitality Manager',
    location: 'Besant Nagar, Chennai',
    orderType: 'Eggless Photo Cake',
    rating: 5,
    quote:
      'It is rare to find an eggless cake with this much depth and moistness. Chef Meera nailed the texture and our family loved every single slice.',
  },
];

export const STORY_CHAPTERS = [
  {
    id: 'bake',
    step: '01',
    title: 'Small-Batch Morning Bakes',
    subtitle: '5:00 AM · Every Single Day',
    description:
      'We start before sunrise using cultured butter, single-origin dark cocoa, and farm-fresh eggs—or our signature eggless yogurt-butter recipe.',
    image: BAKERY_IMAGES.about,
  },
  {
    id: 'craft',
    step: '02',
    title: 'Hand-Piped Ganache & Florals',
    subtitle: 'Artisan Finishing Studio',
    description:
      'Every celebration cake and tiered wedding piece is hand-troweled, chilled to set sharp edges, and finished with fresh flowers, curls, or gold leaf.',
    image: BAKERY_IMAGES.wedding,
  },
  {
    id: 'serve',
    step: '03',
    title: 'Chilled Doorstep Delivery',
    subtitle: 'Fresh to Your Celebration Table',
    description:
      'Packed in temperature-controlled boxes so every frosting swirl, glossy cherry, and crisp chocolate shaving arrives photo-ready.',
    image: BAKERY_IMAGES.hero,
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
