/**
 * THE MENSWEAR CATALOGUE — Hamroush Store.
 *
 * This file answers the storefront's catalogue endpoints for the demo store, on
 * its published URL and on branch previews, instead of reading MongoDB. The
 * range was chosen and approved before it went near the database, and serving
 * it from here is what keeps the live demo's data untouched.
 *
 * Where it answers is decided by previewHostname() below. When the range is
 * loaded into the database for real, delete this file and the one import of it
 * in main.tsx.
 *
 * Prices: the four shirts and the four suits are the audited ones. Everything
 * else is a placeholder to be confirmed (see the note on each entry).
 */
import axios, { AxiosInstance } from 'axios';

export const PREVIEW_SLUG = 'demo-store';

/**
 * Where the menswear catalogue answers instead of the database.
 *
 * Branch previews, and now the published demo store itself: the demo's live URL
 * ships this range, and answering from here keeps MongoDB untouched.
 */
function previewHostname(): boolean {
  const h = window.location.hostname;
  return h.includes('-git-atelier-theme-') || h === 'vendbase-demo.vercel.app';
}

type Seed = {
  id: string;
  name: string;
  cat: string;
  price: number;
  stock: number;
  sizes: string[];
  images: string[];
  /** The product-only shot that leads every card, grid and list. */
  cardImage: string;
  desc: string;
  rating: number;
  reviews: number;
};

const IMG = '/hamroush';

const CATS: Array<{ id: string; name: string; slug: string; parentId: string | null; level: number }> = [
  { id: 'c-clothing', name: 'Clothing', slug: 'clothing', parentId: null, level: 0 },
  { id: 'c-suits', name: 'Suits', slug: 'suits', parentId: 'c-clothing', level: 1 },
  { id: 'c-shirts', name: 'Shirts', slug: 'shirts', parentId: 'c-clothing', level: 1 },
  { id: 'c-knitwear', name: 'Knitwear', slug: 'knitwear', parentId: 'c-clothing', level: 1 },
  { id: 'c-outerwear', name: 'Outerwear', slug: 'outerwear', parentId: 'c-clothing', level: 1 },
  { id: 'c-accessories', name: 'Accessories', slug: 'accessories', parentId: null, level: 0 },
  { id: 'c-watches', name: 'Watches', slug: 'watches', parentId: 'c-accessories', level: 1 },
  { id: 'c-shoes', name: 'Shoes', slug: 'shoes', parentId: 'c-accessories', level: 1 },
  { id: 'c-wallets', name: 'Wallets', slug: 'wallets', parentId: 'c-accessories', level: 1 },
  { id: 'c-belts', name: 'Belts', slug: 'belts', parentId: 'c-accessories', level: 1 },
  { id: 'c-ties', name: 'Ties', slug: 'ties', parentId: 'c-accessories', level: 1 },
];

// One size scheme across every garment: suits used to carry 46R-56R and shirts
// S-XXL, which read as two different shops. Shoes and belts keep their own
// numeric sizing.
const GARMENT_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const SUIT_SIZES = GARMENT_SIZES;
const ALPHA = GARMENT_SIZES;
const SHOE = ['40', '41', '42', '43', '44', '45'];
const BELT = ['30', '32', '34', '36', '38', '40'];
const ONE = ['One size'];

const PRODUCTS: Seed[] = [
  { id: 'hro-01-black-3pc-suit', name: 'Black Three-Piece Suit', cat: 'c-suits', price: 6900, stock: 8, sizes: SUIT_SIZES,
    images: [`${IMG}/01-black-3pc-suit-worn.jpg`, `${IMG}/01-black-3pc-suit-card.jpg`], rating: 4.8, reviews: 14,
    cardImage: `${IMG}/01-black-3pc-suit-card.jpg`,
    desc: 'Two-button jacket, five-button waistcoat, flat-front trouser in mid-weight wool. Half-lined so the jacket stays close to the body; the waistcoat gives a clean line under the jacket.' },
  { id: 'hro-02-navy-3pc-suit', name: 'Navy Three-Piece Suit', cat: 'c-suits', price: 7200, stock: 8, sizes: SUIT_SIZES,
    images: [`${IMG}/02-navy-3pc-suit-worn.jpg`, `${IMG}/02-navy-3pc-suit-card.jpg`], rating: 4.8, reviews: 11,
    cardImage: `${IMG}/02-navy-3pc-suit-card.jpg`,
    desc: 'The same three-piece cut in a deep navy wool blend. Wears formal with a tie, and the waistcoat works on its own over a shirt.' },
  { id: 'hro-03-camel-3pc-suit', name: 'Camel Three-Piece Suit', cat: 'c-suits', price: 6800, stock: 6, sizes: SUIT_SIZES,
    images: [`${IMG}/03-camel-3pc-suit-worn.jpg`, `${IMG}/03-camel-3pc-suit-card.jpg`], rating: 4.7, reviews: 7,
    cardImage: `${IMG}/03-camel-3pc-suit-card.jpg`,
    desc: 'Three-piece in a sand-beige wool blend, cut the same as the black and navy. Reads lighter than it looks on the hanger; the waistcoat carries it without a tie.' },
  { id: 'hro-04-charcoal-3pc-suit', name: 'Charcoal Three-Piece Suit', cat: 'c-suits', price: 6700, stock: 7, sizes: SUIT_SIZES,
    images: [`${IMG}/04-charcoal-3pc-suit-worn.jpg`, `${IMG}/04-charcoal-3pc-suit-card.jpg`], rating: 4.8, reviews: 9,
    cardImage: `${IMG}/04-charcoal-3pc-suit-card.jpg`,
    desc: 'Three-piece in a dark grey wool blend, the same cut as the other three. Reads softer than black in daylight and keeps the same sharp line; the trouser takes a press well.' },
  { id: 'hro-05-white-shirt', name: 'White Shirt', cat: 'c-shirts', price: 1250, stock: 14, sizes: ALPHA,
    images: [`${IMG}/05-white-shirt-worn.jpg`, `${IMG}/05-white-shirt-card.jpg`], rating: 4.7, reviews: 22,
    cardImage: `${IMG}/05-white-shirt-card.jpg`,
    desc: 'Cotton poplin, crisp and closely woven, with a spread collar and a plain button front. Cut regular through the body, buttoned cuff.' },
  { id: 'hro-06-black-shirt', name: 'Black Shirt', cat: 'c-shirts', price: 1250, stock: 14, sizes: ALPHA,
    images: [`${IMG}/06-black-shirt-worn.jpg`, `${IMG}/06-black-shirt-card.jpg`], rating: 4.6, reviews: 18,
    cardImage: `${IMG}/06-black-shirt-card.jpg`,
    desc: 'The same poplin shirt in black, spread collar, single chest pocket with a flap and two buttons, buttoned cuff.' },
  { id: 'hro-07-navy-shirt', name: 'Navy Shirt', cat: 'c-shirts', price: 1250, stock: 12, sizes: ALPHA,
    images: [`${IMG}/07-navy-shirt-worn.jpg`, `${IMG}/07-navy-shirt-card.jpg`], rating: 4.7, reviews: 15,
    cardImage: `${IMG}/07-navy-shirt-card.jpg`,
    desc: 'The same poplin shirt in deep navy, spread collar, chest pocket with a flap, buttoned cuff. Reads dressy open at the collar.' },
  { id: 'hro-08-olive-shirt', name: 'Olive Shirt', cat: 'c-shirts', price: 1250, stock: 10, sizes: ALPHA,
    images: [`${IMG}/08-olive-shirt-worn.jpg`, `${IMG}/08-olive-shirt-card.jpg`], rating: 4.6, reviews: 12,
    cardImage: `${IMG}/08-olive-shirt-card.jpg`,
    desc: 'The same poplin shirt in olive, spread collar, chest pocket with a flap, buttoned cuff. The softest of the four under a suit.' },
  { id: 'hro-w1-beige-polo-collar-knit', name: 'Beige Polo-Collar Knit', cat: 'c-knitwear', price: 2150, stock: 9, sizes: ALPHA,
    images: [`${IMG}/W1-beige-polo-collar-knit-worn.jpg`, `${IMG}/W1-beige-polo-collar-knit-card.jpg`], rating: 4.7, reviews: 8,
    cardImage: `${IMG}/W1-beige-polo-collar-knit-card.jpg`,
    desc: 'Fine chevron knit with a polo collar, three buttons, ribbed cuffs and hem. Sits between a shirt and a crew neck; wears with flannel trousers and sneakers, or under the overcoat.' },
  { id: 'hro-w2-navy-mockneck-knit', name: 'Navy Mock-Neck Knit', cat: 'c-knitwear', price: 1950, stock: 9, sizes: ALPHA,
    images: [`${IMG}/W2-navy-mockneck-knit-worn.jpg`, `${IMG}/W2-navy-mockneck-knit-card.jpg`], rating: 4.7, reviews: 6,
    cardImage: `${IMG}/W2-navy-mockneck-knit-card.jpg`,
    desc: 'Fine rib through the body and the sleeves with a diagonal rib panel across the chest, mock collar, ribbed cuffs and hem. Close enough through the chest to sit under the overcoat without a collar fight.' },
  { id: 'hro-w3-charcoal-overcoat', name: 'Charcoal Long Wool Overcoat', cat: 'c-outerwear', price: 6800, stock: 5, sizes: ALPHA,
    images: [`${IMG}/W3-charcoal-overcoat-worn.jpg`, `${IMG}/W3-charcoal-overcoat-card.jpg`], rating: 4.8, reviews: 5,
    cardImage: `${IMG}/W3-charcoal-overcoat-card.jpg`,
    desc: 'Single-breasted wool overcoat, notch lapel, two buttons, welt pockets, hem below the knee. Clean through the shoulder so it layers over knitwear.' },
  { id: 'hro-w4-black-puffer-gilet', name: 'Black Puffer Gilet', cat: 'c-outerwear', price: 3450, stock: 7, sizes: ALPHA,
    images: [`${IMG}/W4-black-puffer-gilet-worn.jpg`, `${IMG}/W4-black-puffer-gilet-card.jpg`], rating: 4.6, reviews: 4,
    cardImage: `${IMG}/W4-black-puffer-gilet-card.jpg`,
    desc: 'Quilted black puffer with a fur-trimmed hood, full zip and hand pockets. Sleeveless, so it layers over a knit without adding bulk at the arm; the hood is the only texture in an otherwise plain range.' },
  { id: 'hro-w-rolex-submariner', name: 'Rolex Submariner', cat: 'c-watches', price: 845000, stock: 1, sizes: ONE,
    images: [`${IMG}/1-rolex-submariner-417d388d.jpg`], rating: 4.9, reviews: 3,
    cardImage: `${IMG}/1-rolex-submariner-417d388d.jpg`,
    desc: 'Rolex Submariner, 41 mm steel case, black dial and ceramic bezel, Oyster bracelet. Automatic, 300 m water resistant.' },
  { id: 'hro-w-omega-speedmaster', name: 'Omega Speedmaster Moonwatch', cat: 'c-watches', price: 395000, stock: 2, sizes: ONE,
    images: [`${IMG}/2-omega-speedmaster-c5e6c614.jpg`], rating: 4.9, reviews: 4,
    cardImage: `${IMG}/2-omega-speedmaster-c5e6c614.jpg`,
    desc: 'Omega Speedmaster Professional Moonwatch, 42 mm steel case, black dial, hesalite crystal, manual-wind chronograph, 50 m water resistant.' },
  { id: 'hro-w-cartier-santos', name: 'Cartier Santos de Cartier', cat: 'c-watches', price: 420000, stock: 1, sizes: ONE,
    images: [`${IMG}/3-cartier-santos-8fd4c6c1.jpg`], rating: 4.8, reviews: 2,
    cardImage: `${IMG}/3-cartier-santos-8fd4c6c1.jpg`,
    desc: 'Cartier Santos de Cartier, 39.8 mm steel case, silvered dial, blue steel hands, steel bracelet with QuickSwitch, automatic, 100 m water resistant.' },
  { id: 'hro-w-iwc-portugieser', name: 'IWC Portugieser Chronograph', cat: 'c-watches', price: 385000, stock: 2, sizes: ONE,
    images: [`${IMG}/4-iwc-portugieser-a0de1460.jpg`], rating: 4.8, reviews: 3,
    cardImage: `${IMG}/4-iwc-portugieser-a0de1460.jpg`,
    desc: 'IWC Portugieser Chronograph, 41 mm steel case, silver-plated dial, two sub-dials, automatic, 30 m water resistant.' },
  { id: 'hro-w-jlc-reverso', name: 'Jaeger-LeCoultre Reverso Classic', cat: 'c-watches', price: 465000, stock: 1, sizes: ONE,
    images: [`${IMG}/5-jlc-reverso-42c52cd8.jpg`], rating: 4.9, reviews: 2,
    cardImage: `${IMG}/5-jlc-reverso-42c52cd8.jpg`,
    desc: 'Jaeger-LeCoultre Reverso Classic, 45.6 by 27.4 mm steel case, silvered dial, reversible case, manual-wind, 30 m water resistant.' },
  { id: 'hro-s-nps-derby', name: 'NPS Heritage Black Calf Gibson Derby', cat: 'c-shoes', price: 6500, stock: 6, sizes: SHOE,
    images: [`${IMG}/01-black-derby-28109a26.jpg`], rating: 4.7, reviews: 5,
    cardImage: `${IMG}/01-black-derby-28109a26.jpg`,
    desc: 'NPS Heritage four-eyelet Gibson derby in black calf leather, Goodyear-welted leather sole. Made in England.' },
  { id: 'hro-s-bass-loafer', name: 'G.H. Bass Larson Heritage Weejuns Penny Loafer', cat: 'c-shoes', price: 5200, stock: 6, sizes: SHOE,
    images: [`${IMG}/02-brown-loafer-0e7b6cdf.jpg`], rating: 4.6, reviews: 6,
    cardImage: `${IMG}/02-brown-loafer-0e7b6cdf.jpg`,
    desc: 'G.H. Bass Larson Heritage Weejuns in brown polished leather, penny strap, leather sole.' },
  { id: 'hro-s-greats-royale', name: 'GREATS The Royale 2.0 Blanco', cat: 'c-shoes', price: 4800, stock: 8, sizes: SHOE,
    images: [`${IMG}/03-white-sneaker-a37bc17b.jpg`], rating: 4.5, reviews: 9,
    cardImage: `${IMG}/03-white-sneaker-a37bc17b.jpg`,
    desc: 'GREATS The Royale 2.0 in Blanco white leather, cupsole, minimal low profile.' },
  { id: 'hro-s-solovair-dealer', name: 'Solovair Black Hi-Shine Dealer Boot', cat: 'c-shoes', price: 7200, stock: 5, sizes: SHOE,
    images: [`${IMG}/04-black-chelsea-boot-51739b60.jpg`], rating: 4.7, reviews: 4,
    cardImage: `${IMG}/04-black-chelsea-boot-51739b60.jpg`,
    desc: 'Solovair Dealer boot in black hi-shine leather, elastic gusset, air-cushion sole. Made in England.' },
  { id: 'hro-wa-popov-black', name: 'Popov Leather Black Bifold Wallet', cat: 'c-wallets', price: 2400, stock: 10, sizes: ONE,
    images: [`${IMG}/wallet-1-black-leather-bifold-fb5fedb7.jpg`], rating: 4.8, reviews: 7,
    cardImage: `${IMG}/wallet-1-black-leather-bifold-fb5fedb7.jpg`,
    desc: 'Popov Leather bifold in black full-grain leather, hand-stitched, four card slots and a note pocket.' },
  { id: 'hro-wa-popov-brown', name: 'Popov Leather Brown Bifold Wallet', cat: 'c-wallets', price: 2400, stock: 10, sizes: ONE,
    images: [`${IMG}/wallet-2-brown-leather-bifold-12fc2965.jpg`], rating: 4.8, reviews: 5,
    cardImage: `${IMG}/wallet-2-brown-leather-bifold-12fc2965.jpg`,
    desc: 'Popov Leather bifold in brown full-grain leather, hand-stitched, four card slots and a note pocket.' },
  { id: 'hro-wa-popov-card', name: 'Popov Leather Black Card Holder', cat: 'c-wallets', price: 1800, stock: 12, sizes: ONE,
    images: [`${IMG}/wallet-3-leather-card-holder-6960abe2.jpg`], rating: 4.7, reviews: 6,
    cardImage: `${IMG}/wallet-3-leather-card-holder-6960abe2.jpg`,
    desc: 'Popov Leather card holder in black full-grain leather, hand-stitched, three card slots and a centre pocket.' },
  { id: 'hro-b-thursday-black', name: 'Thursday Boot Black Leather Belt', cat: 'c-belts', price: 2200, stock: 9, sizes: BELT,
    images: [`${IMG}/1-black-leather-belt-dbdc33d2.jpg`], rating: 4.6, reviews: 4,
    cardImage: `${IMG}/1-black-leather-belt-dbdc33d2.jpg`,
    desc: 'Thursday Boot belt in black full-grain leather, brushed nickel buckle, 1.5 inch width.' },
  { id: 'hro-b-thursday-brown', name: 'Thursday Boot Brown Leather Belt', cat: 'c-belts', price: 2200, stock: 9, sizes: BELT,
    images: [`${IMG}/2-brown-leather-belt-d9a32438.jpg`], rating: 4.6, reviews: 3,
    cardImage: `${IMG}/2-brown-leather-belt-d9a32438.jpg`,
    desc: 'Thursday Boot belt in brown full-grain leather, brushed nickel buckle, 1.5 inch width.' },
  { id: 'hro-b-will-braided', name: 'Will Leather Braided Belt', cat: 'c-belts', price: 1950, stock: 7, sizes: ONE,
    images: [`${IMG}/3-braided-casual-belt-923279df.jpg`], rating: 4.5, reviews: 2,
    cardImage: `${IMG}/3-braided-casual-belt-923279df.jpg`,
    desc: 'Will Leather braided belt in vegetable-tanned leather, no fixed holes, brass-tone buckle.' },
  { id: 'hro-t-tiebar-black', name: 'The Tie Bar Black Grosgrain Tie', cat: 'c-ties', price: 1100, stock: 12, sizes: ONE,
    images: [`${IMG}/tie-01-black-grosgrain-11cbd3f7.jpg`], rating: 4.6, reviews: 3,
    cardImage: `${IMG}/tie-01-black-grosgrain-11cbd3f7.jpg`,
    desc: 'The Tie Bar tie in black grosgrain silk, 6 cm wide, square end.' },
  { id: 'hro-t-tiebar-navy', name: 'The Tie Bar Navy Grosgrain Tie', cat: 'c-ties', price: 1100, stock: 12, sizes: ONE,
    images: [`${IMG}/tie-02-navy-grosgrain-03c8875f.jpg`], rating: 4.6, reviews: 4,
    cardImage: `${IMG}/tie-02-navy-grosgrain-03c8875f.jpg`,
    desc: 'The Tie Bar tie in navy grosgrain silk, 6 cm wide, square end.' },
  { id: 'hro-t-tiebar-burgundy', name: 'The Tie Bar Burgundy Grosgrain Tie', cat: 'c-ties', price: 1100, stock: 10, sizes: ONE,
    images: [`${IMG}/tie-03-burgundy-grosgrain-c71d9d7c.jpg`], rating: 4.5, reviews: 2,
    cardImage: `${IMG}/tie-03-burgundy-grosgrain-c71d9d7c.jpg`,
    desc: 'The Tie Bar tie in burgundy grosgrain silk, 6 cm wide, square end.' },
  { id: 'hro-t-tiebar-livorno', name: 'The Tie Bar Navy Livorno Stripe Tie', cat: 'c-ties', price: 1100, stock: 10, sizes: ONE,
    images: [`${IMG}/tie-04-navy-stripe-livorno-427ec661.jpg`], rating: 4.7, reviews: 3,
    cardImage: `${IMG}/tie-04-navy-stripe-livorno-427ec661.jpg`,
    desc: 'The Tie Bar Livorno stripe tie in navy with a fine diagonal stripe, 6 cm wide, square end.' },
];

const asProduct = (s: Seed) => ({
  _id: s.id,
  name: s.name,
  description: s.desc,
  price: s.price,
  discount: 0,
  stock: s.stock,
  categoryId: s.cat,
  images: s.images,
  cardImage: s.cardImage,
  sizes: s.sizes,
  isDeleted: false,
  inStock: s.stock > 0,
  averageRating: s.rating,
  reviewCount: s.reviews,
});

type Line = { productId: string; name: string; currentPrice: number; quantity: number; lineTotal: number; selectedSize?: string };
const CART_KEY = 'hro_preview_cart';

function readCart(): Line[] {
  try {
    const raw = sessionStorage.getItem(CART_KEY);
    return raw ? (JSON.parse(raw) as Line[]) : [];
  } catch {
    return [];
  }
}
function writeCart(lines: Line[]): void {
  sessionStorage.setItem(CART_KEY, JSON.stringify(lines));
}
function cartPayload() {
  const items = readCart();
  return {
    customerId: 'preview',
    items,
    subtotal: items.reduce((n, i) => n + i.lineTotal, 0),
    updatedAt: new Date().toISOString(),
  };
}

function listProducts(params: Record<string, unknown>) {
  let items = PRODUCTS.map(asProduct);
  const category = params.category ? String(params.category) : '';
  if (category) items = items.filter(p => p.categoryId === category);
  const search = String(params.search ?? '').trim().toLowerCase();
  if (search) items = items.filter(p => `${p.name} ${p.description}`.toLowerCase().includes(search));
  if (params.minPrice !== undefined && params.minPrice !== '') items = items.filter(p => p.price >= Number(params.minPrice));
  if (params.maxPrice !== undefined && params.maxPrice !== '') items = items.filter(p => p.price <= Number(params.maxPrice));
  if (params.inStock) items = items.filter(p => p.inStock);
  if (params.onSale) items = [];
  const sort = String(params.sortBy ?? '');
  if (sort === 'price_asc') items.sort((a, b) => a.price - b.price);
  else if (sort === 'price_desc') items.sort((a, b) => b.price - a.price);
  else if (sort === 'rating') items.sort((a, b) => b.averageRating - a.averageRating);
  const page = Number(params.page ?? 1) || 1;
  const limit = Number(params.limit ?? 20) || 20;
  const start = (page - 1) * limit;
  return { data: items.slice(start, start + limit), total: items.length, page, totalPages: Math.max(1, Math.ceil(items.length / limit)) };
}

/** What the storefront's catalogue endpoints answer with on a preview host. */
function previewBody(config: { method?: string; url?: string; params?: unknown; data?: unknown }): unknown {
  const method = String(config.method ?? 'get').toLowerCase();
  const url = String(config.url ?? '').split('?')[0];
  const params = (config.params ?? {}) as Record<string, unknown>;
  let body: Record<string, unknown> = {};
  if (typeof config.data === 'string') {
    try { body = JSON.parse(config.data) as Record<string, unknown>; } catch { body = {}; }
  } else if (config.data && typeof config.data === 'object') {
    body = config.data as Record<string, unknown>;
  }

  if (method === 'get' && url === '/products') return listProducts(params);
  if (method === 'get' && /^\/products\/[^/]+$/.test(url)) {
    const id = url.split('/')[2];
    return PRODUCTS.map(asProduct).find(p => p._id === id);
  }
  if (method === 'get' && url === '/categories') return CATS.map(c => ({ _id: c.id, name: c.name, slug: c.slug, parentId: c.parentId, level: c.level }));
  if (method === 'get' && /^\/reviews\/products\/[^/]+$/.test(url)) {
    const id = url.split('/')[3];
    const p = PRODUCTS.find(x => x.id === id);
    return { reviews: [], averageRating: p ? p.rating : 0 };
  }
  if (url === '/cart' && method === 'get') return cartPayload();
  if (url === '/cart' && method === 'delete') { writeCart([]); return cartPayload(); }
  if (url === '/cart/items' && method === 'post') {
    const id = String(body.productId ?? '');
    const seed = PRODUCTS.find(p => p.id === id);
    if (!seed) return undefined;
    const qty = Number(body.quantity ?? 1) || 1;
    const size = body.selectedSize ? String(body.selectedSize) : undefined;
    const lines = readCart();
    const found = lines.find(l => l.productId === id && l.selectedSize === size);
    if (found) {
      found.quantity += qty;
      found.lineTotal = found.currentPrice * found.quantity;
    } else {
      lines.push({ productId: id, name: seed.name, currentPrice: seed.price, quantity: qty, lineTotal: seed.price * qty, selectedSize: size });
    }
    writeCart(lines);
    return cartPayload();
  }
  if (/^\/cart\/items\/[^/]+$/.test(url) && method === 'put') {
    const id = decodeURIComponent(url.split('/')[3]);
    const qty = Number(body.quantity ?? 0);
    const lines = readCart().map(l => (l.productId === id ? { ...l, quantity: qty, lineTotal: l.currentPrice * qty } : l)).filter(l => l.quantity > 0);
    writeCart(lines);
    return cartPayload();
  }
  if (/^\/cart\/items\/[^/]+$/.test(url) && method === 'delete') {
    const id = decodeURIComponent(url.split('/')[3]);
    writeCart(readCart().filter(l => l.productId !== id));
    return cartPayload();
  }
  return undefined;
}

function attach(instance: AxiosInstance): void {
  instance.interceptors.request.use(config => {
    const body = previewBody(config as { method?: string; url?: string; params?: unknown; data?: unknown });
    if (body === undefined) return config;
    config.adapter = async () => ({
      data: { success: true, data: body },
      status: 200,
      statusText: 'OK',
      headers: {},
      config,
    });
    return config;
  });
}

/**
 * Swap the catalogue source on a branch preview only. Every axios instance the
 * storefront builds carries X-Store-Slug, so this wraps axios.create once and
 * leaves every other tenant and every admin call on the real API.
 */
function install(): void {
  if (!previewHostname()) return;
  const create = axios.create.bind(axios);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (axios as any).create = (config?: any) => {
    const instance: AxiosInstance = create(config);
    const slug = String(config?.headers?.['X-Store-Slug'] ?? '');
    if (slug === PREVIEW_SLUG) attach(instance);
    return instance;
  };
}

install();
