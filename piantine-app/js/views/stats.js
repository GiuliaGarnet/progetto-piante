window.PlantApp = window.PlantApp || {};
window.PlantApp.Views = window.PlantApp.Views || {};

(function () {
  const DATA = window.PlantApp.DATA;
  const Store = window.PlantApp.Store;
  let selectedBarDay = 'Thu';

  function render(container) {
    const state = Store.getState();
    const activeDayObj = DATA.WEEKLY_WATERING.find((d) => d.day === selectedBarDay) || DATA.WEEKLY_WATERING[3];

    const barsHtml = DATA.WEEKLY_WATERING.map((item) => {
      const isSelected = item.day === selectedBarDay;
      return `
        <button type="button" data-bar-day="${item.day}" class="flex flex-col items-center flex-1 gap-2 h-full justify-end group focus:outline-none">
          <div class="w-full ${item.tone} rounded-t-lg transition-all duration-300 ${isSelected ? 'ring-2 ring-primary ring-offset-2 ring-offset-surface-container-low' : ''}" style="height: ${item.pct}%;"></div>
          <span class="text-xs ${isSelected ? 'text-primary font-bold' : 'text-on-surface-variant font-medium'}">${item.day}</span>
        </button>
      `;
    }).join('');

    const upcomingHtml = DATA.UPCOMING_WATERING.map((item) => {
      const watered = state.wateredIds.includes(item.id);
      return `
        <div class="flex items-center justify-between p-3.5 bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/30 gap-3">
          <div class="flex items-center gap-3.5 min-w-0">
            <div class="w-14 h-14 rounded-xl bg-surface-container shrink-0 shadow-sm ring-1 ring-black/5 overflow-hidden">
              <img src="${item.image}" alt="${Store.escapeHtml(item.alt)}" class="w-full h-full object-cover">
            </div>
            <div class="min-w-0">
              <h4 class="text-sm font-bold text-on-surface leading-snug truncate">${Store.escapeHtml(item.name)}</h4>
              <p class="text-xs text-on-surface-variant font-medium mt-0.5 truncate">${watered ? 'Watered today • Complete' : Store.escapeHtml(item.schedule)}</p>
            </div>
          </div>
          <button type="button" data-water-id="${item.id}" class="${
            watered
              ? 'bg-primary text-on-primary'
              : 'bg-secondary-container text-on-secondary-container hover:bg-primary hover:text-on-primary'
          } text-xs font-bold px-3.5 py-2 rounded-lg transition-all shrink-0 active:scale-95">
            ${watered ? 'Watered ✓' : 'Water now'}
          </button>
        </div>
      `;
    }).join('');

    container.innerHTML = `
      <div class="view-enter flex flex-col w-full pb-4">
        <!-- Monthly Overview Banner -->
        <div class="mb-6 bg-surface-container-low p-6 rounded-xl flex items-center justify-between shadow-sm gap-4">
          <div>
            <span class="text-xs uppercase tracking-wider font-bold text-primary">Monthly Overview</span>
            <h2 class="text-2xl font-headline font-bold text-on-surface mt-1">Your garden is thriving</h2>
            <p class="text-sm text-on-surface-variant mt-1">Average humidity is ideal at 74% this week.</p>
          </div>
          <div class="w-14 h-14 rounded-full bg-primary-fixed flex items-center justify-center shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-primary">
              <path d="M12 22V8"></path>
              <path d="M12 8C12 4 8 3 5 4C4 7 6 11 12 11"></path>
              <path d="M12 8C12 4 16 3 19 4C20 7 18 11 12 11"></path>
            </svg>
          </div>
        </div>

        <!-- Weekly Watering Frequency Chart -->
        <div class="mb-6 bg-surface-container-low p-6 rounded-xl shadow-sm">
          <div class="flex items-center justify-between mb-3">
            <div class="flex items-center gap-2">
              <span class="material-symbols-outlined text-primary">water_drop</span>
              <h3 class="font-headline font-bold text-lg text-on-surface">Watering Frequency</h3>
            </div>
            <span class="text-xs font-bold text-on-surface-variant bg-surface-container px-2.5 py-1 rounded-full">Last 7 days</span>
          </div>
          <p class="text-xs text-on-surface-variant mb-4">Comparison between water given (ml) and target goal.</p>
          <div class="mb-3 px-3 py-2 rounded-lg bg-surface-container flex items-center justify-between text-xs">
            <span class="font-semibold text-on-surface">${activeDayObj.day} Hydration</span>
            <span class="font-bold text-primary">${activeDayObj.ml} ml / ${activeDayObj.goal} ml goal</span>
          </div>
          <div class="flex items-end justify-between h-40 gap-3 pt-2 px-1">
            ${barsHtml}
          </div>
        </div>

        <!-- Two Column Metrics Grid -->
        <div class="grid grid-cols-2 gap-4 mb-6">
          <div class="bg-surface-container-low p-5 rounded-xl shadow-sm flex flex-col justify-between">
            <div class="flex items-center justify-between mb-3">
              <span class="text-xs font-bold uppercase tracking-wider text-secondary">Soil Moisture</span>
              <span class="material-symbols-outlined text-primary text-xl">humidity_percentage</span>
            </div>
            <div class="my-2">
              <span class="text-3xl font-headline font-bold text-on-surface">74%</span>
              <p class="text-xs text-primary font-medium mt-1">Optimal for indoors</p>
            </div>
            <div class="w-full bg-surface-container h-2 rounded-full overflow-hidden mt-2">
              <div class="bg-primary h-full rounded-full" style="width: 74%;"></div>
            </div>
          </div>

          <div class="bg-surface-container-low p-5 rounded-xl shadow-sm flex flex-col justify-between relative overflow-hidden">
            <div class="absolute -right-4 -bottom-4 opacity-10 text-tertiary pointer-events-none">
              <span class="material-symbols-outlined text-8xl icon-filled">military_tech</span>
            </div>
            <div class="flex items-center justify-between mb-3">
              <span class="text-xs font-bold uppercase tracking-wider text-tertiary">Achievement</span>
              <span class="material-symbols-outlined text-tertiary text-xl icon-filled">military_tech</span>
            </div>
            <div class="my-2 z-10">
              <h4 class="font-headline font-bold text-lg text-on-surface">Happy Plant</h4>
              <p class="text-xs text-on-surface-variant mt-1">Badge unlocked for 12 consecutive care days.</p>
            </div>
            <div class="mt-3 z-10">
              <span class="inline-flex items-center gap-1 text-xs font-bold text-tertiary bg-tertiary-fixed px-2.5 py-1 rounded-full">
                <span class="material-symbols-outlined text-xs">verified</span> Level 3
              </span>
            </div>
          </div>
        </div>

        <!-- Upcoming Scheduled Waterings -->
        <div class="bg-surface-container-low p-6 rounded-xl shadow-sm mb-6">
          <div class="flex items-center justify-between mb-4">
            <div class="flex items-center gap-2">
              <span class="material-symbols-outlined text-primary">event_upcoming</span>
              <h3 class="font-headline font-bold text-lg text-on-surface">Upcoming Watering</h3>
            </div>
            <button type="button" id="viewAllWateringBtn" class="text-xs text-primary font-bold hover:underline">View all</button>
          </div>
          <div class="space-y-3">
            ${upcomingHtml}
          </div>
        </div>

        <!-- Botanist Tip Card -->
        <div class="bg-tertiary-fixed/30 p-5 rounded-xl flex items-start gap-4">
          <div class="w-10 h-10 rounded-full bg-tertiary-container flex items-center justify-center shrink-0 text-on-tertiary-container mt-0.5">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-on-tertiary-container">
              <path d="M12 22V8"></path>
              <path d="M12 8C12 4 8 3 5 4C4 7 6 11 12 11"></path>
              <path d="M12 8C12 4 16 3 19 4C20 7 18 11 12 11"></path>
            </svg>
          </div>
          <div>
            <h4 class="text-sm font-headline font-bold text-on-surface">Botanist Tip</h4>
            <p class="text-xs text-on-surface-variant mt-1 leading-relaxed">
              Use room temperature water to avoid shocking the roots of your tropical plants during morning watering.
            </p>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-bar-day]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedBarDay = btn.dataset.barDay;
        render(container);
      });
    });

    container.querySelectorAll('[data-water-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.waterId;
        const idx = state.wateredIds.indexOf(id);
        const item = DATA.UPCOMING_WATERING.find((u) => u.id === id);
        if (idx >= 0) {
          state.wateredIds.splice(idx, 1);
          Store.showToast(`${item ? item.name : 'Plant'} watering unmarked`, 'undo');
        } else {
          state.wateredIds.push(id);
          Store.showToast(`${item ? item.name : 'Plant'} watered!`, 'water_drop');
        }
        Store.saveState();
        render(container);
      });
    });

    document.getElementById('viewAllWateringBtn').addEventListener('click', () => {
      const listHtml = DATA.UPCOMING_WATERING.map((item) => {
        const watered = state.wateredIds.includes(item.id);
        return `
          <div class="p-3.5 rounded-xl bg-surface-container flex items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <img src="${item.image}" alt="${Store.escapeHtml(item.name)}" class="w-11 h-11 rounded-lg object-cover">
              <div>
                <p class="text-sm font-bold text-on-surface">${Store.escapeHtml(item.name)}</p>
                <p class="text-xs text-on-surface-variant">${watered ? 'Watered today' : Store.escapeHtml(item.schedule)}</p>
              </div>
            </div>
            <span class="text-xs font-bold px-2.5 py-1 rounded-full ${watered ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-secondary'}">
              ${watered ? 'Done' : 'Scheduled'}
            </span>
          </div>
        `;
      }).join('');
      Store.openModal('Watering Schedule', 'All Upcoming Waterings', `<div class="flex flex-col gap-2.5">${listHtml}</div>`);
    });
  }

  window.PlantApp.Views.stats = { render };
})();
