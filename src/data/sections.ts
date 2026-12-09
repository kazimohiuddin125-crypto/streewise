export type CategoryTile = {
  id: string;
  title: string;
  count: number;
  image: string;
  categoryLabel: 'Tops' | 'Outerwear' | 'Bottoms' | 'All';
};

export const categoryTiles: CategoryTile[] = [
  {
    id: 'dropshoulder',
    title: 'Dropshoulder',
    count: 12,
    image: 'https://images.pexels.com/photos/12204428/pexels-photo-12204428.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
    categoryLabel: 'Tops',
  },
  {
    id: 'oversized',
    title: 'Oversized',
    count: 9,
    image: 'https://images.pexels.com/photos/8960117/pexels-photo-8960117.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
    categoryLabel: 'Tops',
  },
  {
    id: 'outerwear',
    title: 'Outerwear',
    count: 14,
    image: 'https://images.pexels.com/photos/17459731/pexels-photo-17459731.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
    categoryLabel: 'Outerwear',
  },
  {
    id: 'trousers',
    title: 'Trousers',
    count: 10,
    image: 'https://images.pexels.com/photos/7393316/pexels-photo-7393316.jpeg?auto=compress&cs=tinysrgb&h=900&w=720',
    categoryLabel: 'Bottoms',
  },
];

export type HeroLook = {
  id: number;
  productRef: number;
  image: string;
};

export const heroLooks: HeroLook[] = [
  {
    id: 1,
    productRef: 1,
    image: 'https://images.pexels.com/photos/17459731/pexels-photo-17459731.jpeg?auto=compress&cs=tinysrgb&h=1100&w=880',
  },
  {
    id: 2,
    productRef: 4,
    image: 'https://images.pexels.com/photos/10326143/pexels-photo-10326143.jpeg?auto=compress&cs=tinysrgb&h=1100&w=880',
  },
  {
    id: 3,
    productRef: 8,
    image: 'https://images.pexels.com/photos/8960117/pexels-photo-8960117.jpeg?auto=compress&cs=tinysrgb&h=1100&w=880',
  },
  {
    id: 4,
    productRef: 5,
    image: 'https://images.pexels.com/photos/3965575/pexels-photo-3965575.jpeg?auto=compress&cs=tinysrgb&h=1100&w=880',
  },
  {
    id: 5,
    productRef: 7,
    image: 'https://images.pexels.com/photos/12204428/pexels-photo-12204428.jpeg?auto=compress&cs=tinysrgb&h=1100&w=880',
  },
];

export type TrustItem = {
  id: string;
  icon: 'quality' | 'payment' | 'shipping' | 'returns';
  title: string;
  copy: string;
};

export const trustItems: TrustItem[] = [
  { id: 'quality', icon: 'quality', title: 'Premium quality', copy: 'Considered fabrics, honest construction, made to last beyond seasons.' },
  { id: 'payment', icon: 'payment', title: 'Secure payment', copy: 'Checkout protected end to end, with the payment methods you already use.' },
  { id: 'shipping', icon: 'shipping', title: 'Free shipping', copy: 'Complimentary worldwide shipping on all orders over $150.' },
  { id: 'returns', icon: 'returns', title: 'Easy returns', copy: 'Thirty days to change your mind, with a simple prepaid label.' },
];

export type LookHotspot = {
  id: number;
  x: number;
  y: number;
  productRef: number;
};

export const lookHotspots: LookHotspot[] = [
  { id: 1, x: 32, y: 38, productRef: 1 },
  { id: 2, x: 62, y: 55, productRef: 3 },
  { id: 3, x: 47, y: 78, productRef: 9 },
];

export const shopTheLookImage = 'https://images.pexels.com/photos/18299870/pexels-photo-18299870.jpeg?auto=compress&cs=tinysrgb&h=1100&w=880';

export type BrandFact = {
  id: string;
  value: number;
  suffix: string;
  label: string;
};

export const brandFacts: BrandFact[] = [
  { id: 'pieces', value: 120, suffix: '+', label: 'Pieces in rotation' },
  { id: 'cities', value: 40, suffix: '+', label: 'Cities we ship to' },
  { id: 'days', value: 30, suffix: '', label: 'Day no-questions returns' },
];

export const brandStoryImage = 'https://images.pexels.com/photos/16282685/pexels-photo-16282685.jpeg?auto=compress&cs=tinysrgb&h=1100&w=880';

export const editorialBannerImage = 'https://images.pexels.com/photos/37783266/pexels-photo-37783266.jpeg?auto=compress&cs=tinysrgb&h=1300&w=1600';

export type SampleReview = {
  id: number;
  quote: string;
  context: string;
  rating: number;
};

export const sampleReviews: SampleReview[] = [
  {
    id: 1,
    quote: 'Sample review — replace with a real customer note. The fit is true to size and the fabric feels heavier than expected, in the best way.',
    context: 'Placeholder copy · Arc Shell Jacket',
    rating: 5,
  },
  {
    id: 2,
    quote: 'Sample review — this slot is reserved for verified buyer feedback. Delivery to Dhaka took four days and the packaging was faultless.',
    context: 'Placeholder copy · Studio Heavy Tee',
    rating: 5,
  },
  {
    id: 3,
    quote: 'Sample review — a stand-in for your first real review. Sizing advice from the team was spot on and the return process was simple.',
    context: 'Placeholder copy · Uniform Cargo',
    rating: 4,
  },
];

export const instagramImages: string[] = [
  'https://images.pexels.com/photos/596886/pexels-photo-596886.jpeg?auto=compress&cs=tinysrgb&h=600&w=600',
  'https://images.pexels.com/photos/18299870/pexels-photo-18299870.jpeg?auto=compress&cs=tinysrgb&h=600&w=600',
  'https://images.pexels.com/photos/15661618/pexels-photo-15661618.jpeg?auto=compress&cs=tinysrgb&h=600&w=600',
  'https://images.pexels.com/photos/9616745/pexels-photo-9616745.png?auto=compress&cs=tinysrgb&h=600&w=600',
  'https://images.pexels.com/photos/16453876/pexels-photo-16453876.jpeg?auto=compress&cs=tinysrgb&h=600&w=600',
  'https://images.pexels.com/photos/2897532/pexels-photo-2897532.jpeg?auto=compress&cs=tinysrgb&h=600&w=600',
];

export const marqueeLines = [
  'Modern everyday essentials',
  'Designed in Dhaka',
  'Shipping worldwide',
];
