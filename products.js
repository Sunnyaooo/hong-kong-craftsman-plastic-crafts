const SITE = {
  whatsapp: '',
  email: '',
  storeName: '香港匠心玉雕文化藝術有限公司｜HONG KONG CRAFTSMAN JADE CARVING CULTURE ART LIMITED'
};

const FILTERS = [
  { id: 'all', label: '全部作品' },
  { id: 'featured', label: '匠心精選' },
  { id: 'desktop', label: '桌面擺件' },
  { id: 'charm', label: '衣物掛件' },
  { id: 'wall', label: '牆飾' },
  { id: 'custom', label: '訂製方向' }
];

const PRODUCTS = [
  {
    id: 'astronaut-desk-figure',
    brand: '匠心工藝',
    name: '太空人桌面擺件',
    type: 'desktop',
    collection: '桌面擺件',
    tier: '潮流陳設',
    featured: true,
    hero: true,
    price: 'HK$ 880',
    intro: '以太空人造型結合細緻塗裝與圓潤塑膠質感，適合書桌、辦公桌及展示櫃陳列。',
    details: ['塑膠製作', '精細塗裝', '桌面陳設'],
    image: 'assets/products/astronaut-desk-figure.jpg',
    reference: '價格為單件港幣標價'
  },
  {
    id: 'lucky-cat-desk-figure',
    brand: '匠心工藝',
    name: '招財貓桌面擺件',
    type: 'desktop',
    collection: '桌面擺件',
    tier: '吉祥題材',
    featured: true,
    hero: true,
    price: 'HK$ 680',
    intro: '經典招財貓題材，色彩明亮、表面光滑，適合店舖收銀台、辦公室及家居角落。',
    details: ['塑膠製作', '吉祥寓意', '禮品推薦'],
    image: 'assets/products/lucky-cat-desk-figure.jpg',
    reference: '價格為單件港幣標價'
  },
  {
    id: 'eagle-desk-sculpture',
    brand: '匠心工藝',
    name: '展翅飛鷹桌面擺件',
    type: 'desktop',
    collection: '桌面擺件',
    tier: '高端陳設',
    featured: true,
    hero: true,
    price: 'HK$ 1,680',
    intro: '展翅飛鷹造型具力量感，適合會議室、主管辦公室及商務禮贈場景。',
    details: ['塑膠雕塑', '仿金屬塗裝', '商務陳設'],
    image: 'assets/products/eagle-desk-sculpture.jpg',
    reference: '價格為單件港幣標價'
  },
  {
    id: 'cartoon-clothing-charm',
    brand: '匠心工藝',
    name: '卡通公仔衣物掛件',
    type: 'charm',
    collection: '衣物掛件',
    tier: '日常配飾',
    featured: false,
    hero: true,
    price: 'HK$ 580',
    intro: '輕巧可愛的塑膠公仔掛件，可搭配背包、外套拉鍊、鑰匙或禮品套裝。',
    details: ['輕量塑膠', '掛扣配件', '日常搭配'],
    image: 'assets/products/cartoon-clothing-charm.jpg',
    reference: '價格為單件港幣標價'
  },
  {
    id: 'astronaut-clothing-keychain',
    brand: '匠心工藝',
    name: '太空人衣物掛件',
    type: 'charm',
    collection: '衣物掛件',
    tier: '潮流掛飾',
    featured: true,
    hero: false,
    price: 'HK$ 780',
    intro: '太空人主題掛件配合繩帶與金屬扣，可用於衣物、背包、鑰匙及活動禮品。',
    details: ['塑膠公仔', '金屬扣件', '潮流禮品'],
    image: 'assets/products/astronaut-clothing-keychain.jpg',
    reference: '價格為單件港幣標價'
  },
  {
    id: 'landscape-wall-decor',
    brand: '匠心工藝',
    name: '山水意境塑膠牆飾',
    type: 'wall',
    collection: '牆飾',
    tier: '空間裝飾',
    featured: true,
    hero: false,
    price: 'HK$ 10,000',
    intro: '大型立體山水構圖搭配細緻分件與現代配色，適合玄關、客廳、辦公室主牆及展示空間。',
    details: ['大型塑膠立體件', '牆面裝飾', '空間美化'],
    image: 'assets/products/landscape-wall-decor.jpg',
    reference: '價格為單件港幣標價'
  }
];

const fallback = 'assets/fallback.svg';
const money = product => product.price || '預約詢價';
const filterMatches = (product, filter) => {
  if (filter === 'all') return true;
  if (filter === 'featured') return product.featured;
  if (filter === 'custom') return true;
  return product.type === filter;
};
const filterLabel = id => (FILTERS.find(f => f.id === id) || FILTERS[0]).label;

function getBasket() {
  try { return JSON.parse(localStorage.getItem('craftsman_plastic_basket_v1') || '[]'); }
  catch { return []; }
}
function setBasket(items) {
  localStorage.setItem('craftsman_plastic_basket_v1', JSON.stringify(items));
  renderBasket();
}
function addBasket(id) {
  const items = getBasket();
  if (!items.includes(id)) items.push(id);
  setBasket(items);
  const button = document.querySelector(`[data-enquire="${id}"]`);
  if (button) {
    const original = button.textContent;
    button.textContent = '已加入諮詢清單';
    button.disabled = true;
    setTimeout(() => { button.textContent = original; button.disabled = false; }, 900);
  }
}
function removeBasket(id) { setBasket(getBasket().filter(item => item !== id)); }

function card(product, compact = false) {
  const details = product.details.slice(0, compact ? 2 : 3).map(item => `<span>${item}</span>`).join('');
  return `
    <article class="product-card ${product.featured ? 'is-featured' : ''}">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name} 作品圖" loading="lazy" onerror="this.onerror=null;this.src='${fallback}'">
        <span class="tier-badge">${product.tier}</span>
      </div>
      <div class="product-body">
        <div class="product-meta"><span>${product.brand}</span><span>${product.collection}</span></div>
        <h3>${product.name}</h3>
        <p>${product.intro}</p>
        <div class="detail-row">${details}</div>
        <div class="price-row"><strong>${money(product)}</strong><small>${product.reference}</small></div>
        <button class="primary small" data-enquire="${product.id}">加入諮詢清單</button>
      </div>
    </article>`;
}

function renderGrid(selector, products, compact = false) {
  const grid = document.querySelector(selector);
  if (!grid) return;
  grid.innerHTML = products.map(product => card(product, compact)).join('');
}
function bindProductButtons() {
  document.querySelectorAll('[data-enquire]').forEach(button => {
    button.addEventListener('click', () => addBasket(button.dataset.enquire));
  });
}
function renderHeroProducts() {
  const hero = document.querySelector('#heroProducts');
  if (!hero) return;
  hero.innerHTML = PRODUCTS.filter(p => p.hero).slice(0, 4).map(product => `
    <a class="hero-product" href="products.html?search=${encodeURIComponent(product.name)}">
      <img src="${product.image}" alt="${product.name}" onerror="this.onerror=null;this.src='${fallback}'">
      <span><b>${product.collection}</b>${product.name}</span>
    </a>`).join('');
}
function renderHome() {
  renderHeroProducts();
  renderGrid('#premiumGrid', PRODUCTS.filter(p => p.featured).slice(0, 6), true);
  renderGrid('#basicGrid', PRODUCTS.slice(0, 4), true);
  bindProductButtons();
}
function getQuery() { return new URLSearchParams(location.search); }
function renderFilters(active) {
  const wrap = document.querySelector('#filterBar');
  if (!wrap) return;
  wrap.innerHTML = FILTERS.map(filter => `<button class="filter-btn ${active === filter.id ? 'active' : ''}" data-filter="${filter.id}">${filter.label}</button>`).join('');
  wrap.querySelectorAll('[data-filter]').forEach(button => {
    button.addEventListener('click', () => {
      const params = getQuery();
      params.set('filter', button.dataset.filter);
      history.replaceState(null, '', `${location.pathname}?${params.toString()}`);
      renderCatalogue();
    });
  });
}
function searchSortProducts() {
  const params = getQuery();
  const filter = params.get('filter') || 'all';
  const search = (document.querySelector('#productSearch')?.value || params.get('search') || '').trim().toLowerCase();
  const sort = document.querySelector('#sortSelect')?.value || 'featured';
  let list = PRODUCTS.filter(product => filterMatches(product, filter));
  if (search) {
    list = list.filter(product => [product.brand, product.name, product.collection, product.intro, ...product.details].join(' ').toLowerCase().includes(search));
  }
  if (sort === 'collection') list.sort((a,b) => (a.collection + a.name).localeCompare(b.collection + b.name, 'zh-Hant-HK'));
  if (sort === 'name') list.sort((a,b) => a.name.localeCompare(b.name, 'zh-Hant-HK'));
  if (sort === 'featured') list.sort((a,b) => Number(b.featured) - Number(a.featured));
  return { list, filter, search };
}
function renderCatalogue() {
  const params = getQuery();
  const active = params.get('filter') || 'all';
  renderFilters(active);
  const searchInput = document.querySelector('#productSearch');
  if (searchInput && !searchInput.value) searchInput.value = params.get('search') || '';
  const { list } = searchSortProducts();
  const count = document.querySelector('#resultCount');
  if (count) count.textContent = `${list.length} 件 ${filterLabel(active)}`;
  const grid = document.querySelector('#catalogueGrid');
  if (grid) grid.innerHTML = list.length ? list.map(product => card(product)).join('') : '<div class="empty-state">暫未找到相符作品。可搜尋「太空人」「招財貓」「飛鷹」「掛件」「牆飾」，或直接加入諮詢清單了解更多。</div>';
  bindProductButtons();
}
function basketMessage(items) {
  if (!items.length) return encodeURIComponent('您好，我想了解香港匠心玉雕文化藝術有限公司的塑膠工藝品。');
  const names = items.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean).map((p, i) => `${i+1}. ${p.name}（${p.collection}，${p.price}）`).join('\n');
  return encodeURIComponent(`您好，我想了解以下塑膠工藝品：\n${names}\n\n請回覆材質、尺寸、交付及訂購詳情，謝謝。`);
}
function renderBasket() {
  const basket = document.querySelector('#basketList');
  const send = document.querySelector('#sendBasket');
  if (!basket && !send) return;
  const items = getBasket();
  document.querySelectorAll('[data-enquiry-count]').forEach(el => { el.textContent = String(items.length); });
  if (basket) basket.innerHTML = items.length ? items.map(id => {
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) return '';
    return `<li><span>${product.name}</span><button aria-label="移除 ${product.name}" onclick="removeBasket('${product.id}')">移除</button></li>`;
  }).join('') : '<li class="muted">尚未加入作品。點擊作品卡上的「加入諮詢清單」即可。</li>';
  if (send) send.href = `mailto:?subject=${encodeURIComponent('塑膠工藝品諮詢')}&body=${basketMessage(items)}`;
}
function bindSearch() {
  const search = document.querySelector('#productSearch');
  const sort = document.querySelector('#sortSelect');
  if (search) search.addEventListener('input', renderCatalogue);
  if (sort) sort.addEventListener('change', renderCatalogue);
}

document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-nav]');
  if (menuToggle && nav) menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
  renderBasket();
  const page = document.body?.dataset?.page || '';
  const hasHomeBlocks = document.querySelector('#heroProducts') || document.querySelector('#premiumGrid') || document.querySelector('#basicGrid');
  const hasCatalogueBlocks = document.querySelector('#catalogueGrid') || document.querySelector('#filterBar');
  if (page === 'home' || hasHomeBlocks) renderHome();
  if (page === 'products' || hasCatalogueBlocks) {
    renderCatalogue();
    bindSearch();
  }
});
