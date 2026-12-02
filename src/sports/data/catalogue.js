// Legacy Elite Sports: Sportswear & Teamwear catalogue.
// Every product photo comes from the Legacy Elite Sports sportswear PDF catalogue (public/img/products).
// Prices are intentionally not listed: customers request a quote or the price list.
// All styles are available in any colour and size; the colours listed are the ones shown in the catalogue.

export const CONTACT = {
  email: 'legacyelitesportsllc@gmail.com',
  phone: '+1 (610) 653-0340',
  phoneHref: 'tel:+16106530340',
};

const img = (code) => `img/products/${code}.jpg`;

const APPAREL_SIZES = ['YS', 'YM', 'YL', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL'];
const KIT_CUSTOM = ['Team logo', 'Player name', 'Number', 'Sponsor logo'];

export const COLLECTIONS = [
  {
    slug: 'soccer-uniforms',
    name: 'Soccer Uniforms',
    short: 'Soccer uniforms',
    sport: 'soccer',
    tagline: 'Premium quality · Premium performance',
    intro:
      'Fully sublimated soccer kits (shirt and shorts) in 100% premium polyester, with moisture-wicking, quick-dry fabric that stays light and breathable for the full 90.',
    cover: img('SU-007'),
    features: ['100% premium polyester', 'Moisture wicking fabric', 'High-performance fabric', 'Sublimated design', 'Lightweight & breathable', 'Quick dry technology'],
    customization: KIT_CUSTOM,
    sizes: APPAREL_SIZES,
  },
  {
    slug: 'basketball-uniforms',
    name: 'Basketball Uniforms',
    short: 'Basketball uniforms',
    sport: 'basketball',
    tagline: 'Built for the court',
    intro:
      'Sublimated basketball jerseys and shorts in premium polyester, polyester mesh or interlock polyester. Moisture wicking, quick dry and made to stand out on game day.',
    cover: img('BB-001'),
    features: ['Polyester / mesh / interlock', 'Moisture wicking fabric', 'Sublimated design', 'Lightweight & breathable', 'Quick dry technology'],
    customization: KIT_CUSTOM,
    sizes: APPAREL_SIZES,
  },
  {
    slug: 'american-football-uniforms',
    name: 'American Football Uniforms',
    short: 'Football uniforms',
    sport: 'football',
    tagline: 'Championship look · Game-day toughness',
    intro:
      'Complete American football uniforms in performance double knit and 4-way stretch polyester, with reinforced stitching and sublimated designs.',
    cover: img('AFU-001'),
    features: ['Performance double knit', '4-way stretch polyester', 'Moisture wicking fabric', 'Sublimated design', 'Reinforced stitching', 'Quick dry technology'],
    customization: KIT_CUSTOM,
    sizes: APPAREL_SIZES,
  },
  {
    slug: 'soccer-socks',
    name: 'Soccer Socks',
    short: 'Soccer socks',
    sport: 'accessories',
    tagline: 'Comfort · Support · Durability',
    intro:
      'High-performance soccer socks in a polyester and spandex blend, with arch support, ankle compression, a cushioned footbed and breathable mesh zones.',
    cover: img('SS-001'),
    features: ['Moisture-wicking fabric', 'Polyester & spandex blend', 'Arch support & ankle compression', 'Cushioned footbed', 'Breathable mesh zones', 'Stretchable comfortable fit'],
    customization: ['Team logo', 'Sponsor logo', 'Custom colours', 'Custom patterns', 'Club branding'],
    sizes: ['Youth', 'S', 'M', 'L', 'XL'],
  },
  {
    slug: 'shin-guards',
    name: 'Shin Guards',
    short: 'Shin guards',
    sport: 'accessories',
    tagline: 'Maximum safety · Ergonomic comfort',
    intro:
      'Hard-shell shin guards with EVA foam padding, an ergonomic fit and a ventilated design: impact resistant, lightweight and durable.',
    cover: img('SG-001'),
    features: ['Hard PP shell', 'EVA foam padding', 'Ergonomic fit', 'Ventilated design', 'Secure fit', 'Lightweight & durable'],
    customization: ['Team logo', 'Sponsor logo', 'Custom colours', 'Custom patterns', 'Custom graphics'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    slug: 'soccer-balls',
    name: 'Soccer Balls',
    short: 'Soccer balls',
    sport: 'accessories',
    tagline: 'Touch · Control · Flight stability',
    intro:
      'Match and training balls in 100% PU with a superior air-retention bladder, enhanced grip and durable construction that holds its shape in all weather.',
    cover: img('SB-001'),
    features: ['100% PU material', 'Durable construction & shape retention', 'Air retention bladder', 'Enhanced grip & control', 'All-weather design'],
    customization: ['Custom panel design', 'Colour combinations', 'Team logo', 'Sponsor logo'],
    sizes: ['Size 3', 'Size 4', 'Size 5'],
    sizesLabel: 'Sizes 3, 4 & 5',
    sizeNote: 'Size 3: 58–60 cm · Size 4: 63–66 cm · Size 5: 68–70 cm circumference',
  },
  {
    slug: 'goalkeeper-gloves',
    name: 'Goalkeeper Gloves',
    short: 'Goalkeeper gloves',
    sport: 'accessories',
    tagline: 'Elite grip · Total protection',
    intro:
      'Goalkeeper gloves with a latex palm for enhanced grip, a breathable mesh or PU backhand, wrist support and shock-absorbing palm padding for match and training use.',
    cover: img('GKG-002'),
    features: ['Latex palm, enhanced grip', 'Ergonomic & flexible fit', 'Breathable mesh / PU backhand', 'Wrist support & secure closure', 'Shock-absorbing palm padding'],
    customization: ['Custom colours', 'Palm type', 'Backhand design', 'Wrist closure style'],
    sizes: ['6', '7', '8', '9', '10', '11'],
  },
  {
    slug: 'drawstring-bags',
    name: 'Soccer Drawstring Bags',
    short: 'Drawstring bags',
    sport: 'accessories',
    tagline: 'Carry your gear in style',
    intro:
      'Lightweight, foldable drawstring bags in premium polyester, with a strong drawstring closure and a zip pocket for small items.',
    cover: img('SU-B01'),
    features: ['100% premium polyester', 'Lightweight & foldable', 'Breathable material', 'Strong drawstring closure', 'Zip pocket for small items'],
    customization: KIT_CUSTOM,
    sizes: ['One size'],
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
  div: 'sports',
});

export const PRODUCTS = [
  // Soccer uniforms
  p('SU-001', 'soccer-uniforms', 'Soccer Uniform 01', ['Navy', 'Gold'], 'A bold and stylish design with dynamic patterns, built for performance and comfort.', ['Bestseller']),
  p('SU-002', 'soccer-uniforms', 'Soccer Uniform 02', ['Red', 'Black'], 'Striking and intense design that represents power and passion.'),
  p('SU-003', 'soccer-uniforms', 'Soccer Uniform 03', ['Black', 'Teal'], 'Modern and energetic design for high-performance athletes.'),
  p('SU-004', 'soccer-uniforms', 'Soccer Uniform 04', ['White', 'Navy', 'Gold'], 'Elegant and premium design with a royal touch.'),
  p('SU-005', 'soccer-uniforms', 'Soccer Uniform 05', ['White', 'Green'], 'Bold and dynamic design with a modern brush stroke pattern.'),
  p('SU-006', 'soccer-uniforms', 'Soccer Uniform 06', ['Black', 'Red'], 'Fierce and energetic design with sharp, modern accents.'),
  p('SU-007', 'soccer-uniforms', 'Soccer Uniform 07', ['Navy', 'Gold'], 'Classic and powerful design with bold gold accents.', ['New']),
  p('SU-008', 'soccer-uniforms', 'Soccer Uniform 08', ['Black', 'Teal'], 'Sleek and modern design with futuristic style elements.'),
  p('SU-009', 'soccer-uniforms', 'Soccer Uniform 09', ['White', 'Navy'], 'Bold and dynamic design with a modern brush stroke pattern.'),
  p('SU-010', 'soccer-uniforms', 'Soccer Uniform 10', ['Black', 'Gold'], 'Fierce and energetic design with sharp, modern accents.'),
  p('SU-011', 'soccer-uniforms', 'Soccer Uniform 11', ['Navy', 'Red'], 'Classic and powerful design with bold, sweeping accents.'),
  p('SU-012', 'soccer-uniforms', 'Soccer Uniform 12', ['Black', 'Green'], 'Sleek and modern design with futuristic style elements.'),
  p('SU-013', 'soccer-uniforms', 'Soccer Uniform 13', ['Teal', 'Black'], 'A bold and modern design with a dynamic brush stroke pattern.'),
  p('SU-014', 'soccer-uniforms', 'Soccer Uniform 14', ['White', 'Lime', 'Black'], 'Dynamic and energetic design with modern diagonal elements.'),
  p('SU-015', 'soccer-uniforms', 'Soccer Uniform 15', ['Purple', 'Black'], 'A powerful and stylish design with sharp geometric patterns.'),
  p('SU-016', 'soccer-uniforms', 'Soccer Uniform 16', ['Orange', 'Black'], 'Bold and aggressive design with energetic flame-style graphics.', ['Bestseller']),
  p('SU-017', 'soccer-uniforms', 'Soccer Uniform 17', ['Black', 'Purple', 'White'], 'A bold and modern design with geometric lines and dynamic contrast.'),
  p('SU-018', 'soccer-uniforms', 'Soccer Uniform 18', ['Navy', 'Orange'], 'A sporty and energetic design with sharp diagonal lines for a bold look.'),
  p('SU-019', 'soccer-uniforms', 'Soccer Uniform 19', ['White', 'Lime', 'Black'], 'A clean and modern design with horizontal line elements for a smart look.'),
  p('SU-020', 'soccer-uniforms', 'Soccer Uniform 20', ['Black', 'Teal', 'White'], 'A modern and sleek design with curved lines and gradient dots for a premium look.'),
  // Basketball uniforms
  p('BB-001', 'basketball-uniforms', 'Basketball Uniform 01', ['Navy', 'Gold'], 'A bold and dynamic design with gradient dots for a standout look.', ['Bestseller']),
  p('BB-002', 'basketball-uniforms', 'Basketball Uniform 02', ['Red', 'Black', 'White'], 'A high-energy design with dynamic brush strokes and modern contrast.'),
  p('BB-003', 'basketball-uniforms', 'Basketball Uniform 03', ['White', 'Navy', 'Sky blue'], 'Clean and sharp design with vertical lines for a sleek and professional look.'),
  p('BB-004', 'basketball-uniforms', 'Basketball Uniform 04', ['Black', 'Teal'], 'Modern and futuristic design with angular geometric patterns for elite teams.'),
  p('BB-005', 'basketball-uniforms', 'Basketball Uniform 05', ['Black', 'Purple'], 'A sleek and aggressive design with dynamic angles for a winning presence on the court.'),
  p('BB-006', 'basketball-uniforms', 'Basketball Uniform 06', ['Green', 'White'], 'Modern and powerful design with clean lines and sharp details for maximum impact.'),
  p('BB-007', 'basketball-uniforms', 'Basketball Uniform 07', ['Navy', 'Orange'], 'Energetic and bold design with a splash pattern for a standout game-day look.', ['New']),
  p('BB-008', 'basketball-uniforms', 'Basketball Uniform 08', ['Black', 'Red', 'White'], 'Strong and dynamic design with modern contrast panels for elite performance.'),
  // American football uniforms
  p('AFU-001', 'american-football-uniforms', 'Football Uniform 01', ['Navy', 'Gold'], 'Classic and powerful design with timeless team appeal.', ['Bestseller']),
  p('AFU-002', 'american-football-uniforms', 'Football Uniform 02', ['Black', 'Red'], 'Fierce and aggressive design with bold modern accents.'),
  p('AFU-003', 'american-football-uniforms', 'Football Uniform 03', ['Teal', 'Black'], 'Dynamic and fast-paced design with sharp energy and style.'),
  p('AFU-004', 'american-football-uniforms', 'Football Uniform 04', ['White', 'Navy', 'Gold'], 'Clean and elite design with a premium championship look.', ['New']),
  // Socks
  p('SS-001', 'soccer-socks', 'Soccer Socks 01', ['Navy', 'Gold'], 'High-performance soccer socks designed for comfort, support and durability.', ['Bestseller']),
  p('SS-002', 'soccer-socks', 'Soccer Socks 02', ['Red', 'Black'], 'Engineered for speed and agility, with a secure fit and maximum comfort.'),
  p('SS-003', 'soccer-socks', 'Soccer Socks 03', ['Teal', 'Black'], 'Lightweight and breathable socks built for peak performance and all-day comfort.'),
  p('SS-004', 'soccer-socks', 'Soccer Socks 04', ['White', 'Navy'], 'Classic design with premium comfort and excellent durability for every match.'),
  // Shin guards
  p('SG-001', 'shin-guards', 'Shin Guards 01', ['Black', 'Gold'], 'High-performance shin guards with hard shell protection and an ergonomic design for maximum safety and comfort.', ['Bestseller']),
  p('SG-002', 'shin-guards', 'Shin Guards 02', ['White', 'Black'], 'Lightweight shin guards with an impact-resistant shell and superior shock absorption.'),
  p('SG-003', 'shin-guards', 'Shin Guards 03', ['Black', 'Teal'], 'Advanced protection with a flexible shell and comfortable fit for professional athletes.'),
  p('SG-004', 'shin-guards', 'Shin Guards 04', ['White', 'Gold', 'Navy'], 'Premium shin guards offering royal protection with style, comfort and durability.'),
  // Balls
  p('SB-001', 'soccer-balls', 'Soccer Ball 01', ['White', 'Blue'], 'Engineered for accuracy and speed, delivering exceptional touch and flight stability.', ['Bestseller']),
  p('SB-002', 'soccer-balls', 'Soccer Ball 02', ['White', 'Red', 'Black'], 'Built for power and precision, offering consistent performance on the field.'),
  p('SB-003', 'soccer-balls', 'Soccer Ball 03', ['White', 'Blue', 'Black'], 'Designed for champions, providing excellent durability, balance and control.'),
  p('SB-004', 'soccer-balls', 'Soccer Ball 04', ['White', 'Yellow', 'Black'], 'Ensures high visibility, superior control and unmatched durability.'),
  // Goalkeeper gloves
  p('GKG-001', 'goalkeeper-gloves', 'Shield Pro Goalkeeper Gloves', ['White', 'Black'], 'Shield Pro delivers elite-level grip and protection for goalkeepers.', ['Bestseller']),
  p('GKG-002', 'goalkeeper-gloves', 'Goalkeeper Gloves 02', ['Yellow', 'Black'], 'Built for superior control and durability, ideal for match days.'),
  p('GKG-003', 'goalkeeper-gloves', 'Goalkeeper Gloves 03', ['White', 'Blue'], 'Offers all-round protection and a comfortable fit for goalkeepers.'),
  p('GKG-004', 'goalkeeper-gloves', 'Goalkeeper Gloves 04', ['Black', 'Red'], 'Designed for quick reflexes and a natural feel in every situation.', ['New']),
  // Drawstring bags
  p('SU-B01', 'drawstring-bags', 'Drawstring Bag 01', ['Navy', 'Blue', 'White'], 'Lightweight and durable drawstring bag for carrying gear and training essentials.', ['Bestseller']),
  p('SU-B02', 'drawstring-bags', 'Drawstring Bag 02', ['Black', 'Lime'], 'Stylish and functional drawstring bag designed for players to carry gear with ease.'),
  p('SU-B03', 'drawstring-bags', 'Drawstring Bag 03', ['Navy', 'White', 'Blue'], 'Premium quality drawstring bag, ideal for training and match-day use.'),
  p('SU-B04', 'drawstring-bags', 'Drawstring Bag 04', ['Black', 'Red'], 'Comfortable and durable drawstring bag to keep your soccer essentials organised.'),
];

export const COLOR_HEX = {
  Navy: '#0E2A54', Gold: '#D9A15A', Red: '#C8102E', Black: '#151515', White: '#F4F4F4',
  Teal: '#17A2A6', Green: '#1E7A3C', Lime: '#A8E01C', Purple: '#6C34B5', Orange: '#E8641B',
  'Sky blue': '#5FB4E6', Blue: '#1F5FD1', Yellow: '#F2D000',
};

export const getCollection = (slug) => COLLECTIONS.find((c) => c.slug === slug);
export const getProduct = (id) => PRODUCTS.find((p) => p.id === id);
export const productsIn = (slug) => PRODUCTS.filter((p) => p.collection === slug);
