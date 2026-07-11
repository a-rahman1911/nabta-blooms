/* ---------------------------------------------------------------------------
   Nabta Blooms — product catalogue + renderers
   Edit this file to add, remove, or rename products. Each page picks up the
   change automatically.
--------------------------------------------------------------------------- */

/* Bedding variants reused across all sateen bedding products.
   Edit here to change the options on every bedding detail page at once. */
const BEDDING_VARIANTS = [
  { id: 'fitted-sheet', name: 'Fitted Sheet', note: 'One piece' },
  { id: 'flat-sheet',   name: 'Flat Sheet',       note: 'One piece' },
  { id: 'duvet-cover',  name: 'Duvet Cover',          note: 'One piece' },
  { id: 'sheet-set',    name: 'Sheet & Pillowcase Set', note: 'Sheet + 2 pillowcases' },
  { id: 'full-set',     name: 'Complete Set',       note: 'Sheet + duvet cover + pillowcases' }
];

/* Towel sizes for the 600 GSM Terry product — sourced from the
   manufacturer's spec table. */
const TERRY_TOWEL_SIZES = [
  { name: 'Washcloth', dims: '30 × 30 cm',   gsm: 600, weight: '54 g',   perSet: 6 },
  { name: 'Hand Towel', dims: '50 × 100 cm',  gsm: 600, weight: '168 g',  perSet: 1 },
  { name: 'Bath Towel', dims: '70 × 140 cm', gsm: 600, weight: '588 g', perSet: 1 },
  { name: 'Bath Sheet', dims: '100 × 200 cm', gsm: 600, weight: '1000 g', perSet: 1 }
];

window.NABTA_PRODUCTS = [
  // Heritage = 100% Egyptian cotton
  {
    id: 'heritage-300',
    name: 'Sateen - 300 TC',
    line: 'Heritage',
    image: '../images/products/heritage_300_tc_sateen.png',
    images: ['../images/products/heritage_300_tc_sateen.png', '../images/products/heritage-300/02.png', '../images/products/heritage-300/03.png', '../images/products/heritage-300/04.png'],
    featured: true,
    description: 'Long-staple Egyptian cotton sheets with sateen weave at 300 TC — silky softness and refined sheen for an elegant hotel experience.',
    specs: [
      { label: 'Material', value: '100% long-staple Egyptian cotton' },
      { label: 'Weave', value: 'Sateen' },
      { label: 'Thread count', value: '300 TC' },
      { label: 'Use', value: 'Hotel and resort rooms' }
    ],
    variants: BEDDING_VARIANTS
  },
  {
    id: 'heritage-600',
    name: 'Sateen - 600 TC',
    line: 'Heritage',
    image: '../images/products/heritage_600_tc_sateen.png',
    images: ['../images/products/heritage_600_tc_sateen.png', '../images/products/heritage-600/02.png', '../images/products/heritage-600/03.png', '../images/products/heritage-600/04.png'],
    featured: true,
    description: 'The premium tier of the Heritage Collection — long-staple Egyptian cotton at 600 TC with high-density sateen weave, delivering a silky touch and exceptional appearance stability.',
    specs: [
      { label: 'Material', value: '100% long-staple Egyptian cotton' },
      { label: 'Weave', value: 'Sateen' },
      { label: 'Thread count', value: '600 TC' },
      { label: 'Use', value: 'Suites and premium tier' }
    ],
    variants: BEDDING_VARIANTS
  },

  // Signature = 100% cotton (not Egyptian)
  {
    id: 'sig-stripe-300',
    name: 'Sateen - 300 TC - Striped',
    line: 'Signature',
    image: '../images/products/signature_stripe_300_tc_sateen.png',
    images: ['../images/products/signature_stripe_300_tc_sateen.png', '../images/products/sig-stripe-300/02.png', '../images/products/sig-stripe-300/03.png', '../images/products/sig-stripe-300/04.png'],
    featured: true,
    description: 'Striped sateen sheets at 300 TC — a classic hotel touch with a soft feel and distinctive look suited to modern hotels and resorts.',
    specs: [
      { label: 'Material', value: '100% cotton' },
      { label: 'Weave', value: 'Satin Stripe' },
      { label: 'Thread count', value: '300 TC' },
      { label: 'Use', value: 'Standard hotel rooms' }
    ],
    variants: BEDDING_VARIANTS
  },
  {
    id: 'sig-400',
    name: 'Sateen - 400 TC',
    line: 'Signature',
    image: '../images/products/signature_400_tc_sateen.png',
    images: ['../images/products/signature_400_tc_sateen.png', '../images/products/sig-400/02.png', '../images/products/sig-400/03.png', '../images/products/sig-400/04.png'],
    featured: true,
    description: '400 TC dense sateen weave with a luxurious soft touch — an excellent balance of comfort and durability for daily use.',
    specs: [
      { label: 'Material', value: '100% cotton' },
      { label: 'Weave', value: 'Sateen' },
      { label: 'Thread count', value: '400 TC' },
      { label: 'Use', value: '4- and 5-star hotels' }
    ],
    variants: BEDDING_VARIANTS
  },
  {
    id: 'sig-300',
    name: 'Sateen - 300 TC',
    line: 'Signature',
    image: '../images/products/signature_300_tc_sateen.png',
    images: ['../images/products/signature_300_tc_sateen.png', '../images/products/sig-300/02.png', '../images/products/sig-300/03.png', '../images/products/sig-300/04.png'],
    featured: true,
    description: 'The classic option from Signature — 100% cotton sateen at 300 TC delivering a soft feel and an elegant look across guest rooms.',
    specs: [
      { label: 'Material', value: '100% cotton' },
      { label: 'Weave', value: 'Sateen' },
      { label: 'Thread count', value: '300 TC' },
      { label: 'Use', value: 'Standard hotel rooms' }
    ],
    variants: BEDDING_VARIANTS
  },
  {
    id: 'sig-233',
    name: 'Sateen - 233 TC',
    line: 'Signature',
    image: '../images/products/signature_233_tc_sateen.png',
    images: ['../images/products/signature_233_tc_sateen.png', '../images/products/sig-233/02.png', '../images/products/sig-233/03.png', '../images/products/sig-233/04.png'],
    featured: true,
    description: '233 TC — a practical, economical option for heavy daily use, while preserving the softness of 100% natural cotton.',
    specs: [
      { label: 'Material', value: '100% cotton' },
      { label: 'Weave', value: 'Sateen' },
      { label: 'Thread count', value: '233 TC' },
      { label: 'Use', value: 'Heavy daily use' }
    ],
    variants: BEDDING_VARIANTS
  },
  {
    id: 'sig-terry-600',
    name: 'Terry Towels - 600 GSM',
    line: 'Signature',
    image: '../images/products/signature_600_gsm_terry_towels.png',
    images: ['../images/products/sig-terry-600/01.png', '../images/products/sig-terry-600/02.png', '../images/products/sig-terry-600/03.png', '../images/products/sig-terry-600/04.png', '../images/products/sig-terry-600/05.png'],
    featured: true,
    description: '100% natural cotton terry towels at 600 GSM — high density, excellent absorbency, and durability that withstands repeated hotel washing. Available in several sizes for hotel bathrooms.',
    specs: [
      { label: 'Material', value: '100% cotton' },
      { label: 'Weave', value: 'Terry' },
      { label: 'Weight', value: '600 GSM' },
      { label: 'Use', value: 'Hotel and resort bathrooms' }
    ],
    towelSizes: TERRY_TOWEL_SIZES
  }
];

/* --- helpers ------------------------------------------------------------- */

const COTTON_BADGE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="img"><path d="M22.02 11.1641C21.887 10.8979 21.6914 10.668 21.45 10.4941L20.12 9.49407C20.0508 9.44637 20.0011 9.37538 19.98 9.29407C19.9501 9.21341 19.9501 9.12473 19.98 9.04407L20.53 7.41407C20.6183 7.12255 20.6388 6.81472 20.59 6.51407C20.5443 6.20776 20.4203 5.91844 20.23 5.67407C20.047 5.42947 19.8066 5.23371 19.53 5.10407C19.2654 4.97702 18.9731 4.91856 18.68 4.93407H17.18C17.0913 4.93299 17.0053 4.90317 16.935 4.84908C16.8647 4.79498 16.8138 4.71954 16.79 4.63407L16.36 3.13407C16.2762 2.83008 16.1182 2.55172 15.9 2.32407C15.6817 2.10227 15.4146 1.93449 15.12 1.83407C14.8222 1.74269 14.5071 1.72215 14.2 1.77407C13.8956 1.83435 13.6107 1.96825 13.37 2.16407L12.23 3.06407C12.1668 3.12102 12.085 3.15302 12 3.15407C11.9232 3.16141 11.8461 3.14388 11.78 3.10407L10.65 2.20407C10.418 2.0145 10.1435 1.88409 9.84999 1.82407C9.5607 1.7552 9.25928 1.7552 8.96999 1.82407C8.6796 1.90358 8.41225 2.05096 8.18999 2.25407C7.96246 2.47547 7.78809 2.74557 7.67999 3.04407L7.24999 4.55407C7.22816 4.64309 7.17489 4.72123 7.09999 4.77407C7.02131 4.82904 6.92548 4.85389 6.82999 4.84407H5.40999C5.10314 4.83126 4.79775 4.89302 4.51999 5.02407C4.23839 5.15008 3.9939 5.34636 3.80999 5.59407C3.62491 5.83771 3.50141 6.12245 3.44999 6.42407C3.39999 6.71707 3.41999 7.01907 3.50999 7.30407L3.99999 8.99307C4.02577 9.07337 4.02616 9.15967 4.00111 9.24019C3.97606 9.32072 3.92678 9.39157 3.85999 9.44307L2.52999 10.4431C2.28799 10.6231 2.08999 10.8551 1.94999 11.1231C1.81862 11.3889 1.75027 11.6815 1.75027 11.9781C1.75027 12.2746 1.81862 12.5672 1.94999 12.8331C2.08956 13.1006 2.28784 13.3331 2.52999 13.5131L3.85999 14.5131C3.92678 14.5646 3.97606 14.6354 4.00111 14.7159C4.02616 14.7965 4.02577 14.8828 3.99999 14.9631L3.44999 16.5931C3.35683 16.887 3.33288 17.1984 3.37999 17.5031C3.42999 17.8011 3.55399 18.0831 3.73999 18.3231C3.92299 18.5731 4.16799 18.7731 4.44999 18.9031C4.71499 19.0291 5.00699 19.0871 5.29999 19.0731H6.78999C6.88018 19.0692 6.96881 19.0976 7.03999 19.1531C7.11187 19.2025 7.162 19.2777 7.17999 19.3631L7.60999 20.8731C7.69887 21.1719 7.85639 21.4459 8.06999 21.6731C8.39611 22.0127 8.83727 22.2184 9.30708 22.2498C9.77689 22.2813 10.2415 22.1362 10.61 21.8431L11.76 20.9331C11.8294 20.8771 11.9158 20.8465 12.005 20.8465C12.0942 20.8465 12.1806 20.8771 12.25 20.9331L13.38 21.8331C13.62 22.0351 13.91 22.1701 14.22 22.2231C14.3333 22.2331 14.4467 22.2331 14.56 22.2231C14.7568 22.2233 14.9525 22.1929 15.14 22.1331C15.4369 22.0397 15.7058 21.8738 15.9223 21.6503C16.1388 21.4268 16.2961 21.1528 16.38 20.8531L16.82 19.3331C16.838 19.2477 16.8881 19.1725 16.96 19.1231C17.0373 19.0646 17.1333 19.0361 17.23 19.0431H18.66C18.9658 19.0552 19.2702 18.9971 19.55 18.8731C19.8258 18.7415 20.066 18.5457 20.2504 18.3021C20.4349 18.0585 20.5582 17.7742 20.61 17.4731C20.6626 17.1653 20.6386 16.8493 20.54 16.5531L20 14.9331C19.9701 14.8524 19.9701 14.7637 20 14.6831C20.0211 14.6018 20.0708 14.5308 20.14 14.4831L21.47 13.4831C21.711 13.3046 21.9063 13.0715 22.04 12.8031C22.1805 12.5384 22.2527 12.2427 22.25 11.9431C22.2305 11.6695 22.1521 11.4044 22.02 11.1641ZM16.58 10.4031L12.16 14.8231C11.9889 14.9907 11.789 15.1261 11.57 15.2231C11.348 15.3131 11.11 15.3611 10.87 15.3631C10.6253 15.3648 10.3831 15.3136 10.16 15.2131C9.93629 15.1193 9.73263 14.9835 9.55999 14.8131L7.37999 12.6231C7.21617 12.4318 7.13056 12.1857 7.14028 11.934C7.15 11.6823 7.25434 11.4436 7.43243 11.2655C7.61052 11.0874 7.84926 10.9831 8.10094 10.9734C8.35262 10.9636 8.59869 11.0492 8.78999 11.2131L10.87 13.2931L15.17 8.98307C15.3574 8.79682 15.6108 8.69228 15.875 8.69228C16.1392 8.69228 16.3926 8.79682 16.58 8.98307C16.6799 9.07661 16.7596 9.18966 16.814 9.31523C16.8685 9.4408 16.8965 9.57621 16.8965 9.71307C16.8965 9.84993 16.8685 9.98534 16.814 10.1109C16.7596 10.2365 16.6799 10.3495 16.58 10.4431V10.4031Z" fill="currentColor"></path></svg>`;

function badgeForLine(line) {
  return line === 'Heritage' ? '100% Egyptian cotton' : '100% natural cotton';
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }[c]));
}

/* --- product card grid --------------------------------------------------- */

function productHref(p) {
  return `detail_products.html#${encodeURIComponent(p.id)}`;
}

function renderProductCards(selector, products) {
  const container = document.querySelector(selector);
  if (!container) return;
  container.innerHTML = products.map(p => `
    <div role="listitem" class="w-dyn-item">
      <a href="${productHref(p)}" class="section_prodcuts-card w-inline-block">
        <img src="${p.image}" loading="lazy" alt="${escapeHtml(p.name)}" class="section_prodcuts-card-image">
        <h4>${escapeHtml(p.name)}</h4>
        <div class="section_choose-icons-text">
          <div class="icon-embed-24px w-embed">${COTTON_BADGE_SVG}</div>
          <div class="text-size-regular">${badgeForLine(p.line)}</div>
        </div>
      </a>
    </div>
  `).join('');
}

/* --- product detail page ------------------------------------------------- */

function getProductFromUrl() {
  // Support both `#heritage-600` (preferred — works in the preview pane) and
  // legacy `?id=heritage-600` query strings, plus `#id=heritage-600`.
  let id = null;

  if (window.location.hash) {
    const raw = window.location.hash.slice(1);
    if (raw.includes('=')) {
      const hashParams = new URLSearchParams(raw);
      id = hashParams.get('id');
    } else {
      id = decodeURIComponent(raw);
    }
  }

  if (!id && window.location.search) {
    id = new URLSearchParams(window.location.search).get('id');
  }

  if (!id) return null;
  return window.NABTA_PRODUCTS.find(p => p.id === id) || null;
}

function renderProductDetail() {
  let product = getProductFromUrl();
  if (!product) {
    // Fall back to the first featured product so the page always renders
    // (handy when the file is opened directly without a hash or id).
    product = window.NABTA_PRODUCTS.find(p => p.featured) || window.NABTA_PRODUCTS[0];
    if (!product) return;
  }

  // Page <title>
  document.title = `${product.name} | Nabta Blooms`;

  // Breadcrumb: second link is the product name
  const breadcrumbProduct = document.querySelector('[data-product-breadcrumb]');
  if (breadcrumbProduct) breadcrumbProduct.textContent = product.name;

  // Breadcrumb: first link goes to the matching catalogue page
  const breadcrumbCategory = document.querySelector('[data-product-breadcrumb-category]');
  if (breadcrumbCategory) {
    const catalogue = product.line === 'Heritage' ? 'qtn-100-msry.html' : 'qtn-100.html';
    breadcrumbCategory.setAttribute('href', catalogue);
    breadcrumbCategory.textContent = product.line === 'Heritage' ? 'Heritage Collection' : 'Signature Collection';
  }

  // Main heading
  const heading = document.querySelector('[data-product-name]');
  if (heading) heading.textContent = product.name;

  // Description tab body
  const desc = document.querySelector('[data-product-description]');
  if (desc) desc.textContent = product.description || '';

  // Details tab body — render a spec list
  const details = document.querySelector('[data-product-details]');
  if (details && product.specs) {
    let html = `
      <ul class="product-specs">
        ${product.specs.map(s => `
          <li class="product-specs-row">
            <span class="product-specs-label">${escapeHtml(s.label)}</span>
            <span class="product-specs-value">${escapeHtml(s.value)}</span>
          </li>
        `).join('')}
      </ul>
    `;

    // If this product has towel sizes, render the spec table after the specs list
    if (product.towelSizes && product.towelSizes.length) {
      html += `
        <div class="product-sizes-block">
          <div class="product-sizes-title">Available Sizes</div>
          <div class="product-sizes-table-wrap">
            <table class="product-sizes-table">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Size</th>
                  <th>Density (GSM)</th>
                  <th>Weight</th>
                  <th>Pieces per Set</th>
                </tr>
              </thead>
              <tbody>
                ${product.towelSizes.map(t => `
                  <tr>
                    <td>${escapeHtml(t.name)}</td>
                    <td>${escapeHtml(t.dims)}</td>
                    <td>${escapeHtml(String(t.gsm))}</td>
                    <td>${escapeHtml(t.weight)}</td>
                    <td>${escapeHtml(String(t.perSet))}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    details.innerHTML = html;
  }

  // Variants section (bedding) or sizes section (towels)
  renderProductOptions(product);

  // Image gallery
  renderProductGallery(product);

  // Order-now button — pass product id to the contact form
  const orderBtn = document.querySelector('[data-product-order-link]');
  if (orderBtn) {
    orderBtn.setAttribute('href', `twsl-maan.html?product=${encodeURIComponent(product.id)}`);
    orderBtn.style.opacity = '1';
  }

  // WhatsApp fast-lane (mobile bar) — prefilled with the product name
  const waBtn = document.querySelector('[data-product-wa-link]');
  if (waBtn) {
    const num = '+201222109339'.replace(/[^0-9]/g, '');
    const msg = `Hello, I'm interested in ${product.name} from Nabta Blooms and would like to ask about it and get a quote.`;
    waBtn.setAttribute('href', `https://wa.me/${num}?text=${encodeURIComponent(msg)}`);
    waBtn.dataset.waName = product.name;
    if (!waBtn.dataset.fbBound) {
      waBtn.dataset.fbBound = '1';
      waBtn.addEventListener('click', function () {
        if (typeof fbq === 'function') fbq('track', 'Contact', { content_name: waBtn.dataset.waName || '' });
      });
    }
  }

  // Meta Pixel — viewing a product page.
  if (typeof fbq === 'function') {
    fbq('track', 'ViewContent', {
      content_name: product.name,
      content_category: product.line || '',
      content_ids: [product.id],
      content_type: 'product'
    });
  }

  // Related products: all others in the same line
  const relatedContainer = document.querySelector('[data-products="related"]');
  if (relatedContainer) {
    const related = window.NABTA_PRODUCTS
      .filter(p => p.line === product.line && p.id !== product.id);
    renderProductCards('[data-products="related"]', related);
  }
}

/* --- product options (variants / towel sizes) --------------------------- */

const CFG_ICONS = {
  'fitted-sheet': '<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="9" rx="3"/><path d="M3 12h18"/></svg>',
  'flat-sheet':   '<svg viewBox="0 0 24 24"><path d="M4 9h16M4 13h16M6 9c0-2 1.5-3 6-3s6 1 6 3"/></svg>',
  'duvet-cover':  '<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 16c2 0 2-1.5 4-1.5S10 16 12 16s2-1.5 4-1.5S18 16 20 16"/></svg>',
  'sheet-set':    '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="6" rx="2"/><rect x="6" y="14" width="12" height="4" rx="2"/></svg>',
  'full-set':     '<svg viewBox="0 0 24 24"><path d="M3 17v-4a3 3 0 013-3h12a3 3 0 013 3v4M3 17h18M3 17v2M21 17v2M6 10V8a2 2 0 012-2h8a2 2 0 012 2v2"/></svg>',
  'towel':        '<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3v18M9 7h6"/></svg>'
};
const CFG_FLAG = '<span class="cfg-flag"><svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M12 8v4m0 4h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>For reference only — price on contact</span>';
const CFG_CHECK = '<svg viewBox="0 0 24 24" fill="none"><path d="M5 12l5 5L20 7" stroke="#976c20" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function cfgIcon(key) { return CFG_ICONS[key] || CFG_ICONS['full-set']; }

function cfgChipHtml(name, note, iconKey) {
  return `
    <span class="cfg-chip">
      <span class="cfg-chip-ico">${cfgIcon(iconKey)}</span>
      <span>
        <span class="cfg-chip-name">${escapeHtml(name)}</span>${note ? `<span class="cfg-chip-note"> · ${escapeHtml(note)}</span>` : ''}
      </span>
    </span>
  `;
}

function renderProductOptions(product) {
  const container = document.querySelector('[data-product-options]');
  if (!container) return;

  if (product.variants && product.variants.length) {
    container.innerHTML = `
      <div class="product-options cfg-c">
        <div class="cfg-head">
          <div>
            <p class="cfg-title">Configurations available for this product</p>
            <p class="cfg-sub">Choose the configuration that suits your property</p>
          </div>
          ${CFG_FLAG}
        </div>
        <div class="cfg-chips">
          ${product.variants.map(v => cfgChipHtml(v.name, v.note, v.id)).join('')}
        </div>
        <div class="cfg-foot">${CFG_CHECK} All configurations available in multiple sizes and colors — confirmed on contact.</div>
      </div>
    `;
  } else if (product.towelSizes && product.towelSizes.length) {
    container.innerHTML = `
      <div class="product-options cfg-c">
        <div class="cfg-head">
          <div>
            <p class="cfg-title">Available Sizes</p>
            <p class="cfg-sub">All sizes are 600 GSM</p>
          </div>
          ${CFG_FLAG}
        </div>
        <div class="cfg-chips">
          ${product.towelSizes.map(t => cfgChipHtml(t.name, `${t.dims} · ${t.weight}`, 'towel')).join('')}
        </div>
        <div class="cfg-foot">${CFG_CHECK} Final details confirmed on contact.</div>
      </div>
    `;
  } else {
    container.innerHTML = '';
  }
}

/* --- image gallery ------------------------------------------------------- */

function renderProductGallery(product) {
  const root = document.querySelector('[data-product-gallery]');
  if (!root) return;

  // Always work from an array, fall back to single image
  const images = (product.images && product.images.length) ? product.images : [product.image];

  root.innerHTML = `
    <div class="product-gallery ${images.length < 2 ? 'is-single' : ''}">
      <div class="product-gallery-main" data-gallery-main>
        ${images.map((src, i) => `
          <img src="${src}" loading="${i === 0 ? 'eager' : 'lazy'}" alt="${escapeHtml(product.name)}" class="product-gallery-main-image ${i === 0 ? 'is-active' : ''}" data-index="${i}">
        `).join('')}
      </div>
      <div class="product-gallery-thumbs" data-gallery-thumbs>
        ${images.map((src, i) => `
          <button type="button" class="product-gallery-thumb ${i === 0 ? 'is-active' : ''}" data-index="${i}">
            <img src="${src}" loading="lazy" alt="${escapeHtml(product.name)} ${i + 1}">
          </button>
        `).join('')}
      </div>
    </div>
  `;

  const mainImages = root.querySelectorAll('[data-gallery-main] .product-gallery-main-image');
  const thumbs     = root.querySelectorAll('[data-gallery-thumbs] .product-gallery-thumb');
  let current = 0;
  let timer = null;

  function show(i) {
    current = (i + images.length) % images.length;
    mainImages.forEach((el, idx) => el.classList.toggle('is-active', idx === current));
    thumbs.forEach((el, idx) => el.classList.toggle('is-active', idx === current));
  }

  function start() {
    if (images.length < 2) return;
    stop();
    timer = setInterval(() => show(current + 1), 4500);
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }

  thumbs.forEach(btn => {
    btn.addEventListener('click', () => {
      show(Number(btn.dataset.index));
      start(); // reset timer so user's click gets a full window before auto-advance
    });
  });

  // Pause on hover, resume on leave
  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', start);

  start();
}

/* --- product line-up (features tab images) ------------------------------ */

function renderProductLineup(selector, products) {
  const container = document.querySelector(selector);
  if (!container) return;
  container.innerHTML = products.map(p => `
    <a href="${productHref(p)}" class="tab-pane-cards-link" aria-label="${escapeHtml(p.name)}">
      <img src="${p.image}" loading="lazy" alt="${escapeHtml(p.name)}" class="tab-pane-cards-image">
    </a>
  `).join('');
}

/* --- contact-form product checklist ------------------------------------- */

function checklistItemHtml(p) {
  return `
    <label class="products-checklist-item">
      <input type="checkbox" name="products[]" value="${escapeHtml(p.name)} (${p.line})">
      <span class="products-checklist-check" aria-hidden="true"></span>
      <span class="products-checklist-item-name">${escapeHtml(p.name)}</span>
    </label>
  `;
}

function renderProductChecklist(selector, products) {
  const container = document.querySelector(selector);
  if (!container) return;

  const heritage  = products.filter(p => p.line === 'Heritage');
  const signature = products.filter(p => p.line === 'Signature');

  container.innerHTML = `
    <div class="products-checklist">
      <div class="products-checklist-heading">
        <div class="products-checklist-title">Products you are interested in</div>
        <div class="products-checklist-subtitle">Choose one or more products</div>
      </div>

      <div class="products-checklist-group">
        <div class="products-checklist-group-title">
          <span>Heritage Collection</span>
          <span class="products-checklist-group-meta">100% Egyptian cotton</span>
        </div>
        <div class="products-checklist-items">
          ${heritage.map(checklistItemHtml).join('')}
        </div>
      </div>

      <div class="products-checklist-group">
        <div class="products-checklist-group-title">
          <span>Signature Collection</span>
          <span class="products-checklist-group-meta">100% cotton</span>
        </div>
        <div class="products-checklist-items">
          ${signature.map(checklistItemHtml).join('')}
        </div>
      </div>

      <div class="products-checklist-group">
        <div class="products-checklist-items">
          <label class="products-checklist-item is-other">
            <input type="checkbox" name="products[]" value="Other custom product" data-other-toggle>
            <span class="products-checklist-check" aria-hidden="true"></span>
            <span class="products-checklist-item-name">Other custom product</span>
          </label>
        </div>
        <input type="text" name="other_product" placeholder="Specify the custom product you are looking for"
               class="text-field w-input products-checklist-other-input" disabled>
      </div>
    </div>
  `;

  // Enable/disable the "other" text box based on the checkbox
  const toggle = container.querySelector('[data-other-toggle]');
  const input  = container.querySelector('.products-checklist-other-input');
  if (toggle && input) {
    toggle.addEventListener('change', () => {
      input.disabled = !toggle.checked;
      if (toggle.checked) input.focus();
    });
  }
}

/* --- language switcher: carry the current product hash across languages -- */

function syncLangSwitch() {
  document.querySelectorAll('.nav-lang-switch').forEach(link => {
    const base = (link.getAttribute('href') || '').split('#')[0];
    link.setAttribute('href', base + window.location.hash);
  });
}

window.addEventListener('hashchange', () => {
  syncLangSwitch();
  if (document.querySelector('[data-product-detail]')) {
    renderProductDetail();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
});

/* --- boot ---------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  const products = window.NABTA_PRODUCTS;
  syncLangSwitch();

  if (document.querySelector('[data-products="featured"]')) {
    renderProductCards('[data-products="featured"]', products.filter(p => p.featured));
  }
  if (document.querySelector('[data-products="signature"]')) {
    renderProductCards('[data-products="signature"]', products.filter(p => p.line === 'Signature'));
  }
  if (document.querySelector('[data-products="heritage"]')) {
    renderProductCards('[data-products="heritage"]', products.filter(p => p.line === 'Heritage'));
  }
  if (document.querySelector('[data-products-lineup="signature"]')) {
    renderProductLineup('[data-products-lineup="signature"]', products.filter(p => p.line === 'Signature'));
  }
  if (document.querySelector('[data-products-lineup="heritage"]')) {
    renderProductLineup('[data-products-lineup="heritage"]', products.filter(p => p.line === 'Heritage'));
  }
  if (document.querySelector('[data-products-checklist]')) {
    renderProductChecklist('[data-products-checklist]', products);
  }
  if (document.querySelector('[data-product-detail]')) {
    renderProductDetail();
  }
});
