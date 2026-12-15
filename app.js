/*
  VLG GAMING - Mods Library
  --------------------------------------------------
  Edit the mod entries below to update your catalog.
  Add real downloadUrl and passkey values before launch.
  Front-end passkey checks are for demonstration only;
  protect paid/private downloads with server-side verification.
*/

'use strict';

const SITE = {
  instagram: 'https://www.instagram.com/jk_scs/',
  youtube: 'https://www.youtube.com/@jk_haran',
  discord: 'https://discord.gg/f2huQsVHZK'
};

const mods = [
  {
    id: '001', category: 'bus', type: 'paid', access: 'inquiry', platform: 'ETS2',
    title: 'PREMIUM TN PRIVATE (4 IN 1) BUS MOD',
    kind: 'Bus Mod', version: 'ETS2 1.50 – ABOVE',
    price: '₹749/',
    description: 'BUS MOD BY : RG Simulator',
    features: ['💡 Realistic Lights & Animations', '📸 High-Quality Textures & Optimized Performance', '✨ Premium Detailed Exterior & Interior'],
    image: 'image/TN 4 IN 1 (1).png',
    downloadUrl: '', passkey: 'CHANGE_ME_001'
  },
  {
    id: '002', category: 'bus', type: 'paid', access: 'inquiry', platform: 'ETS2',
    title: 'PREMIUM KSRTC ASHWAMEDHA CLASSIC BUS MOD',
    kind: 'Bus Mod', version: 'ETS2 1.50 - ABOVE',
    price: '₹749/',
    description: 'BUS MOD BY : RG Simulator',
    features: ['✨ Premium Detailed Exterior & Interior', '🪧 Dynamic Route Boards', '📸 High-Quality Textures & Optimized Performance'],
    image: 'image/ksrtc 1.jpg',
    downloadUrl: '', passkey: 'CHANGE_ME_002'
  },
  {
    id: '003', category: '', type: 'free', access: 'passkey', platform: 'ETS2',
    title: 'TITLE',
    kind: 'Bus Mod', version: 'ETS2 1.62+',
    price: '₹0',
    description: '',
    features: ['1', '2', '3'],
    image: '',
    downloadUrl: '', passkey: 'CHANGE_ME_003'
  },
  {
    id: '004', category: 'bus', type: 'paid', access: 'inquiry', platform: 'ETS2',
    title: 'SRI SRINIVASA TRAVELS FOR BV MAXIMA+ NON A/C BUS SKIN',
    kind: 'ETS2 SKIN', version: 'ETS2 VERSION',
    price: '₹35/',
    description: 'BUS MOD BY : LYNX MODDING | SKIN BY : VLG GAMING',
    features: ['1', '2', '3'],
    image: 'image/bv srinivasa.jpg',
    downloadUrl: '', passkey: 'CHANGE_ME_004'
  },
  {
    id: '005', category: 'bussid', type: 'free', access: 'direct', platform: 'BUSSID',
    title: 'SABARI MALAI SETC SEATER BUS LIVERY',
    kind: 'BUSSID LIVERY', version: '-',
    price: 'FREE',
    description: 'BUS MOD BY : PONRAJ G | SKIN BY : VLG GAMING' ,
    features: ['1', '2', '3'],
    image: 'image/setc in sabari temp.jpg',
    downloadUrl: 'https://sharemods.com/grq4s98thprg/SETC_UltraDeluxe_V1b_bus_sabari_ratam_livery_by_vlg_gaming.zip.html'
  },
  {
    id: '006', category: 'bussid', type: 'free', access: 'direct', platform: 'BUSSID',
    title: 'OOTY ROUTE SETC FOR 13.5 MTR OLD VEGA AC SLEEPER',
    kind: 'BUSSID LIVERY', version: '-',
    price: 'FREE',
    description: 'BUS MOD BY : IBS GAMING | LIVERY BY : VLG GAMING',
    features: ['1', '2', '3'],
    image: 'image/ac vega setc.jpg',
    downloadUrl: 'https://sharemods.com/vsoag83o8sai/IBS_old_13.5mtr_vega_ac_bus_setc_skin_by_vlg_gaming_1.zip.html'
  },
  {
    id: '007', category: 'bussid', type: 'free', access: 'direct', platform: 'BUSSID',
    title: 'SABARI MALAI SETC FOR NEW LEERA BUS',
    kind: 'BUSSID LIVERY', version: '-',
    price: 'FREE',
    description: 'BUS MOD BY : GOWTHAM GAMING | LIVERY BY : VLG GAMING',
    features: ['1', '2', '3'],
    image: 'image/leera setc.jpg',
    downloadUrl: 'https://sharemods.com/yzm5upa2vmfm/New_MG_Leera_Bs6_SETC_Pamba_Bus_mod_livery_By_VLG_Gaming.zip.html'
  },
  {
    id: '008', category: 'bussid', type: 'free', access: 'direct', platform: 'BUSSID',
    title: 'MG GLDERZ BHARATBENZ BUS 3 IN 1 (LION , SBM , AZUL TLAVELS) LIVERY PACK',
    kind: 'BUSSID LIVERY', version: '-',
    price: 'FREE',
    description: 'BUS MOD BY : BUSSID LIONKING | LIVERY BY : VLG GAMING',
    features: ['1', '2', '3'],
    image: 'image/mg b 3 in 1.jpg',
    downloadUrl: 'https://sharemods.com/vd0pscl8vo3o/3_In_1_Pack_For_MG_Gliderz_Bus.zip.html', passkey: 'CHANGE_ME_008'
  }
];



const state = {
  category: 'all',
  type: 'all',
  search: '',
  versions: [],
  sort: 'latest',
  favorites: loadFavorites()
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const els = {
  grid: $('#modGrid'),
  empty: $('#emptyState'),
  resultLabel: $('#resultLabel'),
  modal: $('#modalBackdrop'),
  modalTitle: $('#modalTitle'),
  modalNumber: $('#modalNumber'),
  modalImage: $('#modalImage'),
  modalMeta: $('#modalMeta'),
  modalDescription: $('#modalDescription'),
  modalFeatures: $('#modalFeatures'),
  modalAccessText: $('#modalAccessText'),
  modalStatus: $('#modalStatus'),
  passkeyArea: $('#accessForm'),
  passkeyInput: $('#passkeyInput'),
  inquiryLink: $('#inquiryLink'),
  directDownloadLink: $('#directDownloadLink'),
  toast: $('#toast'),
  search: $('#searchInput'),
  sort: $('#sortSelect'),
  gallery: $('#galleryGrid')
};

let activeMod = null;
let toastTimer = null;

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem('vlgFavorites') || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveFavorites() {
  try { localStorage.setItem('vlgFavorites', JSON.stringify(state.favorites)); }
  catch { /* Favorites still work for the current page session. */ }
}

function getFilteredMods() {
  const query = state.search.trim().toLowerCase();
  const typeFilter = $('#freeOnly')?.checked && !$('#paidOnly')?.checked ? 'free'
    : $('#paidOnly')?.checked && !$('#freeOnly')?.checked ? 'paid' : 'all';

  let filtered = mods.filter((mod) => {
    const categoryMatch = state.category === 'all' || mod.category === state.category;
    const typeMatch = typeFilter === 'all' || mod.type === typeFilter;
    const searchable = [mod.title, mod.kind, mod.version, mod.description, mod.category, ...mod.features].join(' ').toLowerCase();
    const searchMatch = !query || searchable.includes(query);
    const versionMatch = state.versions.length === 0 || state.versions.some((version) => matchesVersion(mod, version));
    return categoryMatch && typeMatch && searchMatch && versionMatch;
  });

  if (state.sort === 'az') filtered = filtered.sort((a, b) => a.title.localeCompare(b.title));
  if (state.sort === 'za') filtered = filtered.sort((a, b) => b.title.localeCompare(a.title));
  return filtered;
}

function matchesVersion(mod, selectedVersion) {
  const version = mod.version;
  if (selectedVersion === '1.63') return /1\.63\+/.test(version);
  if (selectedVersion === '1.62') return /1\.62/.test(version) || /1\.63\+/.test(version);
  if (selectedVersion === '1.50') return /1\.50/.test(version) || /1\.49[–-]1\.63/.test(version);
  if (selectedVersion === '1.49') return /1\.49/.test(version);
  return false;
}

function getFileSize(mod) {
  const found = mod.features.find((feature) => /\b\d+(?:\.\d+)?\s?(?:KB|MB|GB)\b/i.test(feature));
  if (!found) return '';
  const match = found.match(/\b\d+(?:\.\d+)?\s?(?:KB|MB|GB)\b/i);
  return match ? match[0].replace(/\s+/, ' ') : '';
}

function cardTemplate(mod) {
  const accessLabel = mod.access === 'passkey' ? 'PASSKEY' : mod.access === 'inquiry' ? 'INQUIRY' : 'DIRECT';
  const typeLabel = mod.type === 'paid' ? 'PAID MOD' : 'FREE MOD';
  const size = getFileSize(mod);
  const primaryLabel = mod.access === 'passkey' ? '♙ ENTER PASSKEY'
    : mod.access === 'inquiry' ? '↗ CONTACT FOR MOD' : '⇩ GET FREE DOWNLOAD';
  const primaryClass = mod.access === 'inquiry' ? 'btn-inquiry' : mod.access === 'direct' ? 'btn-download' : 'btn-primary';
  const favorite = state.favorites.includes(mod.id);

  return `
    <article class="mod-card"
         id="mod-${escapeHtml(mod.id)}"
         data-mod-card="${escapeHtml(mod.id)}">
      <div class="card-image">
        <img src="${escapeHtml(mod.image)}" alt="${escapeHtml(mod.title)} preview" loading="lazy" onerror="this.style.opacity='0';this.parentElement.classList.add('image-failed')">
        <div class="card-badges">
          <span class="badge ${mod.type === 'paid' ? 'paid' : 'free'}">${typeLabel}</span>
          <span class="badge">${accessLabel}</span>
        </div>
        <div class="card-top-actions">

    <!-- FAVOURITE BUTTON -->
    <button
        class="favorite-button ${favorite ? 'is-favorite' : ''}"
        type="button"
        data-favorite="${escapeHtml(mod.id)}"
        aria-label="Add to favourites"
        aria-pressed="${favorite}">
        ♡
    </button>

    <!-- SHARE BUTTON -->
    <button
        class="share-button"
        type="button"
        data-share="${escapeHtml(mod.id)}"
        aria-label="Share ${escapeHtml(mod.title)}"
        title="Share this mod">

        <svg viewBox="0 0 24 24"
             width="16"
             height="16"
             fill="none"
             stroke="currentColor"
             stroke-width="2"
             stroke-linecap="round"
             stroke-linejoin="round">

            <circle cx="18" cy="5" r="3"></circle>
            <circle cx="6" cy="12" r="3"></circle>
            <circle cx="18" cy="19" r="3"></circle>

            <path d="M8.7 10.7l6.6-4.1"></path>
            <path d="M8.7 13.3l6.6 4.1"></path>

        </svg>

    </button>

</div>
        <span class="card-platform">${escapeHtml(mod.platform)}</span>
        <span class="card-id">VLG / ${escapeHtml(mod.id)}</span>
      </div>
      <div class="card-body">
        <div class="card-meta"><span>${escapeHtml(mod.kind)}</span><span class="meta-separator">|</span><span>${escapeHtml(mod.version)}</span>${mod.price ? `<strong class="card-price">${escapeHtml(mod.price)}</strong>` : ''}</div>
        <h3 class="card-title">${escapeHtml(mod.title)}</h3>
        <p class="card-description">${escapeHtml(mod.description)}</p>
        <ul class="card-features">${mod.features.slice(0, 3).map((feature) => `<li>${escapeHtml(feature)}</li>`).join('')}</ul>
        <div class="card-actions">
          <button class="btn btn-secondary" type="button" data-view="${escapeHtml(mod.id)}">◉ VIEW DETAILS</button>
          <button class="btn ${primaryClass}" type="button" data-action="${escapeHtml(mod.id)}">${primaryLabel}</button>
        </div>
      </div>
    </article>`;
}

function renderMods() {
  const visible = getFilteredMods();
  if (!els.grid) return;
  els.grid.innerHTML = visible.map(cardTemplate).join('');
  els.grid.hidden = visible.length === 0;
  if (els.empty) els.empty.hidden = visible.length !== 0;
  if (els.resultLabel) {
    const label = visible.length === mods.length && !hasActiveFilters() ? 'ALL ' : '';
    els.resultLabel.textContent = `SHOWING ${label}${String(visible.length).padStart(2, '0')} RELEASE${visible.length === 1 ? '' : 'S'}`;
  }
}

function hasActiveFilters() {
  return state.category !== 'all' || state.search.trim() !== '' || state.versions.length > 0 || $('#freeOnly')?.checked || $('#paidOnly')?.checked;
}

function updateCategoryCounts() {
  const counts = { all: mods.length, bus: 0, traffic: 0, audio: 0, livery: 0, other: 0, free: 0, paid: 0 };
  mods.forEach((mod) => {
    counts[mod.category] = (counts[mod.category] || 0) + 1;
    counts[mod.type] = (counts[mod.type] || 0) + 1;
  });
  $$('[data-count]').forEach((node) => {
    const key = node.dataset.count;
    if (Object.prototype.hasOwnProperty.call(counts, key)) node.textContent = String(counts[key]).padStart(key === 'all' ? 2 : 1, '0');
  });
  const stat = $('#statDownloads');
  if (stat) stat.textContent = String(mods.length).padStart(2, '0');
}

function setActiveCategory(category) {
  state.category = category;
  $$('[data-category]').forEach((button) => button.classList.toggle('selected', button.dataset.category === category));
  renderMods();
}

function resetFilters() {
  state.category = 'all';
  state.search = '';
  state.versions = [];
  if (els.search) els.search.value = '';
  if ($('#freeOnly')) $('#freeOnly').checked = false;
  if ($('#paidOnly')) $('#paidOnly').checked = false;
  $$('.version-filter').forEach((input) => { input.checked = false; });
  if (els.sort) { els.sort.value = 'latest'; state.sort = 'latest'; }
  $$('[data-category]').forEach((button) => button.classList.toggle('selected', button.dataset.category === 'all'));
  renderMods();
}

function renderGallery() {
  if (!els.gallery) return;
  els.gallery.innerHTML = galleryItems.map((item, index) => `
    <a class="gallery-card" href="https://jkmods-in.vercel.app/inside${index + 1}.html" target="_blank" rel="noopener noreferrer">
      <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" onerror="this.style.opacity='.15'">
      <span>${escapeHtml(item.title)}</span>
    </a>`).join('');
}

function showToast(message) {
  if (!els.toast) return;
  els.toast.textContent = message;
  els.toast.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => els.toast.classList.remove('show'), 3600);
}

function openModal(mod) {
  if (!els.modal || !mod) return;
  activeMod = mod;
  els.modalNumber.textContent = `VLG / ${mod.id}`;
  els.modalTitle.textContent = mod.title;
  els.modalImage.src = mod.image;
  els.modalImage.alt = `${mod.title} preview`;
  els.modalMeta.textContent = `${mod.kind}  |  ${mod.version}${mod.price ? `  |  ${mod.price}` : ''}`;
  els.modalDescription.textContent = mod.description;
  els.modalFeatures.innerHTML = mod.features.map((feature) => `<li>${escapeHtml(feature)}</li>`).join('');
  els.modalAccessText.textContent = mod.access === 'passkey'
    ? 'Passkey access is enabled for this release. The website owner must configure a real passkey and a download URL in app.js before publishing.'
    : mod.access === 'inquiry'
      ? 'This is listed as a paid release. Contact the creator for current availability and delivery details.'
      : 'This is listed as a free community download. The owner must add its direct download URL in app.js to activate the download button.';
  els.passkeyArea.hidden = mod.access !== 'passkey';
  els.inquiryLink.hidden = mod.access !== 'inquiry';
  els.directDownloadLink.hidden = mod.access !== 'direct' || !mod.downloadUrl;
  if (mod.downloadUrl && mod.access === 'direct') els.directDownloadLink.href = mod.downloadUrl;
  if (els.passkeyInput) els.passkeyInput.value = '';
  els.modalStatus.textContent = '';
  els.modalStatus.className = 'modal-status';
  els.modal.hidden = false;
  document.body.classList.add('modal-open');
  if (mod.access === 'passkey') window.setTimeout(() => els.passkeyInput?.focus(), 80);
}

function closeModal() {
  if (!els.modal) return;
  els.modal.hidden = true;
  document.body.classList.remove('modal-open');
  activeMod = null;
}

function handleModAction(mod) {
  if (mod.access === 'inquiry') {
    openModal(mod);
    return;
  }
  if (mod.access === 'direct' && mod.downloadUrl) {
    window.location.href = mod.downloadUrl;
    return;
  }
  openModal(mod);
  if (mod.access === 'direct') {
    els.modalStatus.textContent = 'Download link not configured yet. Add a real downloadUrl in app.js.';
  }
}

function toggleFavorite(id, button) {
  if (state.favorites.includes(id)) state.favorites = state.favorites.filter((savedId) => savedId !== id);
  else state.favorites.push(id);
  saveFavorites();
  const isFavorite = state.favorites.includes(id);
  button.classList.toggle('is-favorite', isFavorite);
  button.setAttribute('aria-pressed', String(isFavorite));
  button.setAttribute('aria-label', `${isFavorite ? 'Remove from' : 'Add to'} favourites`);
}

// ===================================
// VLG GAMING - INDIVIDUAL MOD SHARE
// ===================================

async function shareMod(mod) {

    const shareUrl = new URL(window.location.href);

    // Remove old URL parameters
    shareUrl.search = '';
    shareUrl.hash = '';

    // Create individual mod URL
    shareUrl.searchParams.set('mod', mod.id);

    const link = shareUrl.href;

    try {

        if (navigator.clipboard && window.isSecureContext) {

            await navigator.clipboard.writeText(link);

            showToast(
                `VLG / ${mod.id} LINK COPIED SUCCESSFULLY!`
            );

        } else {

            window.prompt(
                'Copy this individual mod link:',
                link
            );

        }

    } catch (error) {

        window.prompt(
            'Copy this individual mod link:',
            link
        );

    }

}

function setupEvents() {
  $('#categoryList')?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-category]');
    if (button) setActiveCategory(button.dataset.category);
  });

  $$('[data-jump-category]').forEach((button) => button.addEventListener('click', () => {
    setActiveCategory(button.dataset.jumpCategory);
    $('#mods')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));

    // ETS2 HEADER → BUS MODS CATEGORY

  const ets2HeaderLink = $('#ets2HeaderLink');

  ets2HeaderLink?.addEventListener('click', (event) => {

    event.preventDefault();

    // Select BUS MODS category
    setActiveCategory('bus');

    // Scroll to mod cards
    $('#ets2')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });

  });

  // BUSSID HEADER → BUS MODS CATEGORY

const bussidHeaderLink = $('#bussidHeaderLink');

bussidHeaderLink?.addEventListener('click', (event) => {

    event.preventDefault();

    // Select BUS MODS category
    setActiveCategory('bussid');

    // Scroll to mod cards
    $('#bussid')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });

});

  els.search?.addEventListener('input', (event) => {
    state.search = event.target.value;
    renderMods();
  });

  $('#freeOnly')?.addEventListener('change', renderMods);
  $('#paidOnly')?.addEventListener('change', renderMods);
  $$('.version-filter').forEach((input) => input.addEventListener('change', () => {
    state.versions = $$('.version-filter:checked').map((item) => item.value);
    renderMods();
  }));

  els.sort?.addEventListener('change', (event) => {
    state.sort = event.target.value;
    renderMods();
  });

  $('#clearFilters')?.addEventListener('click', resetFilters);
  $('#emptyReset')?.addEventListener('click', resetFilters);

  els.grid?.addEventListener('click', (event) => {
    // SHARE BUTTON EVENT

const shareButton = event.target.closest('[data-share]');

if (shareButton) {

    const mod = mods.find(
        (item) => item.id === shareButton.dataset.share
    );

    if (mod) {
        shareMod(mod);
    }

    return;
}
    const favoriteButton = event.target.closest('[data-favorite]');
    if (favoriteButton) {
      toggleFavorite(favoriteButton.dataset.favorite, favoriteButton);
      return;
    }
    const viewButton = event.target.closest('[data-view]');
    const actionButton = event.target.closest('[data-action]');
    const id = viewButton?.dataset.view || actionButton?.dataset.action;
    if (!id) return;
    const mod = mods.find((item) => item.id === id);
    if (!mod) return;
    if (actionButton) handleModAction(mod);
    else openModal(mod);
  });

  $('#modalClose')?.addEventListener('click', closeModal);
  els.modal?.addEventListener('click', (event) => {
    if (event.target === els.modal) closeModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && els.modal && !els.modal.hidden) closeModal();
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
      event.preventDefault();
      els.search?.focus();
    }
  });

  els.passkeyArea?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!activeMod || !els.modalStatus) return;
    const entered = els.passkeyInput.value.trim();
    if (!activeMod.passkey || activeMod.passkey.startsWith('CHANGE_ME_')) {
      els.modalStatus.className = 'modal-status error';
      els.modalStatus.textContent = 'The site owner has not configured a real passkey for this mod yet.';
      return;
    }
    if (entered !== activeMod.passkey) {
      els.modalStatus.className = 'modal-status error';
      els.modalStatus.textContent = 'That passkey does not match. Please check the code and try again.';
      return;
    }
    if (!activeMod.downloadUrl) {
      els.modalStatus.className = 'modal-status success';
      els.modalStatus.textContent = 'Passkey accepted. The owner still needs to add this mod’s downloadUrl in app.js.';
      return;
    }
    els.modalStatus.className = 'modal-status success';
    els.modalStatus.textContent = 'Passkey accepted. Opening download…';
    window.location.href = activeMod.downloadUrl;
  });

  const menuToggle = $('#menuToggle');
  const mainNav = $('#mainNav');
  menuToggle?.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  $$('.main-nav a').forEach((link) => link.addEventListener('click', () => {
    mainNav?.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  }));
}

function init() {
  updateCategoryCounts();
  renderMods();
  renderGallery();
  setupEvents();
  // ===================================
// OPEN SHARED MOD AUTOMATICALLY
// ===================================

const sharedModId =
    new URLSearchParams(window.location.search).get('mod');

if (sharedModId) {

    const sharedMod = mods.find(
        (mod) => mod.id === sharedModId
    );

    if (sharedMod) {

        window.setTimeout(() => {

            openModal(sharedMod);

        }, 300);

    }

}
  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());
  console.info(`VLG GAMING: app.js loaded. ${mods.length} mod records ready.`);
}

document.addEventListener('DOMContentLoaded', init, { once: true });
