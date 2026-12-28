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
import FoldSend from './FoldSend';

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
    id: 'pkg-social-handling',
    name: 'Full Social Media & Content Handling',
    category: 'Social Media',
    badge: 'Bestseller',
    badgeType: 'bestseller',
    image: '/images/store/store-whatsapp.jpg',
    delivery: 'Monthly Retainer',
    summary: 'Complete Instagram, Facebook & LinkedIn management with content calendars, Reels, carousels, captions & DM handling.',
    description: 'Built for businesses and organizations that want consistent daily brand presence, audience trust, and inbound sales inquiries.',
    deliverables: [
      'Monthly content strategy & posting calendar (12–20 posts/Reels)',
      'Custom graphic posts, carousel copywriting & Reels direction',
      'Hashtag research, bio optimization & highlight covers',
      'Active comment & DM lead-routing workflow',
      'Monthly reach, engagement & lead-growth report'
    ],
    suffix: '/mo',
    variants: [
      { id: 'starter-sm', label: 'Starter (12 Posts/Reels + Handling)', inr: 10000, usd: 120, compareInr: 13500, compareUsd: 160 },
      { id: 'growth-sm', label: 'Growth (20 Posts/Reels + 2 Platforms)', inr: 16500, usd: 199, compareInr: 21000, compareUsd: 250 }
    ]
  },
  {
    id: 'pkg-paid-ads-sprint',
    name: 'Meta & Google Ads Sales Sprint',
    category: 'Digital Marketing',
    badge: 'Popular',
    badgeType: 'popular',
    image: '/images/store/store-ads.jpg',
    delivery: '30-Day Sprint',
    summary: 'Performance ad campaigns engineered to hit monthly lead and sales targets with Pixel tracking and weekly optimization.',
    description: 'Disciplined paid acquisition across Meta (Instagram/Facebook) and Google Search so every rupee/dollar of ad spend is tracked.',
    deliverables: [
      'Offer positioning, funnel map & audience targeting strategy',
      'Campaign setup (cold prospecting, retargeting & search)',
      'Meta Pixel / Conversion API & UTM tracking validation',
      'High-converting ad copy & creative angle variants',
      '4 weekly ROAS, CPL & sales-target performance reports'
    ],
    variants: [
      { id: 'single', label: 'Single Channel (Meta OR Google)', inr: 12000, usd: 145, compareInr: 15000, compareUsd: 180 },
      { id: 'omni', label: 'Omnichannel (Meta + Google)', inr: 19500, usd: 235, compareInr: 24000, compareUsd: 290 }
    ]
  },
  {
    id: 'pkg-landing-page',
    name: 'Conversion-First Website / Landing Page',
    category: 'Conversion Websites',
    badge: 'Fast Turnaround',
    badgeType: 'default',
    image: '/images/store/store-landing.jpg',
    delivery: '5-7 Days Delivery',
    summary: 'High-converting sales or lead-generation website tailored for Meta/Google ad clicks and instant WhatsApp inquiries.',
    description: 'Ideal for businesses running ads or social campaigns that need a trustworthy destination to convert visitors into booked leads or orders.',
    deliverables: [
      'Mobile-first hero, offer proof, FAQ & direct CTA flow',
      'Lead form + instant WhatsApp inquiry handoff',
      'Fast page speed & on-page SEO setup',
      'Meta Pixel & Google Analytics event hooks'
    ],
    variants: [
      { id: 'standard', label: 'Conversion Landing Page', inr: 7500, usd: 90, compareInr: 9500, compareUsd: 115 },
      { id: 'business-site', label: 'Full Business Website (5+ Pages)', inr: 18000, usd: 220, compareInr: 22000, compareUsd: 270 }
    ]
  },
  {
    id: 'pkg-whatsapp-funnel',
    name: 'WhatsApp & DM Sales Funnel Setup',
    category: 'Digital Marketing',
    badge: 'Popular',
    badgeType: 'popular',
    image: '/images/store/store-uikit.jpg',
    delivery: '3-5 Days Delivery',
    summary: 'Turn Instagram DMs and click-to-WhatsApp ads into organized sales with catalog setup and follow-up scripts.',
    description: 'Designed for retail, clinics, service brands, and D2C businesses where buyers confirm quotes or orders over WhatsApp.',
    deliverables: [
      'WhatsApp Business profile & catalog setup (up to 30 items)',
      'Sales-closing quick-reply script bank & follow-up flows',
      'Click-to-WhatsApp ad & website routing setup',
      'Lead & order tracking sheet template'
    ],
    variants: [
      { id: 'core', label: 'Core Funnel & Scripts', inr: 6500, usd: 79, compareInr: 8500, compareUsd: 102 },
      { id: 'ads-combo', label: 'Funnel + CTWA Ad Launch', inr: 11500, usd: 138, compareInr: 14500, compareUsd: 175 }
    ]
  },
  {
    id: 'pkg-seo-audit',
    name: 'Local SEO & Google Business Growth Pack',
    category: 'Digital Marketing',
    badge: 'New',
    badgeType: 'default',
    image: '/images/store/store-seo.jpg',
    delivery: '4-5 Days Delivery',
    summary: 'Rank higher on Google Search & Maps with keyword mapping, Google Business Profile optimization, and on-page fixes.',
    description: 'Capture high-intent local and organic buyers searching for your products or services without paying for every click.',
    deliverables: [
      'Google Business Profile optimization & post plan',
      'Commercial keyword map (30-50 buyer-intent terms)',
      'On-page meta titles, headings & speed checklist',
      'Actionable 30-day organic ranking roadmap'
    ],
    variants: [
      { id: 'audit-only', label: 'Audit & Action Roadmap', inr: 5500, usd: 65, compareInr: 7500, compareUsd: 90 },
      { id: 'audit-fix', label: 'Audit + Full Implementation', inr: 10500, usd: 125, compareInr: 13500, compareUsd: 162 }
    ]
  },
  {
    id: 'retainer-monthly-growth',
    name: 'All-in-One Sales & Social Growth Retainer',
    category: 'Retainers',
    badge: 'Best Value',
    badgeType: 'bestseller',
    image: '/images/store/store-retainer.jpg',
    delivery: 'Recurring Monthly',
    summary: 'Dedicated freelance partner handling your social media, content, Meta/Google Ads, and landing page optimization.',
    description: 'Built for organizations that want one accountable growth partner focused on hitting monthly lead and sales targets.',
    deliverables: [
      'Full social media content & posting (Instagram + Facebook/LinkedIn)',
      'Active Meta & Google Ads campaign management & optimization',
      'Landing page & WhatsApp funnel conversion improvements',
      'Bi-weekly strategy call + transparent sales/KPI reporting'
    ],
    suffix: '/mo',
    variants: [
      { id: 'essentials', label: 'Growth (Social + Meta Ads)', inr: 18500, usd: 225, compareInr: 23000, compareUsd: 275 },
      { id: 'scale', label: 'Scale (Social + Omni Ads + Web CRO)', inr: 28000, usd: 340, compareInr: 34000, compareUsd: 410 }
    ]
  }
];

const CASE_STUDIES = [
  {
    id: 'case-social-engine',
    title: 'Multi-Channel Social & Reels Growth System',
    category: 'Social Media',
    status: 'Growth Blueprint',
    image: '/images/store/store-whatsapp.jpg',
    summary: 'Structured content calendar, hook-driven Reels, and DM-to-WhatsApp routing built to turn followers into daily inquiries.',
    tags: ['Social Handling', 'Reels Strategy', 'DM Funnel'],
    challenge: 'Businesses post inconsistently without a clear offer hook, resulting in low reach and zero inbound sales inquiries.',
    approach: 'Built a repeatable 4-pillar content system (Authority, Proof, Offer, Behind-the-Scenes) paired with clear DM and bio conversion CTAs.',
    deliverables: ['30-day content calendar & hook templates', 'Bio, highlights & link-in-bio funnel', 'DM-to-WhatsApp lead qualification script'],
    github: ''
  },
  {
    id: 'case-paid-funnel',
    title: 'Local Brand Meta & Search Sales Funnel',
    category: 'Digital Marketing',
    status: 'Growth Blueprint',
    image: '/images/store/store-ads.jpg',
    summary: 'Full-funnel paid acquisition architecture connecting Meta discovery reels, high-intent Google search, and retargeting.',
    tags: ['Meta Ads', 'Google Search', 'Sales Target ROI'],
    challenge: 'Small businesses burn ad budget on un-tracked boosted posts with zero separation between cold and ready-to-buy audiences.',
    approach: 'Built a three-stage funnel: hook creatives for cold traffic, high-intent search for active buyers, and 14-day objection-handling retargeting.',
    deliverables: ['Campaign naming & UTM tracking standard', 'Audience segmentation matrix', 'Weekly CPL / ROAS & sales-target tracker'],
    github: ''
  },
  {
    id: 'case-d2c-store',
    title: 'D2C Storefront & Conversion Landing Flow',
    category: 'Conversion Websites',
    status: 'Live Architecture',
    image: '/images/store/case-d2c.jpg',
    summary: 'Fast mobile-first website & checkout architecture designed to convert social and ad traffic into paid orders.',
    tags: ['Conversion Web', 'WhatsApp Recovery', 'CRO'],
    challenge: 'Mobile shoppers from Instagram ads bounce when landing pages load slowly or hide pricing and delivery reassurance.',
    approach: 'Engineered a fast, trust-first landing & product flow with clear value propositions, social proof, and one-click WhatsApp confirmation.',
    deliverables: ['High-converting landing & product layout', 'Pixel & analytics event setup', 'Abandoned-cart WhatsApp follow-up sequence'],
    github: ''
  }
];

const PROCESS_STEPS = [
  { num: '01', title: 'Audit & Sales Target', desc: 'Align on your monthly revenue/lead targets, ideal customers, and current social or ad gaps.' },
  { num: '02', title: 'Content & Funnel Plan', desc: 'Build your monthly content calendar, ad angles, and conversion website/WhatsApp flow.' },
  { num: '03', title: 'Daily Execution & Ads', desc: 'Publish Reels/posts, manage community DMs, and launch tracked Meta & Google campaigns.' },
  { num: '04', title: 'Optimize & Scale ROI', desc: 'Review weekly CPL, ROAS, and conversion data to double down on what drives sales.' }
];

const FAQS = [
  {
    q: 'What types of businesses or organizations do you handle?',
    a: 'I work with retail & D2C brands, local businesses, clinics, startups, educational institutes, and service organizations looking for consistent social media handling and measurable sales growth.'
  },
  {
    q: 'Do you handle both content creation and paid ads?',
    a: 'Yes. You can book Social Media & Content Handling on its own, Meta/Google Ads Sprints, or the All-in-One Retainer that combines content, ads, and conversion landing pages.'
  },
  {
    q: 'How do promo codes SAVE10 and LAUNCH15 work?',
    a: 'Apply SAVE10 in the cart drawer for 10% off any package. Orders of Rs. 10,000+ (or $120+) qualify for LAUNCH15 for 15% off.'
  },
  {
    q: 'Do you also build websites or landing pages for ad campaigns?',
    a: 'Yes — as a supporting service, I build fast, mobile-first conversion websites and landing pages connected to your Meta Pixel, Google Analytics, and WhatsApp lead flow.'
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
              <span className="cg-badge">[ GROWTH PACKAGES &amp; RETAINERS ]</span>
              <h2 className="cg-section-title" id="store-heading" style={{ marginBottom: 0 }}>
                Social Media Handling, Ads Sprints &amp; Conversion Websites
              </h2>
              <p className="cs-sub">
                Fixed-scope monthly social media management, Meta/Google Ads sprints, WhatsApp funnels, and landing pages built to hit your sales targets.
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
              {['All', 'Social Media', 'Digital Marketing', 'Conversion Websites', 'Retainers'].map((cat) => (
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
              {['All', 'Social Media', 'Digital Marketing', 'Conversion Websites'].map((cat) => (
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

                <div style={{ display: 'grid', gap: 10, justifyItems: 'stretch' }}>
                  <FoldSend
                    label="Order via WhatsApp"
                    pendingLabel="Preparing"
                    successLabel="Opened"
                    background="#0070AD"
                    color="#FFFFFF"
                    width={376}
                    height={46}
                    radius={10}
                    onSend={() => {
                      window.open(
                        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildOrderText())}`,
                        '_blank',
                        'noopener,noreferrer'
                      );
                      return Promise.resolve();
                    }}
                  />
                  <FoldSend
                    label="Send Order via Email"
                    pendingLabel="Opening"
                    successLabel="Drafted"
                    background="#0D2B4E"
                    color="#FFFFFF"
                    width={376}
                    height={44}
                    radius={10}
                    onSend={() => {
                      window.open(
                        `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent('New Package Order Inquiry')}&body=${encodeURIComponent(buildOrderText())}`,
                        '_blank'
                      );
                      return Promise.resolve();
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
