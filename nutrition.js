/* ─── NUTRITION ─────────────────────────────────────────────── */
let selectedFood = null;
let qty = 100;
let filteredFoods = [...FOODS];
let activeCategory = 'All';

function renderCategoryTabs() {
  const wrap = document.getElementById('category-tabs');
  if (!wrap) return;
  wrap.innerHTML = CATEGORIES.map(cat => `
    <button class="cat-tab${cat === activeCategory ? ' active' : ''}"
            onclick="setCategory('${cat}')">${cat}</button>
  `).join('');
}

function setCategory(cat) {
  activeCategory = cat;
  renderCategoryTabs();
  applyFilters();
}

function applyFilters() {
  const q = document.getElementById('food-input').value.trim().toLowerCase();
  filteredFoods = FOODS.filter(f => {
    const matchCat = activeCategory === 'All' || f.category === activeCategory;
    const matchQ   = !q || f.label.toLowerCase().includes(q);
    return matchCat && matchQ;
  });
  renderFoodGrid();
}

function filterFoods(q) {
  applyFilters();
}

function renderFoodGrid() {
  const g = document.getElementById('food-grid');
  if (filteredFoods.length === 0) {
    g.innerHTML = '';
    document.getElementById('no-results').style.display = 'block';
    return;
  }
  document.getElementById('no-results').style.display = 'none';
  g.innerHTML = filteredFoods.map(f => `
    <div class="food-chip${selectedFood && selectedFood.id === f.id ? ' selected' : ''}"
         onclick="selectFood('${f.id}')">
      <span class="food-icon">${f.icon}</span>
      <div class="food-chip-info">
        <span class="food-chip-name">${f.label}</span>
        <span class="food-chip-cat">${f.category}</span>
      </div>
    </div>`).join('');
}

function selectFood(id) {
  selectedFood = FOODS.find(f => f.id === id);
  qty = 100;
  document.getElementById('qty-slider').value = 100;
  document.getElementById('qty-display').textContent = '100g';
  renderFoodGrid();
  renderNutrientPanel();
  document.getElementById('nutrient-panel').style.display = 'block';
  document.getElementById('nutrient-panel').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function updateQty(v) {
  qty = parseInt(v);
  document.getElementById('qty-display').textContent = qty + 'g';
  renderNutrientPanel();
}

function renderNutrientPanel() {
  if (!selectedFood) return;
  const r = qty / 100;
  document.getElementById('panel-title').textContent = `${selectedFood.icon} ${selectedFood.label} (${qty}g)`;
  document.getElementById('panel-category').textContent = selectedFood.category;
  document.getElementById('m-cal').textContent  = Math.round(selectedFood.cal  * r);
  document.getElementById('m-pro').textContent  = (selectedFood.pro  * r).toFixed(1) + 'g';
  document.getElementById('m-fat').textContent  = (selectedFood.fat  * r).toFixed(1) + 'g';
  document.getElementById('m-carb').textContent = (selectedFood.carb * r).toFixed(1) + 'g';

  document.getElementById('micro-bars').innerHTML = MICROS.map(m => {
    const val = selectedFood[m.key] * r;
    const pct = Math.min(100, (val / m.max) * 100);
    const disp = m.unit === 'mg' ? Math.round(val).toLocaleString() : val.toFixed(1);
    const status = pct > 80 ? '⚠️' : pct > 40 ? '✅' : '';
    return `<div class="bar-row">
      <span class="bar-lbl">${m.label}</span>
      <div class="bar-track">
        <div class="bar-fill" style="width:${pct.toFixed(1)}%;background:${m.color};"></div>
      </div>
      <span class="bar-val">${disp}${m.unit} ${status}</span>
    </div>`;
  }).join('');
}
