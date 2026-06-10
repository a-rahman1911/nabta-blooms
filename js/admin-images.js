/* ---------------------------------------------------------------------------
   Nabta Blooms — Admin Images
   Drag-drop product image manager. Persists pending uploads in IndexedDB.
   Exports a .zip containing renamed images + an updated products.js.
   --------------------------------------------------------------------------- */

const GALLERY_SLOTS = 6;
const DB_NAME = 'nabta-admin-images';
const DB_STORE = 'pending';
const DB_VERSION = 1;

/* ---------- IndexedDB tiny wrapper ---------- */
let dbPromise = null;
function openDb() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(DB_STORE)) {
        db.createObjectStore(DB_STORE); // key = `${productId}::${slotKey}` ; value = {blob, filename, slotKey}
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return dbPromise;
}
async function dbSet(key, value) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DB_STORE, 'readwrite');
    tx.objectStore(DB_STORE).put(value, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}
async function dbDelete(key) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DB_STORE, 'readwrite');
    tx.objectStore(DB_STORE).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}
async function dbAll() {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const out = {};
    const tx = db.transaction(DB_STORE, 'readonly');
    const cursor = tx.objectStore(DB_STORE).openCursor();
    cursor.onsuccess = () => {
      const c = cursor.result;
      if (c) { out[c.key] = c.value; c.continue(); }
      else resolve(out);
    };
    cursor.onerror = () => reject(cursor.error);
  });
}
async function dbClear() {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DB_STORE, 'readwrite');
    tx.objectStore(DB_STORE).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

/* ---------- State ---------- */
// pending[productId] = { hero: {blob, ext} | null, gallery: ({blob, ext} | null)[GALLERY_SLOTS] }
const pending = {};
function ensurePending(pid) {
  if (!pending[pid]) {
    pending[pid] = { hero: null, gallery: Array(GALLERY_SLOTS).fill(null) };
  }
  return pending[pid];
}

function extOf(filename) {
  const m = filename.match(/\.([a-z0-9]+)$/i);
  return (m ? m[1] : 'jpg').toLowerCase().replace('jpeg', 'jpg');
}

/* Restore from IndexedDB on load */
async function restorePending() {
  const all = await dbAll();
  for (const [key, val] of Object.entries(all)) {
    const [pid, slotKey] = key.split('::');
    const p = ensurePending(pid);
    if (slotKey === 'hero') p.hero = { blob: val.blob, ext: val.ext };
    else if (slotKey.startsWith('g')) {
      const idx = parseInt(slotKey.slice(1), 10);
      if (idx >= 0 && idx < GALLERY_SLOTS) p.gallery[idx] = { blob: val.blob, ext: val.ext };
    }
  }
}

/* ---------- Naming ---------- */
function fileNameFor(pid, slotKey, ext) {
  if (slotKey === 'hero') return `images/products/${pid}/main.${ext}`;
  const n = String(parseInt(slotKey.slice(1), 10) + 1).padStart(2, '0');
  return `images/products/${pid}/${n}.${ext}`;
}

/* ---------- Render ---------- */
function render() {
  const list = document.getElementById('product-list');
  list.innerHTML = '';
  for (const p of window.NABTA_PRODUCTS) {
    list.appendChild(renderProductCard(p));
  }
  updateSummary();
}

function renderProductCard(product) {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.dataset.productId = product.id;

  const lineLabel = (product.line || '').toUpperCase();

  card.innerHTML = `
    <div class="product-meta">
      <span class="line-badge">${lineLabel}</span>
      <h2>${escapeHtml(product.name || product.id)}</h2>
      <div class="pid">${product.id}</div>
      <div class="status" data-status></div>
    </div>
    <div class="slots">
      <div>
        <div class="slot-group-label">Hero</div>
        <div class="slots-row">
          ${slotMarkup(product, 'hero')}
        </div>
      </div>
      <div>
        <div class="slot-group-label">Gallery (drag to reorder)</div>
        <div class="slots-row" data-gallery-row>
          ${Array.from({ length: GALLERY_SLOTS }, (_, i) => slotMarkup(product, `g${i}`)).join('')}
        </div>
      </div>
    </div>
  `;

  // Wire up all slots
  card.querySelectorAll('.slot').forEach(slot => wireSlot(slot, product));

  // Wire gallery row for drag-reorder (HTML5 dnd between filled slots)
  const galleryRow = card.querySelector('[data-gallery-row]');
  galleryRow.addEventListener('dragover', e => {
    // allow dropping for reorder if a slot is being dragged (not files)
    if (e.dataTransfer.types.includes('application/x-slot')) {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
    }
  });

  refreshCardStatus(card, product);
  return card;
}

function slotMarkup(product, slotKey) {
  const pid = product.id;
  const isHero = slotKey === 'hero';
  const pendingSlot = pending[pid];
  const hasPending = pendingSlot && (isHero ? pendingSlot.hero : pendingSlot.gallery[parseInt(slotKey.slice(1), 10)]);

  // Determine the "current" image (from products.js) if no pending uploaded
  let currentSrc = null;
  if (!hasPending) {
    if (isHero) {
      currentSrc = product.image || (product.images && product.images[0]) || null;
    } else {
      const idx = parseInt(slotKey.slice(1), 10);
      if (product.images && product.images[idx]) currentSrc = product.images[idx];
    }
  }

  const cls = `slot ${isHero ? 'is-hero' : 'is-gallery'} ${hasPending ? 'has-image is-new' : (currentSrc ? 'has-image' : '')}`;
  const badge = hasPending
    ? `<span class="badge">NEW</span>`
    : (currentSrc ? `<span class="badge is-current">CURRENT</span>` : '');
  const clearBtn = `<button class="clear-btn" type="button" title="Clear">✕</button>`;
  const draggable = (!isHero && hasPending) ? 'draggable="true"' : '';

  let bodyMarkup;
  if (hasPending) {
    bodyMarkup = `<img data-pending-preview alt="" />`;
  } else if (currentSrc) {
    bodyMarkup = `<img src="${currentSrc}" alt="" onerror="this.style.display='none'" />`;
  } else {
    bodyMarkup = `<div><span class="empty-icon">+</span><div class="empty-text">${isHero ? 'Drop hero' : 'Add image'}</div></div>`;
  }

  return `
    <div class="${cls}" data-slot-key="${slotKey}" data-product-id="${pid}" ${draggable}>
      ${badge}
      ${bodyMarkup}
      ${(hasPending || currentSrc) ? clearBtn : ''}
    </div>
  `;
}

function wireSlot(slot, product) {
  const pid = slot.dataset.productId;
  const slotKey = slot.dataset.slotKey;

  // Preload pending preview if any
  const slotData = getSlotData(pid, slotKey);
  if (slotData) {
    const img = slot.querySelector('[data-pending-preview]');
    if (img) img.src = URL.createObjectURL(slotData.blob);
  }

  // Click to browse
  slot.addEventListener('click', e => {
    if (e.target.closest('.clear-btn')) return;
    openFilePicker(pid, slotKey);
  });

  // Drag-and-drop files
  slot.addEventListener('dragover', e => {
    if (e.dataTransfer.types.includes('Files') || e.dataTransfer.types.includes('application/x-slot')) {
      e.preventDefault();
      e.dataTransfer.dropEffect = e.dataTransfer.types.includes('Files') ? 'copy' : 'move';
      slot.classList.add('is-dragover');
    }
  });
  slot.addEventListener('dragleave', () => slot.classList.remove('is-dragover'));
  slot.addEventListener('drop', async e => {
    slot.classList.remove('is-dragover');
    // Reorder drop?
    const moveSrc = e.dataTransfer.getData('application/x-slot');
    if (moveSrc) {
      e.preventDefault();
      const [srcPid, srcKey] = moveSrc.split('::');
      if (srcPid !== pid) return; // only reorder within same product
      if (srcKey === slotKey) return;
      if (slotKey === 'hero') return; // can't reorder onto hero this way
      if (srcKey === 'hero') return;
      await swapGallerySlots(pid, srcKey, slotKey);
      return;
    }
    // File drop
    if (!e.dataTransfer.files || !e.dataTransfer.files.length) return;
    e.preventDefault();
    const files = [...e.dataTransfer.files].filter(f => f.type.startsWith('image/'));
    if (!files.length) { toast('Please drop image files.', true); return; }
    await assignFiles(pid, slotKey, files);
  });

  // Drag-to-reorder (gallery only with image)
  if (slot.getAttribute('draggable') === 'true') {
    slot.addEventListener('dragstart', e => {
      e.dataTransfer.setData('application/x-slot', `${pid}::${slotKey}`);
      e.dataTransfer.effectAllowed = 'move';
    });
  }

  // Clear button
  const clearBtn = slot.querySelector('.clear-btn');
  if (clearBtn) {
    clearBtn.addEventListener('click', async e => {
      e.stopPropagation();
      await clearSlot(pid, slotKey);
    });
  }
}

function getSlotData(pid, slotKey) {
  const p = pending[pid];
  if (!p) return null;
  if (slotKey === 'hero') return p.hero;
  return p.gallery[parseInt(slotKey.slice(1), 10)];
}

/* ---------- Mutations ---------- */
async function assignFiles(pid, startSlotKey, files) {
  const p = ensurePending(pid);
  // For hero target: only first file goes to hero
  if (startSlotKey === 'hero') {
    const file = files[0];
    p.hero = { blob: file, ext: extOf(file.name) };
    await dbSet(`${pid}::hero`, { blob: file, ext: extOf(file.name) });
    // If there are more files, drop them into the first empty gallery slots
    if (files.length > 1) {
      await fillGalleryFrom(pid, 0, files.slice(1));
    }
  } else {
    // Drop into gallery starting at this slot (overflow into next empties)
    const startIdx = parseInt(startSlotKey.slice(1), 10);
    await fillGalleryFrom(pid, startIdx, files);
  }
  rerenderProduct(pid);
  toast(`${files.length} image${files.length > 1 ? 's' : ''} added to ${pid}`);
}

async function fillGalleryFrom(pid, startIdx, files) {
  const p = ensurePending(pid);
  let cursor = startIdx;
  for (const file of files) {
    if (cursor >= GALLERY_SLOTS) break;
    p.gallery[cursor] = { blob: file, ext: extOf(file.name) };
    await dbSet(`${pid}::g${cursor}`, { blob: file, ext: extOf(file.name) });
    cursor++;
  }
}

async function clearSlot(pid, slotKey) {
  const p = pending[pid];
  if (slotKey === 'hero') {
    if (p) p.hero = null;
    await dbDelete(`${pid}::hero`);
  } else {
    const idx = parseInt(slotKey.slice(1), 10);
    if (p) p.gallery[idx] = null;
    await dbDelete(`${pid}::${slotKey}`);
  }
  rerenderProduct(pid);
}

async function swapGallerySlots(pid, srcKey, dstKey) {
  const p = ensurePending(pid);
  const si = parseInt(srcKey.slice(1), 10);
  const di = parseInt(dstKey.slice(1), 10);
  const a = p.gallery[si];
  const b = p.gallery[di];
  p.gallery[si] = b;
  p.gallery[di] = a;
  // persist
  if (a) await dbSet(`${pid}::g${di}`, { blob: a.blob, ext: a.ext });
  else await dbDelete(`${pid}::g${di}`);
  if (b) await dbSet(`${pid}::g${si}`, { blob: b.blob, ext: b.ext });
  else await dbDelete(`${pid}::g${si}`);
  rerenderProduct(pid);
}

function rerenderProduct(pid) {
  const card = document.querySelector(`.product-card[data-product-id="${pid}"]`);
  if (!card) return;
  const product = window.NABTA_PRODUCTS.find(x => x.id === pid);
  const newCard = renderProductCard(product);
  card.replaceWith(newCard);
  updateSummary();
}

/* ---------- File picker fallback ---------- */
function openFilePicker(pid, slotKey) {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  // For non-hero slots, allow multi-select to auto-fill the rest of gallery
  if (slotKey !== 'hero') input.multiple = true;
  input.addEventListener('change', async () => {
    if (!input.files || !input.files.length) return;
    await assignFiles(pid, slotKey, [...input.files]);
  });
  input.click();
}

/* ---------- Summary ---------- */
function countPending() {
  let images = 0;
  let products = 0;
  for (const p of window.NABTA_PRODUCTS) {
    const e = pending[p.id];
    if (!e) continue;
    let any = false;
    if (e.hero) { images++; any = true; }
    for (const g of e.gallery) if (g) { images++; any = true; }
    if (any) products++;
  }
  return { images, products };
}

function updateSummary() {
  const { images, products } = countPending();
  const pill = document.getElementById('summary-pill');
  const text = document.getElementById('summary-text');
  const exportCount = document.getElementById('export-count');
  const exportDetail = document.getElementById('export-detail');
  const zipBtn = document.getElementById('export-zip-btn');

  if (images === 0) {
    pill.classList.remove('is-ready');
    text.textContent = 'No pending changes';
    exportCount.textContent = '0 new images';
    exportDetail.textContent = 'Drop images to get started';
    zipBtn.disabled = true;
  } else {
    pill.classList.add('is-ready');
    text.textContent = `${images} new image${images > 1 ? 's' : ''} across ${products} product${products > 1 ? 's' : ''}`;
    exportCount.textContent = `${images} new image${images > 1 ? 's' : ''}`;
    exportDetail.textContent = `Updates ${products} product${products > 1 ? 's' : ''} · ready to export`;
    zipBtn.disabled = false;
  }
}

function refreshCardStatus(card, product) {
  const e = pending[product.id];
  const status = card.querySelector('[data-status]');
  if (!e || (!e.hero && !e.gallery.some(Boolean))) {
    // Show current image count from catalogue
    const cnt = (product.images && product.images.length) || (product.image ? 1 : 0);
    status.innerHTML = `<span class="clean">${cnt} image${cnt !== 1 ? 's' : ''} on file</span>`;
    card.classList.remove('has-changes');
  } else {
    let c = 0; if (e.hero) c++; e.gallery.forEach(g => { if (g) c++; });
    status.innerHTML = `<span class="chg">${c} new pending</span>`;
    card.classList.add('has-changes');
  }
}

/* ---------- Helpers ---------- */
function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function toast(msg, isError = false) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.toggle('is-error', isError);
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 2400);
}

/* ---------- Export: products.js update + zip ---------- */
// Read the source products.js verbatim (we have it loaded; need raw to rewrite)
let _rawProductsJs = null;
async function loadRawProductsJs() {
  if (_rawProductsJs) return _rawProductsJs;
  const res = await fetch('js/products.js');
  _rawProductsJs = await res.text();
  return _rawProductsJs;
}

function buildPathsForProduct(pid) {
  const e = pending[pid] || { hero: null, gallery: Array(GALLERY_SLOTS).fill(null) };
  const product = window.NABTA_PRODUCTS.find(p => p.id === pid);

  // Compose final hero + gallery paths:
  //   - hero: pending (if set) else product.image
  //   - gallery: in slot order — for each slot, prefer pending; if no pending,
  //     fall back to product.images[idx] (so users can selectively replace).
  const heroPath = e.hero
    ? fileNameFor(pid, 'hero', e.hero.ext)
    : (product.image || (product.images && product.images[0]) || null);

  const galleryPaths = [];
  for (let i = 0; i < GALLERY_SLOTS; i++) {
    if (e.gallery[i]) galleryPaths.push(fileNameFor(pid, `g${i}`, e.gallery[i].ext));
    else if (product.images && product.images[i]) galleryPaths.push(product.images[i]);
  }
  // If gallery is empty after merge but hero exists, mirror hero
  if (galleryPaths.length === 0 && heroPath) galleryPaths.push(heroPath);

  return { heroPath, galleryPaths };
}

function rewriteProductsJs(rawJs) {
  let out = rawJs;
  for (const product of window.NABTA_PRODUCTS) {
    const { heroPath, galleryPaths } = buildPathsForProduct(product.id);
    if (!heroPath) continue;

    // Find the product object's start & next product start (or array close)
    // Match: id: 'pid',
    const idMarker = new RegExp(`id:\\s*['"\`]${product.id}['"\`]\\s*,`);
    const m = idMarker.exec(out);
    if (!m) continue;
    // Find next "  {" sibling start, or the closing "];"
    const after = m.index;
    let next = out.slice(after).search(/\n  \},\s*\n  \{/);
    let blockEnd;
    if (next !== -1) blockEnd = after + next; // points at "\n  },"
    else {
      // last product in array
      const closeIdx = out.slice(after).search(/\n  \}\s*\n\];/);
      if (closeIdx === -1) continue;
      blockEnd = after + closeIdx;
    }
    const block = out.slice(after, blockEnd);

    // Build new image/images lines
    const heroLine = `image: '${heroPath}'`;
    const imagesLine = `images: [${galleryPaths.map(p => `'${p}'`).join(', ')}]`;

    let newBlock = block;
    // Replace existing `image: '...'`
    newBlock = newBlock.replace(/image:\s*['"`][^'"`]*['"`]/, heroLine);
    // Replace existing `images: [...]`
    newBlock = newBlock.replace(/images:\s*\[[^\]]*\]/, imagesLine);
    out = out.slice(0, after) + newBlock + out.slice(blockEnd);
  }
  return out;
}

async function exportZip() {
  const zip = new JSZip();
  const { images, products } = countPending();
  if (images === 0) { toast('Nothing to export.', true); return; }

  // 1. Add image files under their final paths
  for (const product of window.NABTA_PRODUCTS) {
    const e = pending[product.id];
    if (!e) continue;
    if (e.hero) {
      const path = fileNameFor(product.id, 'hero', e.hero.ext);
      zip.file(path, e.hero.blob);
    }
    for (let i = 0; i < GALLERY_SLOTS; i++) {
      const g = e.gallery[i];
      if (!g) continue;
      const path = fileNameFor(product.id, `g${i}`, g.ext);
      zip.file(path, g.blob);
    }
  }

  // 2. Add updated products.js
  try {
    const raw = await loadRawProductsJs();
    const updated = rewriteProductsJs(raw);
    zip.file('js/products.js', updated);
  } catch (err) {
    console.error('products.js rewrite failed:', err);
    toast('Could not rewrite products.js — images included anyway.', true);
  }

  // 3. Add a README
  const readme = buildReadme();
  zip.file('NABTA-IMAGES-README.txt', readme);

  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const stamp = new Date().toISOString().slice(0, 16).replace(/[:T-]/g, '');
  a.href = url;
  a.download = `nabta-product-images-${stamp}.zip`;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 1000);
  toast('Package downloaded — unzip into project root.');
}

function buildReadme() {
  const lines = [
    'Nabta Blooms — product images package',
    '======================================',
    '',
    'How to use:',
    '  1. Unzip into your project ROOT folder.',
    '  2. The zip contains:',
    '       images/products/<id>/main.<ext>     ← hero per product',
    '       images/products/<id>/01.<ext> ...   ← gallery, ordered',
    '       js/products.js                      ← updated catalogue',
    '  3. Existing files with the same name will be OVERWRITTEN.',
    '  4. Commit the changes.',
    '',
    'Image map:',
    '',
  ];
  for (const product of window.NABTA_PRODUCTS) {
    const e = pending[product.id];
    if (!e || (!e.hero && !e.gallery.some(Boolean))) continue;
    lines.push(`  [${product.id}] ${product.name}`);
    if (e.hero) lines.push(`    hero    → ${fileNameFor(product.id, 'hero', e.hero.ext)}`);
    e.gallery.forEach((g, i) => {
      if (g) lines.push(`    slot ${i + 1}  → ${fileNameFor(product.id, `g${i}`, g.ext)}`);
    });
    lines.push('');
  }
  return lines.join('\n');
}

async function copyFileMap() {
  await navigator.clipboard.writeText(buildReadme());
  toast('File map copied to clipboard.');
}

/* ---------- Init ---------- */
(async function init() {
  if (!window.NABTA_PRODUCTS) {
    document.body.innerHTML = '<p style="padding:2rem;font-family:sans-serif">Could not load products.js</p>';
    return;
  }
  await restorePending();
  render();

  document.getElementById('reset-btn').addEventListener('click', async () => {
    if (!confirm('Clear all pending images? This wipes browser-stored uploads but not anything you already exported.')) return;
    await dbClear();
    for (const k of Object.keys(pending)) delete pending[k];
    render();
    toast('Cleared.');
  });
  document.getElementById('export-zip-btn').addEventListener('click', exportZip);
  document.getElementById('export-mapping-btn').addEventListener('click', copyFileMap);

  // Catch global drops to avoid the browser navigating away
  window.addEventListener('dragover', e => e.preventDefault());
  window.addEventListener('drop', e => e.preventDefault());
})();
