import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Minus,
  Plus,
  Search,
  ShoppingCart,
  Tag,
  Trash2,
  X
} from 'lucide-react';
import './CommerceShowcase.css';

const WHATSAPP_NUMBER = '918610662871';
const EMAIL_ADDRESS = 'belintan07@gmail.com';
const STORAGE_CART = 'belintan_commerce_cart_v1';
const STORAGE_CURRENCY = 'belintan_commerce_currency_v1';
const STORAGE_PROMO = 'belintan_commerce_promo_v1';

const PROMO_RULES = {
  SAVE10: { percent: 10, minINR: 0, minUSD: 0, label: '10% off any order' },
  LAUNCH15: { percent: 15, minINR: 10000, minUSD: 120, label: '15% off orders >= Rs. 10,000 / $120' }
};

const PRODUCTS = [
  {
    id: 'pkg-ecommerce-store',
    name: 'Launch-Ready E-Commerce Website',
    category: 'E-Commerce Packages',
    badge: 'Bestseller',
    badgeType: 'bestseller',
    image: '/images/store/store-ecommerce.jpg',
    delivery: '10-14 Days Delivery',
    summary: 'Complete mobile-first online store with catalog filters, cart drawer, checkout flow, and UPI/card readiness.',
    description: 'Designed for emerging D2C brands, retail shops, and digital sellers ready to convert visitors into paid orders.',
    deliverables: [
      'Responsive storefront (Home, Collections, Product Detail, Cart, Contact)',
      'UPI, Razorpay / Stripe or WhatsApp checkout readiness',
      'Basic on-page SEO, metadata, sitemap & speed tuning',
      'Analytics & Meta Pixel installation checklist',
      'Handover walkthrough + 14 days post-launch bug support'
    ],
    variants: [
      { id: 'starter', label: 'Starter (up to 25 SKUs)', inr: 18000, usd: 220, compareInr: 22000, compareUsd: 270 },
      { id: 'growth', label: 'Growth (100+ SKUs + SEO)', inr: 29500, usd: 355, compareInr: 36000, compareUsd: 430 },
      { id: 'custom', label: 'Custom Full-Stack', inr: 45000, usd: 540, compareInr: 55000, compareUsd: 660 }
    ]
  },
  {
    id: 'pkg-paid-ads-sprint',
    name: 'Meta & Google Ads Growth Sprint',
    category: 'Digital Marketing',
    badge: 'Popular',
    badgeType: 'popular',
    image: '/images/store/store-ads.jpg',
    delivery: '30-Day Sprint',
    summary: 'End-to-end paid acquisition setup, audience testing structure, conversion tracking, and weekly optimization.',
    description: 'Built for brands that want disciplined ad testing and clear ROI reporting instead of boosted posts without tracking.',
    deliverables: [
      'Full account audit, funnel map & offer angle brief',
      'Campaign structure (prospecting, retargeting & high-intent search)',
      'Meta Pixel / Conversion API & UTM tracking validation',
      'Ad copy variants & creative direction cards',
      '4 weekly performance reports with clear next actions'
    ],
    variants: [
      { id: 'single', label: 'Single Channel (Meta OR Google)', inr: 12000, usd: 145, compareInr: 15000, compareUsd: 180 },
      { id: 'omni', label: 'Omnichannel (Meta + Google)', inr: 19500, usd: 235, compareInr: 24000, compareUsd: 290 }
    ]
  },
  {
    id: 'pkg-landing-page',
    name: 'Conversion-First Landing Page',
    category: 'E-Commerce Packages',
    badge: 'Fast Turnaround',
    badgeType: 'default',
    image: '/images/store/store-landing.jpg',
    delivery: '5-7 Days Delivery',
    summary: 'High-converting sales or lead-generation page tailored for Meta/Google ad clicks with mobile-first UX.',
    description: 'Ideal for product launches, seasonal offers, or local business lead generation where page speed and hierarchy drive clicks.',
    deliverables: [
      'Custom responsive hero, benefits, proof, FAQ & CTA flow',
      'Lead form validation + instant WhatsApp handoff option',
      'Mobile speed & Lighthouse accessibility optimization',
      'Tracking-ready event hooks for ad platforms'
    ],
    variants: [
      { id: 'standard', label: 'Single Offer Page', inr: 7500, usd: 90, compareInr: 9500, compareUsd: 115 },
      { id: 'ab', label: 'Page + A/B Headline Variant', inr: 10500, usd: 128, compareInr: 13000, compareUsd: 158 }
    ]
  },
  {
    id: 'pkg-seo-audit',
    name: 'SEO & Store Speed Audit Pack',
    category: 'Digital Marketing',
    badge: 'New',
    badgeType: 'default',
    image: '/images/store/store-seo.jpg',
    delivery: '4-5 Days Delivery',
    summary: 'Actionable technical SEO roadmap, Lighthouse speed diagnostics, keyword map, and product page schema checklist.',
    description: 'Stop losing organic buyers to slow pages and invisible category URLs. Receive a prioritized PDF + spreadsheet roadmap.',
    deliverables: [
      'Core Web Vitals & mobile speed bottleneck breakdown',
      'Commercial keyword research (30-50 buyer-intent terms)',
      'On-page meta title, heading & internal link fixes',
      'Google Business Profile & sitemap indexing checklist'
    ],
    variants: [
      { id: 'audit-only', label: 'Audit & Action Roadmap', inr: 5500, usd: 65, compareInr: 7500, compareUsd: 90 },
      { id: 'audit-fix', label: 'Audit + On-Site Fixes', inr: 10500, usd: 125, compareInr: 13500, compareUsd: 162 }
    ]
  },
  {
    id: 'kit-storefront-ui',
    name: 'CommerceHub Storefront UI Kit',
    category: 'Templates & Kits',
    badge: 'Digital Download',
    badgeType: 'default',
    image: '/images/store/store-uikit.jpg',
    delivery: 'Instant File Delivery',
    summary: 'Clean, zero-dependency HTML5/CSS3/JS storefront starter with category filters, cart drawer, and promo logic.',
    description: 'Ship client demos or your own brand store faster with a production-ready responsive e-commerce template.',
    deliverables: [
      'Single-file + modular HTML/CSS/JS source package',
      'Slide-over shopping cart, promo code & currency toggle',
      'Quick view modal, FAQ accordion & WhatsApp order flow',
      'Commercial license for unlimited client or personal stores'
    ],
    variants: [
      { id: 'single-site', label: 'Solo License (1 Site)', inr: 1499, usd: 19, compareInr: 2499, compareUsd: 30 },
      { id: 'agency', label: 'Freelancer License (Unlimited)', inr: 2999, usd: 36, compareInr: 4500, compareUsd: 55 }
    ]
  },
  {
    id: 'kit-launch-playbook',
    name: 'E-Commerce Launch & Ads Playbook',
    category: 'Templates & Kits',
    badge: 'Digital Download',
    badgeType: 'default',
    image: '/images/store/store-playbook.jpg',
    delivery: 'Instant PDF + Sheet',
    summary: 'Practical SOP workbook covering SKU pricing, margin math, Meta ad testing, WhatsApp recovery scripts, and KPI sheets.',
    description: 'Use a concise, operator-friendly launch checklist built from business fundamentals (BBA/MBA) and modern D2C workflows.',
    deliverables: [
      'Unit-economics & break-even ROAS calculator sheet',
      'Pre-launch storefront QA & trust checklist (45 points)',
      'WhatsApp & email cart-recovery copy templates',
      '30-day organic + paid launch calendar'
    ],
    variants: [
      { id: 'ebook', label: 'Playbook + KPI Sheet', inr: 899, usd: 12, compareInr: 1499, compareUsd: 19 }
    ]
  },
  {
    id: 'pkg-whatsapp-funnel',
    name: 'WhatsApp Commerce Funnel Setup',
    category: 'Digital Marketing',
    badge: 'Popular',
    badgeType: 'popular',
    image: '/images/store/store-whatsapp.jpg',
    delivery: '3-5 Days Delivery',
    summary: 'Turn direct inquiries and click-to-WhatsApp ads into organized orders with catalog setup and follow-up flows.',
    description: 'Effective for Indian retail, boutique D2C, and local service brands where buyers prefer confirming sizing or quotes over chat.',
    deliverables: [
      'WhatsApp Business profile & catalog setup (up to 30 items)',
      'Quick-reply script bank (greeting, pricing, COD, follow-up)',
      'Click-to-WhatsApp link & website checkout routing',
      'Order tracking Google Sheet workflow template'
    ],
    variants: [
      { id: 'core', label: 'Core Catalog & Scripts', inr: 6500, usd: 79, compareInr: 8500, compareUsd: 102 },
      { id: 'ads-combo', label: 'Funnel + CTWA Ad Launch', inr: 11500, usd: 138, compareInr: 14500, compareUsd: 175 }
    ]
  },
  {
    id: 'retainer-monthly-growth',
    name: 'Monthly Digital Growth Retainer',
    category: 'Retainers',
    badge: 'Monthly',
    badgeType: 'bestseller',
    image: '/images/store/store-retainer.jpg',
    delivery: 'Recurring Monthly',
    summary: 'Dedicated e-commerce & marketing partner for store updates, campaign monitoring, SEO hygiene, and reporting.',
    description: 'Ideal for growing businesses that want consistent weekly execution across storefront maintenance, ad campaigns, and analytics.',
    deliverables: [
      'Ongoing store updates, banners, SKUs & bug troubleshooting',
      'Active Meta / Google campaign monitoring & tuning',
      'Monthly SEO health check & landing page improvements',
      'Bi-weekly strategy call + transparent KPI summary'
    ],
    suffix: '/mo',
    variants: [
      { id: 'essentials', label: 'Essentials (Store + SEO)', inr: 15000, usd: 180, compareInr: 18000, compareUsd: 215 },
      { id: 'growth', label: 'Growth (Store + Ads + SEO)', inr: 25000, usd: 300, compareInr: 30000, compareUsd: 360 }
    ]
  }
];

const CASE_STUDIES = [
  {
    id: 'case-d2c-store',
    title: 'D2C Apparel Store Architecture',
    category: 'E-Commerce',
    status: 'Concept Study',
    image: '/images/store/case-d2c.jpg',
    summary: 'End-to-end storefront blueprint designed for fast mobile product discovery, bundle offers, and WhatsApp cart recovery.',
    tags: ['Shopify UX', 'CRO Blueprint', 'WhatsApp Recovery'],
    challenge: 'Independent apparel brands lose high-intent mobile shoppers when product pages load slowly and lack size/COD clarity.',
    approach: 'Structured a lightweight editorial collection flow with sticky size selectors, honest shipping badges, and two-click cart upsells.',
    deliverables: ['Collection & PDP wireframe architecture', 'Checkout friction & trust-badge audit', 'Bundle pricing & AOV uplift model'],
    github: ''
  },
  {
    id: 'case-paid-funnel',
    title: 'Local Brand Meta & Search Funnel',
    category: 'Digital Marketing',
    status: 'Concept Study',
    image: '/images/store/store-ads.jpg',
    summary: 'Full-funnel paid acquisition architecture connecting Meta discovery reels, high-intent Google search, and retargeting.',
    tags: ['Meta Ads', 'Google Search', 'Funnel Analytics'],
    challenge: 'Many small businesses burn budget on un-tracked boosted posts with zero separation between cold and warm buyers.',
    approach: 'Built a repeatable three-stage funnel: hook creatives for cold traffic, exact-match search for active shoppers, and 14-day retargeting.',
    deliverables: ['Campaign naming & UTM tracking standard', 'Audience segmentation matrix', 'Weekly CPA / ROAS tracker'],
    github: ''
  },
  {
    id: 'case-habitrack',
    title: 'HabiTrack Global PWA',
    category: 'Web Apps',
    status: 'Live Build',
    image: '',
    graphicLabel: 'Progressive Web App',
    graphicMetric: '95+ Score',
    graphicSub: 'Performance · Accessibility · SEO',
    summary: 'Retention-focused habit tracking web app featuring offline caching, gamified streaks, and a 95+ Lighthouse SEO/speed profile.',
    tags: ['React.js', 'PWA', 'SEO', 'LocalStorage'],
    challenge: 'Users drop off daily productivity apps when loading feels sluggish on mobile networks or streaks break offline.',
    approach: 'Engineered an offline-first progressive web app with service worker caching and instant LocalStorage persistence.',
    deliverables: ['Responsive PWA with offline caching', 'Gamified streak & leaderboard UI', 'Lighthouse 95+ performance & SEO tuning'],
    github: 'https://github.com/belintan07/HabiTrack'
  },
  {
    id: 'case-commerce-site',
    title: 'Belintan Commerce & Freelance Hub',
    category: 'E-Commerce',
    status: 'Live Build',
    image: '/images/store/store-ecommerce.jpg',
    summary: 'Unified business positioning, live cart, promo engine, INR/USD toggle, and WhatsApp order capture.',
    tags: ['React + Vite', 'Cart Engine', 'CRO'],
    challenge: 'Freelancers typically separate their resume, portfolio, and service pricing across disconnected PDFs and chats.',
    approach: 'Unified services, fixed-scope store packages, case studies, and direct cart-to-WhatsApp/email checkout in one hub.',
    deliverables: ['Dynamic catalog with search, sort & category tabs', 'Live INR/USD switcher', 'Cart drawer & promo codes (SAVE10 / LAUNCH15)'],
    github: 'https://github.com/belintan07/Portfolio'
  }
];

const PROCESS_STEPS = [
  { num: '01', title: 'Discovery & Offer Audit', desc: 'Align on business goals, target buyers, SKU/service mix, and existing funnel bottlenecks.' },
  { num: '02', title: 'Architecture & Copy', desc: 'Map out the responsive UX, trust signals, checkout/WhatsApp flow, and conversion copy.' },
  { num: '03', title: 'Build & Tracking QA', desc: 'Engineer clean, fast code with SEO metadata, Pixel/GA4 events, and mobile device QA.' },
  { num: '04', title: 'Launch & Growth Sprint', desc: 'Go live with handover docs, 14-day support, and optional paid ads + CRO optimization.' }
];

const FAQS = [
  {
    q: 'Can I customize a Storefront or Business Portal package?',
    a: 'Yes. Every package includes a discovery call to tailor pages, CRM/HRMS modules, payment gateways (Razorpay, Stripe, UPI), or ad channels to your exact business.'
  },
  {
    q: 'How do promo codes SAVE10 and LAUNCH15 work?',
    a: 'Apply SAVE10 in the cart drawer for 10% off any package or kit. Orders of Rs. 10,000+ (or $120+) qualify for LAUNCH15 for 15% off.'
  },
  {
    q: 'Do you support both Indian (INR) and International (USD) clients?',
    a: 'Yes. Use the INR / USD toggle above the store catalog to view transparent pricing and send your order brief via WhatsApp or Email.'
  },
  {
    q: 'Where can I view the standalone Editorial Storefront Edition?',
    a: 'Click "Open Editorial Storefront" in the Store header to launch the standalone /storefront.html edition in a new tab.'
  }
];

export default function CommerceShowcase() {
  const [currency, setCurrency] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_CURRENCY) || 'INR';
    } catch {
      return 'INR';
    }
  });
  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CART);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [promoCode, setPromoCode] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_PROMO) || '';
    } catch {
      return '';
    }
  });
  const [promoInput, setPromoInput] = useState('');
  const [promoMsg, setPromoMsg] = useState('');

  const [storeCategory, setStoreCategory] = useState('All');
  const [storeSearch, setStoreSearch] = useState('');
  const [storeSort, setStoreSort] = useState('featured');

  const [workCategory, setWorkCategory] = useState('All');
  const [quickProduct, setQuickProduct] = useState(null);
  const [quickVariantId, setQuickVariantId] = useState('');
  const [activeCase, setActiveCase] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CURRENCY, currency);
    } catch { }
  }, [currency]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
    } catch { }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROMO, promoCode);
    } catch { }
  }, [promoCode]);

  const formatMoney = (inr, usd) => {
    if (currency === 'USD') return `$${Number(usd).toLocaleString('en-US')}`;
    return `₹${Number(inr).toLocaleString('en-IN')}`;
  };

  const filteredProducts = useMemo(() => {
    const q = storeSearch.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchCat = storeCategory === 'All' || p.category === storeCategory;
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
    if (storeSort === 'low') {
      return [...list].sort((a, b) =>
        currency === 'USD' ? a.variants[0].usd - b.variants[0].usd : a.variants[0].inr - b.variants[0].inr
      );
    }
    if (storeSort === 'high') {
      return [...list].sort((a, b) =>
        currency === 'USD' ? b.variants[0].usd - a.variants[0].usd : b.variants[0].inr - a.variants[0].inr
      );
    }
    return list;
  }, [storeCategory, storeSearch, storeSort, currency]);

  const filteredCases = useMemo(() => {
    return CASE_STUDIES.filter((c) => workCategory === 'All' || c.category === workCategory);
  }, [workCategory]);

  const cartSummary = useMemo(() => {
    let subtotalInr = 0;
    let subtotalUsd = 0;
    let count = 0;
    const items = cart
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.productId);
        if (!product) return null;
        const variant = product.variants.find((v) => v.id === entry.variantId) || product.variants[0];
        subtotalInr += variant.inr * entry.qty;
        subtotalUsd += variant.usd * entry.qty;
        count += entry.qty;
        return { ...entry, product, variant };
      })
      .filter(Boolean);

    const rule = PROMO_RULES[promoCode];
    let discountInr = 0;
    let discountUsd = 0;
    if (rule) {
      const eligible = currency === 'USD' ? subtotalUsd >= rule.minUSD : subtotalInr >= rule.minINR;
      if (eligible) {
        discountInr = Math.round((subtotalInr * rule.percent) / 100);
        discountUsd = Math.round((subtotalUsd * rule.percent) / 100);
      }
    }

    return {
      items,
      count,
      subtotalInr,
      subtotalUsd,
      discountInr,
      discountUsd,
      totalInr: Math.max(0, subtotalInr - discountInr),
      totalUsd: Math.max(0, subtotalUsd - discountUsd)
    };
  }, [cart, promoCode, currency]);

  const addToCart = (productId, variantId) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.productId === productId && i.variantId === variantId);
      if (idx >= 0) {
        return prev.map((item, i) => (i === idx ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { productId, variantId, qty: 1 }];
    });
    setCartOpen(true);
  };

  const updateQty = (productId, variantId, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.variantId === variantId
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const applyPromo = (codeRaw) => {
    const code = (codeRaw || promoInput).trim().toUpperCase();
    if (!code) {
      setPromoCode('');
      setPromoMsg('Promo cleared.');
      return;
    }
    const rule = PROMO_RULES[code];
    if (!rule) {
      setPromoMsg('Invalid code. Try SAVE10 or LAUNCH15.');
      return;
    }
    const eligible = currency === 'USD' ? cartSummary.subtotalUsd >= rule.minUSD : cartSummary.subtotalInr >= rule.minINR;
    if (!eligible) {
      setPromoMsg(`${code} requires at least ${currency === 'USD' ? `$${rule.minUSD}` : `₹${rule.minINR.toLocaleString('en-IN')}`}.`);
      return;
    }
    setPromoCode(code);
    setPromoInput(code);
    setPromoMsg(`Applied ${code} (${rule.percent}% off)!`);
  };

  const buildOrderText = () => {
    const lines = cartSummary.items.map(
      (i) => `- ${i.product.name} (${i.variant.label}) x${i.qty}: ${formatMoney(i.variant.inr * i.qty, i.variant.usd * i.qty)}`
    );
    return [
      'Hi Belintan! I would like to order:',
      ...lines,
      promoCode ? `Promo: ${promoCode}` : null,
      `Estimated Total: ${formatMoney(cartSummary.totalInr, cartSummary.totalUsd)}`
    ]
      .filter(Boolean)
      .join('\n');
  };

  const openQuickView = (product) => {
    setQuickProduct(product);
    setQuickVariantId(product.variants[0].id);
  };

  return (
    <>
      {/* =====================================================================
          E-COMMERCE STORE & GROWTH KITS
         ===================================================================== */}
      <section className="cs-section" id="store" aria-labelledby="store-heading">
        <div className="cg-container">
          <div className="cs-header-row">
            <div>
              <span className="cg-badge">[ E-COMMERCE STORE &amp; GROWTH KITS ]</span>
              <h2 className="cg-section-title" id="store-heading" style={{ marginBottom: 0 }}>
                Turnkey Store Packages &amp; Digital Marketing Sprints
              </h2>
              <p className="cs-sub">
                Fixed-scope websites, Meta/Google Ads sprints, UI kits, and WhatsApp funnels. Add packages to your cart and send your brief directly.
              </p>
            </div>

            <div className="cs-toolbar-actions">
              <div className="cs-currency-toggle" role="group" aria-label="Currency toggle">
                <button
                  type="button"
                  className={`cs-currency-btn ${currency === 'INR' ? 'active' : ''}`}
                  onClick={() => setCurrency('INR')}
                >
                  INR (₹)
                </button>
                <button
                  type="button"
                  className={`cs-currency-btn ${currency === 'USD' ? 'active' : ''}`}
                  onClick={() => setCurrency('USD')}
                >
                  USD ($)
                </button>
              </div>

              <a
                href="/storefront.html"
                target="_blank"
                rel="noopener noreferrer"
                className="cs-btn-outline"
              >
                Editorial Storefront <ExternalLink size={14} />
              </a>

              <button type="button" className="cs-cart-trigger" onClick={() => setCartOpen(true)}>
                <ShoppingCart size={16} />
                Cart
                <span className="cs-cart-badge">{cartSummary.count}</span>
              </button>
            </div>
          </div>

          <div className="cs-promo-banner">
            <span>
              <Tag size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Use <strong>SAVE10</strong> for 10% off any order, or <strong>LAUNCH15</strong> for 15% off orders above{' '}
              {currency === 'USD' ? '$120' : '₹10,000'}.
            </span>
            <button
              type="button"
              className="cs-btn-outline"
              onClick={() => {
                setPromoInput('SAVE10');
                applyPromo('SAVE10');
                setCartOpen(true);
              }}
            >
              Apply SAVE10
            </button>
          </div>

          <div className="cs-controls-bar">
            <div className="cs-pills" role="tablist" aria-label="Filter store products">
              {['All', 'E-Commerce Packages', 'Digital Marketing', 'Templates & Kits', 'Retainers'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`cs-pill ${storeCategory === cat ? 'active' : ''}`}
                  onClick={() => setStoreCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="cs-search-sort">
              <div className="cs-search-wrap">
                <Search size={15} className="cs-search-icon" />
                <input
                  type="search"
                  className="cs-input"
                  placeholder="Search packages..."
                  value={storeSearch}
                  onChange={(e) => setStoreSearch(e.target.value)}
                  aria-label="Search store packages"
                />
              </div>

              <select
                className="cs-select"
                value={storeSort}
                onChange={(e) => setStoreSort(e.target.value)}
                aria-label="Sort store packages"
              >
                <option value="featured">Sort: Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="cs-grid">
            {filteredProducts.map((product) => {
              const v = product.variants[0];
              return (
                <article key={product.id} className="cs-card">
                  <div className="cs-card-media">
                    <img src={product.image} alt={product.name} loading="lazy" />
                    <span className={`cs-badge ${product.badgeType}`}>{product.badge}</span>
                  </div>
                  <div className="cs-card-body">
                    <div className="cs-meta-row">
                      <span>{product.category}</span>
                      <span>{product.delivery}</span>
                    </div>
                    <h3 className="cs-card-title">{product.name}</h3>
                    <p className="cs-card-summary">{product.summary}</p>
                    <div className="cs-price-row">
                      <span className="cs-price-now">
                        {formatMoney(v.inr, v.usd)}
                        {product.suffix || ''}
                      </span>
                      {v.compareInr && (
                        <span className="cs-price-compare">{formatMoney(v.compareInr, v.compareUsd)}</span>
                      )}
                    </div>
                    <div className="cs-card-actions">
                      <button
                        type="button"
                        className="cs-btn-primary"
                        onClick={() => addToCart(product.id, v.id)}
                      >
                        <Plus size={15} /> Add to Cart
                      </button>
                      <button
                        type="button"
                        className="cs-btn-outline"
                        onClick={() => openQuickView(product)}
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          CASE STUDIES & PORTFOLIO WORK
         ===================================================================== */}
      <section className="cs-section-alt" id="work" aria-labelledby="work-heading">
        <div className="cg-container">
          <div className="cs-header-row">
            <div>
              <span className="cg-badge">[ CASE STUDIES &amp; LIVE BUILDS ]</span>
              <h2 className="cg-section-title" id="work-heading" style={{ marginBottom: 0 }}>
                Selected E-Commerce &amp; Marketing Architecture
              </h2>
            </div>

            <div className="cs-pills">
              {['All', 'E-Commerce', 'Digital Marketing', 'Web Apps'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`cs-pill ${workCategory === cat ? 'active' : ''}`}
                  onClick={() => setWorkCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="cs-work-grid">
            {filteredCases.map((item) => (
              <article key={item.id} className="cs-card">
                {item.image ? (
                  <div className="cs-card-media">
                    <img src={item.image} alt={item.title} loading="lazy" />
                    <span className="cs-badge bestseller">{item.status}</span>
                  </div>
                ) : (
                  <div className="cs-graphic-cover">
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, opacity: 0.85 }}>{item.graphicLabel}</span>
                    <strong style={{ fontSize: '1.7rem' }}>{item.graphicMetric}</strong>
                    <span style={{ fontSize: '0.8rem', opacity: 0.85 }}>{item.graphicSub}</span>
                  </div>
                )}

                <div className="cs-card-body">
                  <div className="cs-meta-row">
                    <span>{item.category}</span>
                    <span>{item.status}</span>
                  </div>
                  <h3 className="cs-card-title">{item.title}</h3>
                  <p className="cs-card-summary">{item.summary}</p>
                  <div className="cs-tags">
                    {item.tags.map((t) => (
                      <span key={t} className="cs-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="cs-card-actions">
                    <button type="button" className="cs-btn-primary" onClick={() => setActiveCase(item)}>
                      View Breakdown
                    </button>
                    {item.github && (
                      <a href={item.github} target="_blank" rel="noopener noreferrer" className="cs-btn-outline">
                        GitHub <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          PROCESS & FAQ
         ===================================================================== */}
      <section className="cs-section" id="process" aria-labelledby="process-heading">
        <div className="cg-container">
          <span className="cg-badge">[ DELIVERY PROCESS &amp; FAQ ]</span>
          <h2 className="cg-section-title" id="process-heading">
            How We Ship From Brief to Revenue
          </h2>

          <div className="cs-process-grid">
            {PROCESS_STEPS.map((s) => (
              <div key={s.num} className="cs-step-card">
                <span className="cs-step-num">STEP {s.num}</span>
                <h3 className="cs-card-title" style={{ marginBottom: 8 }}>
                  {s.title}
                </h3>
                <p className="cs-card-summary">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="cs-faq-list" id="faq">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="cs-faq-item">
                  <button
                    type="button"
                    className="cs-faq-btn"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {isOpen && <div className="cs-faq-ans">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          QUICK VIEW MODAL
         ===================================================================== */}
      {quickProduct && (
        <div className="cs-overlay" role="dialog" aria-modal="true" onClick={() => setQuickProduct(null)}>
          <div className="cs-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cs-header-row" style={{ marginBottom: 12 }}>
              <div>
                <span className="cg-badge">{quickProduct.category}</span>
                <h3 className="cs-card-title" style={{ fontSize: '1.3rem', marginTop: 6 }}>
                  {quickProduct.name}
                </h3>
              </div>
              <button type="button" className="cs-icon-btn" onClick={() => setQuickProduct(null)} aria-label="Close">
                <X size={16} />
              </button>
            </div>

            <p className="cs-card-summary" style={{ marginBottom: 14 }}>
              {quickProduct.description}
            </p>

            <strong style={{ fontSize: '0.86rem' }}>Select Tier / Variant:</strong>
            <div className="cs-variant-list">
              {quickProduct.variants.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  className={`cs-variant-btn ${quickVariantId === v.id ? 'active' : ''}`}
                  onClick={() => setQuickVariantId(v.id)}
                >
                  <span>{v.label}</span>
                  <span>
                    {formatMoney(v.inr, v.usd)}
                    {quickProduct.suffix || ''}
                  </span>
                </button>
              ))}
            </div>

            <strong style={{ fontSize: '0.86rem' }}>Included Deliverables:</strong>
            <ul style={{ paddingLeft: 18, margin: '8px 0 18px', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
              {quickProduct.deliverables.map((d) => (
                <li key={d} style={{ marginBottom: 4 }}>
                  <Check size={13} style={{ color: 'var(--cg-blue)', marginRight: 6, verticalAlign: 'middle' }} />
                  {d}
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="cs-btn-primary"
              style={{ width: '100%', padding: '12px' }}
              onClick={() => {
                addToCart(quickProduct.id, quickVariantId || quickProduct.variants[0].id);
                setQuickProduct(null);
              }}
            >
              Add Selected Tier to Cart
            </button>
          </div>
        </div>
      )}

      {/* =====================================================================
          CASE STUDY MODAL
         ===================================================================== */}
      {activeCase && (
        <div className="cs-overlay" role="dialog" aria-modal="true" onClick={() => setActiveCase(null)}>
          <div className="cs-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cs-header-row" style={{ marginBottom: 12 }}>
              <div>
                <span className="cg-badge">{activeCase.category}</span>
                <h3 className="cs-card-title" style={{ fontSize: '1.3rem', marginTop: 6 }}>
                  {activeCase.title}
                </h3>
              </div>
              <button type="button" className="cs-icon-btn" onClick={() => setActiveCase(null)} aria-label="Close">
                <X size={16} />
              </button>
            </div>
            <p className="cs-card-summary" style={{ marginBottom: 12 }}>
              <strong>Challenge:</strong> {activeCase.challenge}
            </p>
            <p className="cs-card-summary" style={{ marginBottom: 14 }}>
              <strong>Approach:</strong> {activeCase.approach}
            </p>
            <strong style={{ fontSize: '0.86rem' }}>Key Deliverables:</strong>
            <ul style={{ paddingLeft: 18, margin: '8px 0 14px', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
              {activeCase.deliverables.map((d) => (
                <li key={d} style={{ marginBottom: 4 }}>
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* =====================================================================
          SLIDE-OVER SHOPPING CART DRAWER
         ===================================================================== */}
      {cartOpen && (
        <div className="cs-drawer-overlay" role="dialog" aria-modal="true" onClick={() => setCartOpen(false)}>
          <div className="cs-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cs-header-row" style={{ marginBottom: 4 }}>
              <h3 className="cs-card-title" style={{ fontSize: '1.15rem' }}>
                Your Package Cart ({cartSummary.count})
              </h3>
              <button type="button" className="cs-icon-btn" onClick={() => setCartOpen(false)} aria-label="Close cart">
                <X size={16} />
              </button>
            </div>

            <div className="cs-drawer-items">
              {cartSummary.items.length === 0 ? (
                <p className="cs-card-summary">Your cart is empty. Add a store package or growth sprint to get started.</p>
              ) : (
                cartSummary.items.map((item) => (
                  <div key={`${item.productId}-${item.variantId}`} className="cs-cart-item">
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <strong style={{ fontSize: '0.9rem' }}>{item.product.name}</strong>
                      <button
                        type="button"
                        className="cs-icon-btn"
                        aria-label="Remove item"
                        onClick={() => updateQty(item.productId, item.variantId, -item.qty)}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                      {item.variant.label}
                    </div>
                    <div className="cs-qty-row">
                      <div className="cs-qty-ctrl">
                        <button
                          type="button"
                          className="cs-icon-btn"
                          onClick={() => updateQty(item.productId, item.variantId, -1)}
                        >
                          <Minus size={13} />
                        </button>
                        <span style={{ fontWeight: 700, fontSize: '0.88rem' }}>{item.qty}</span>
                        <button
                          type="button"
                          className="cs-icon-btn"
                          onClick={() => updateQty(item.productId, item.variantId, 1)}
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      <strong style={{ fontSize: '0.92rem' }}>
                        {formatMoney(item.variant.inr * item.qty, item.variant.usd * item.qty)}
                      </strong>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cartSummary.items.length > 0 && (
              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: 14 }}>
                <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                  <input
                    type="text"
                    className="cs-input"
                    style={{ flex: 1, minWidth: 0, paddingLeft: 12 }}
                    placeholder="Promo code (SAVE10 / LAUNCH15)"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                  />
                  <button type="button" className="cs-btn-outline" onClick={() => applyPromo()}>
                    Apply
                  </button>
                </div>
                {promoMsg && <div style={{ fontSize: '0.78rem', color: 'var(--cg-blue)', marginBottom: 8 }}>{promoMsg}</div>}

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', marginBottom: 4 }}>
                  <span>Subtotal</span>
                  <span>{formatMoney(cartSummary.subtotalInr, cartSummary.subtotalUsd)}</span>
                </div>
                {cartSummary.discountInr > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', color: '#0d9488', marginBottom: 4 }}>
                    <span>Discount ({promoCode})</span>
                    <span>-{formatMoney(cartSummary.discountInr, cartSummary.discountUsd)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '1.05rem', marginBottom: 14 }}>
                  <span>Total</span>
                  <span>{formatMoney(cartSummary.totalInr, cartSummary.totalUsd)}</span>
                </div>

                <div style={{ display: 'grid', gap: 8 }}>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildOrderText())}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cs-btn-primary"
                    style={{ textDecoration: 'none', padding: '11px' }}
                  >
                    Order via WhatsApp
                  </a>
                  <a
                    href={`mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent('New Package Order Inquiry')}&body=${encodeURIComponent(buildOrderText())}`}
                    className="cs-btn-outline"
                    style={{ padding: '10px' }}
                  >
                    Send Order via Email
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
