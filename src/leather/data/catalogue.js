// Legacy Elite Sports product catalogue.
// Every product photo comes from the Legacy Elite Sports PDF catalogue (public/img/products).
// Prices are intentionally not listed: customers request a quote or the price list.

export const CONTACT = {
  email: 'legacyelitesportsllc@gmail.com',
  phone: '+1 (610) 653-0340',
  phoneHref: 'tel:+16106530340',
};

const img = (code) => `img/products/${code}.jpg`;

export const COLLECTIONS = [
  {
    slug: 'race-suits',
    name: 'Leather Race Suits',
    short: 'Race suits',
    discipline: 'track',
    tagline: 'Protection · Performance · Style',
    intro:
      'One-piece leather race suits with CE certified armour, replaceable shoulder and knee sliders, stretch panels and a perforated ventilation system.',
    cover: img('LR-01'),
    features: ['CE certified armour', 'Shoulder & knee sliders', 'Stretch panels', 'Perforated ventilation', 'YKK zippers', 'Ergonomic race fit'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'],
  },
  {
    slug: 'race-jackets',
    name: 'Leather Race Jackets',
    short: 'Race jackets',
    discipline: 'track',
    tagline: 'Ultimate protection · Superior comfort · Race ready',
    intro:
      'Premium leather race jackets with shoulder armour, reinforced elbow protection, ventilation panels, heavy-duty YKK zippers and an adjustable waist.',
    cover: img('RJ-01'),
    features: ['Shoulder armour', 'Elbow protection', 'Ventilation panels', 'YKK zippers', 'Adjustable waist'],
    sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'],
  },
  {
    slug: 'biker-jackets',
    name: 'Leather Biker Jackets',
    short: 'Biker jackets',
    discipline: 'street',
    tagline: 'Ride in style · Protect in confidence',
    intro:
      'Café-racer biker jackets with quilted shoulders, zipper pockets, an adjustable waist, durable zippers and protective padding.',
    cover: img('BJ-02'),
    features: ['Quilted shoulders', 'Zipper pockets', 'Adjustable waist', 'Durable zippers', 'Premium leather', 'Protective padding'],
    sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'],
  },
  {
    slug: 'biker-vests',
    name: 'Leather Biker Vests',
    short: 'Biker vests',
    discipline: 'street',
    tagline: 'Classic look · Premium leather · Built for the ride',
    intro:
      'Premium leather biker vests with chest pockets, durable snaps, strong zippers and fine stitching. Cowhide, buffalo or distressed leather.',
    cover: img('BV-03'),
    features: ['Chest pockets', 'Durable snaps', 'Strong zippers', 'Fine stitching', 'Genuine leather'],
    sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'],
  },
  {
    slug: 'fashion-jackets',
    name: 'Leather Fashion Jackets',
    short: 'Fashion jackets',
    discipline: 'street',
    tagline: 'Classic · Bold · Timeless',
    intro:
      'Premium leather fashion jackets: real leather, real style. Premium collars, durable zippers, exquisite stitching and functional pockets.',
    cover: img('LE-002'),
    features: ['Premium collar', 'Durable zippers', 'Exquisite stitching', 'Functional pockets', 'All-season wear'],
    sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'],
  },
  {
    slug: 'motorcycle-gloves',
    name: 'Motorcycle Leather Gloves',
    short: 'Motorcycle gloves',
    discipline: 'gloves',
    tagline: 'Ride · Protect · Perform',
    intro:
      'Premium motorcycle leather gloves with hard knuckle guards, a reinforced palm, adjustable wrist closure, perforated panels and touchscreen fingertips.',
    cover: img('MG-01'),
    features: ['Hard knuckle guards', 'Reinforced palm', 'Wrist closure', 'Perforated panels', 'Touchscreen fingertips'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
  },
  {
    slug: 'fashion-gloves',
    name: 'Fashion Leather Gloves',
    short: 'Fashion gloves',
    discipline: 'gloves',
    tagline: 'Style · Comfort · Elegance',
    intro:
      'Premium leather gloves crafted for everyday style, with soft lining, precision stitching and cuff and button details.',
    cover: img('LE-02'),
    features: ['Genuine leather', 'Soft lining', 'Precision stitching', 'Cuff & button detail', 'All-season wear'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    slug: 'rider-gloves',
    name: 'Riders Leather Gloves',
    short: 'Rider gloves',
    discipline: 'gloves',
    tagline: 'Built for riders · Crafted for performance',
    intro:
      'Premium leather gloves for true riders, with carbon-fibre knuckle protection, reinforced palms, adjustable Velcro straps and breathable ventilation.',
    cover: img('PRO-03'),
    features: ['Carbon knuckle protection', 'Reinforced palm', 'Adjustable Velcro strap', 'Breathable ventilation'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    slug: 'textile-gloves',
    name: 'Textile Gloves',
    short: 'Textile gloves',
    discipline: 'gloves',
    tagline: 'Comfort · Flexibility · Performance',
    intro:
      'Premium textile gloves for every adventure, with breathable fabric, a flexible fit, durable stitching, touchscreen compatibility and an adjustable strap.',
    cover: img('GX-03'),
    features: ['Breathable fabric', 'Flexible fit', 'Durable stitching', 'Touchscreen compatible', 'Adjustable strap'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
];

const p = (code, collection, name, colors, desc, tags = []) => ({
  id: code.toLowerCase(),
  code,
  collection,
  name,
  colors,
  desc,
  tags,
  image: img(code),
  div: 'leather',
});

export const PRODUCTS = [
  // Race suits
  p('LR-01', 'race-suits', 'LR-01 Race Suit', ['Black', 'Red', 'White'], 'Our flagship one-piece suit in black, red and white, with CE armour and replaceable sliders.', ['Bestseller']),
  p('LR-02', 'race-suits', 'LR-02 Race Suit', ['Black', 'White'], 'A clean black and white one-piece race suit with stretch panels for full mobility.'),
  p('LR-03', 'race-suits', 'LR-03 Race Suit', ['Black', 'Fluorescent yellow'], 'High-visibility fluorescent yellow accents on a black one-piece race suit.'),
  p('LR-04', 'race-suits', 'LR-04 Race Suit', ['Black', 'Blue'], 'Black and blue one-piece race suit with knee sliders and a perforated torso.'),
  p('LR-05', 'race-suits', 'LR-05 Race Suit', ['Black', 'Red', 'White'], 'Aggressive red and white striping with full CE armour protection.'),
  p('LR-06', 'race-suits', 'LR-06 Race Suit', ['Black', 'White', 'Grey'], 'Monochrome black, white and grey race suit with a premium finish.'),
  p('LR-07', 'race-suits', 'LR-07 Race Suit', ['Blue', 'White', 'Black'], 'Bold blue race suit with white and black panels.', ['New']),
  p('LR-08', 'race-suits', 'LR-08 Race Suit', ['Red', 'Black', 'White'], 'Statement red race suit with black and white details.'),
  // Race jackets
  p('RJ-01', 'race-jackets', 'Race Jacket Black / Red', ['Black', 'Red'], 'Leather race jacket with shoulder armour and elbow protection.', ['Bestseller']),
  p('RJ-02', 'race-jackets', 'Race Jacket Black / White', ['Black', 'White'], 'Black and white leather race jacket with ventilation panels.'),
  p('RJ-03', 'race-jackets', 'Race Jacket Blue / Black', ['Blue', 'Black'], 'Blue and black leather race jacket with an adjustable waist.'),
  p('RJ-04', 'race-jackets', 'Race Jacket Black / Yellow', ['Black', 'Yellow'], 'High-visibility yellow accents on a black leather race jacket.'),
  // Biker jackets
  p('BJ-01', 'biker-jackets', 'Classic Black', ['Black'], 'Timeless, bold and versatile, with quilted shoulders and zipper pockets.'),
  p('BJ-02', 'biker-jackets', 'Premium Brown', ['Brown'], 'Rugged, classic and distinctive, in rich brown leather.', ['Bestseller']),
  p('BJ-03', 'biker-jackets', 'Distressed Brown', ['Distressed brown'], 'Vintage, tough and authentic, with a hand-distressed finish.'),
  p('BJ-04', 'biker-jackets', 'Black / White', ['Black', 'White'], 'Sporty, modern and built for performance, with white racing stripes.'),
  p('BJ-05', 'biker-jackets', 'Black / Red', ['Black', 'Red'], 'Aggressive, bold and race ready, with red racing stripes.'),
  p('BJ-06', 'biker-jackets', 'Olive Accents', ['Black', 'Olive'], 'Adventurous, stylish and functional, with olive quilted panels.', ['New']),
  // Vests
  p('BV-01', 'biker-vests', 'Style 01 · Classic Black', ['Black'], 'Premium leather biker vest with snap closure, chest pockets and side laces.'),
  p('BV-02', 'biker-vests', 'Style 02 · Brown Leather', ['Brown'], 'Classic biker vest with premium brown leather, snap front and adjustable side laces.'),
  p('BV-03', 'biker-vests', 'Style 03 · Distressed Leather', ['Distressed'], 'Rugged distressed leather biker vest with a vintage finish and classic design.', ['Bestseller']),
  p('BV-04', 'biker-vests', 'Style 04 · Multi Pocket Black', ['Black'], 'Functional design with multiple pockets and a zip and snap closure, perfect for long rides.'),
  p('BV-05', 'biker-vests', 'Style 05 · Zipper Brown', ['Brown'], 'Modern biker vest with a front zipper, plus chest and side pockets for utility.'),
  p('BV-06', 'biker-vests', 'Style 06 · Quilted Shoulder', ['Black'], 'Stylish biker vest with quilted shoulders, premium leather and a snap closure.'),
  // Fashion jackets
  p('LE-001', 'fashion-jackets', 'Classic Racer Jacket', ['Black', 'Brown', 'Tan', 'Vintage'], 'Genuine leather in a timeless style.'),
  p('LE-002', 'fashion-jackets', 'Vintage Distressed Jacket', ['Brown', 'Black', 'Tan'], 'Premium leather with a rugged look.', ['Bestseller']),
  p('LE-003', 'fashion-jackets', 'Bomber Leather Jacket', ['Black', 'Brown', 'Tan'], 'Genuine leather with a modern fit.'),
  p('LE-004', 'fashion-jackets', 'Shirt Collar Jacket', ['Tan', 'Brown', 'Black'], 'Premium leather with everyday elegance.'),
  p('LE-005', 'fashion-jackets', 'Moto Jacket', ['Black', 'Brown'], 'Genuine leather with a sporty edge.'),
  p('LE-006', 'fashion-jackets', 'Utility Jacket', ['Brown', 'Black'], 'Premium leather in a functional style.'),
  p('LE-007', 'fashion-jackets', 'Distressed Leather Jacket', ['Dark brown', 'Black'], 'Genuine leather with vintage appeal.'),
  p('LE-008', 'fashion-jackets', 'Hooded Leather Jacket', ['Black', 'Brown'], 'Premium leather in an urban style.', ['New']),
  p('LE-009', 'fashion-jackets', 'Minimalist Jacket', ['Tan', 'Brown', 'Black'], 'Genuine leather with a clean design.'),
  // Motorcycle gloves
  p('MG-01', 'motorcycle-gloves', 'Race Glove Black / Red', ['Black', 'Red'], 'Hard knuckle guards and a reinforced palm. Built for real riders.', ['Bestseller']),
  p('MG-02', 'motorcycle-gloves', 'Race Glove Black / White', ['Black', 'White'], 'Hard knuckle guards, perforated panels and touchscreen fingertips.'),
  p('MG-03', 'motorcycle-gloves', 'Race Glove Black / Blue', ['Black', 'Blue'], 'Reinforced palm and adjustable wrist closure, in black and blue.'),
  p('MG-04', 'motorcycle-gloves', 'Race Glove Black / Yellow', ['Black', 'Yellow'], 'High-visibility yellow race glove with hard knuckle protection.'),
  // Fashion gloves
  p('LE-01', 'fashion-gloves', 'LE-01 Classic Leather Gloves', ['Black', 'Brown', 'Tan'], 'Timeless style for everyday elegance.'),
  p('LE-02', 'fashion-gloves', 'LE-02 Perforated Leather Gloves', ['Brown', 'Black', 'Tan'], 'Breathable comfort with a classic look.', ['Bestseller']),
  p('LE-03', 'fashion-gloves', 'LE-03 Casual Leather Gloves', ['Tan', 'Brown', 'Black'], 'Stylish, comfortable and versatile.'),
  p('LE-04', 'fashion-gloves', 'LE-04 Burgundy Leather Gloves', ['Burgundy', 'Black', 'Tan'], 'A bold colour with a refined style.'),
  p('LE-05', 'fashion-gloves', 'LE-05 Two-Tone Leather Gloves', ['Black/tan', 'Black/brown'], 'A modern design with a premium feel.'),
  p('LE-06', 'fashion-gloves', 'LE-06 Formal Leather Gloves', ['Black', 'Brown', 'Tan'], 'Elegance for professional life.'),
  p('LE-07', 'fashion-gloves', 'LE-07 Lifestyle Leather Gloves', ['Brown', 'Black', 'Tan'], 'Everyday fashion with lasting quality.'),
  p('LE-08', 'fashion-gloves', 'LE-08 Sports Style Leather Gloves', ['Black/white', 'Black'], 'A sporty look with casual comfort.'),
  // Rider gloves
  p('PRO-01', 'rider-gloves', 'Rider PRO-01 Full Leather', ['Black'], 'Genuine cowhide leather, carbon-fibre knuckle protection, touchscreen compatible and an adjustable wrist strap.'),
  p('PRO-02', 'rider-gloves', 'Rider PRO-02 Sports', ['Black', 'Red'], 'Premium leather construction, hard knuckle protection, breathable mesh panels and a Velcro wrist closure.'),
  p('PRO-03', 'rider-gloves', 'Rider PRO-03 Touring', ['Brown'], '100% genuine leather, a reinforced palm and fingers, ventilation perforation and a comfortable fit for long rides.', ['Bestseller']),
  p('PRO-04', 'rider-gloves', 'Rider PRO-04 Urban', ['Black', 'Neon'], 'High-quality leather, flexible and lightweight, with touchscreen fingers and a secure Velcro strap.'),
  p('PRO-05', 'rider-gloves', 'Rider PRO-05 Winter', ['Black'], 'Insulated lining for warmth, water-resistant leather, knuckle protection and an adjustable wrist strap.'),
  p('PRO-06', 'rider-gloves', 'Rider PRO-06 Racing', ['Red', 'White', 'Black'], 'Premium race leather, dual knuckle protection, air vents for cooling. Flexible and durable.', ['New']),
  p('PRO-07', 'rider-gloves', 'Rider PRO-07 Classic', ['Brown'], 'Genuine leather in a vintage style, with soft inner lining. Perfect for daily use.'),
  p('PRO-08', 'rider-gloves', 'Rider PRO-08 Adventure', ['Beige', 'Black'], 'A rugged leather build with extra palm padding, a ventilation system and a long cuff for extra protection.'),
  // Textile gloves
  p('GX-01', 'textile-gloves', 'GX-01 Sports Textile Gloves', ['Black', 'Grey', 'Blue'], 'Breathable mesh fabric, flexible and lightweight, touchscreen compatible, with an adjustable Velcro strap.'),
  p('GX-02', 'textile-gloves', 'GX-02 Tactical Textile Gloves', ['Black', 'Red', 'Grey'], 'Durable fabric construction, a reinforced palm grip, knuckle protection and a Velcro wrist closure.'),
  p('GX-03', 'textile-gloves', 'GX-03 Outdoor Textile Gloves', ['Olive green', 'Black', 'Grey'], 'Lightweight and breathable, with an anti-slip palm grip and touchscreen-friendly fingertips.', ['Bestseller']),
  p('GX-04', 'textile-gloves', 'GX-04 All Weather Gloves', ['Blue', 'Black', 'Grey'], 'Windproof and water-resistant fabric with enhanced grip and a Velcro wrist closure.'),
  p('GX-05', 'textile-gloves', 'GX-05 Camo Textile Gloves', ['Camo', 'Grey', 'Black'], 'Camouflage design in breathable fabric, with a strong grip palm and an adjustable strap.'),
  p('GX-06', 'textile-gloves', 'GX-06 Ladies Textile Gloves', ['Pink', 'Black', 'Grey'], 'Soft, breathable fabric with a comfort fit, a non-slip palm and Velcro wrist closure.', ['New']),
  p('GX-07', 'textile-gloves', 'GX-07 High Visibility Gloves', ['Neon yellow', 'Black', 'Grey'], 'Bright visibility colours, breathable mesh, an anti-slip palm and an adjustable wrist strap.'),
  p('GX-08', 'textile-gloves', 'GX-08 Classic Textile Gloves', ['Black', 'Grey', 'Navy'], 'Premium fabric with a lightweight design, excellent grip and Velcro wrist closure.'),
];

export const COLOR_HEX = {
  Black: '#151515', Red: '#C8102E', White: '#F4F4F4', Blue: '#1F5FD1', Yellow: '#F2C300',
  'Fluorescent yellow': '#C9E000', Grey: '#8A8A8A', Brown: '#7A3E1D', 'Distressed brown': '#7B5A3C',
  Olive: '#5C6B2E', Distressed: '#6E5A45', Tan: '#B8763A', Vintage: '#5E4B3C', 'Dark brown': '#4A2E22',
  Burgundy: '#6E1423', 'Black/tan': '#B8763A', 'Black/brown': '#7A3E1D', 'Black/white': '#F4F4F4',
  Neon: '#C9E000', Beige: '#C8B48A', 'Olive green': '#5C6B2E', Camo: '#6B6B5E', Pink: '#E0407A',
  'Neon yellow': '#D4F000', Navy: '#1B2A4A',
};

export const getCollection = (slug) => COLLECTIONS.find((c) => c.slug === slug);
export const getProduct = (id) => PRODUCTS.find((p) => p.id === id);
export const productsIn = (slug) => PRODUCTS.filter((p) => p.collection === slug);
