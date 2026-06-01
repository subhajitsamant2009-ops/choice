/* ─── MAIN — initialise all modules ────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Nutrition
  renderCategoryTabs();
  applyFilters();
  updateFoodCount();

  // Other pages
  renderLog();
  renderWater();
  renderExercise();

  // Keep food count in sync whenever grid updates
  const observer = new MutationObserver(updateFoodCount);
  observer.observe(document.getElementById('food-grid'), { childList: true });
});

function updateFoodCount() {
  const el = document.getElementById('food-count-num');
  if (el) el.textContent = filteredFoods.length;
}
