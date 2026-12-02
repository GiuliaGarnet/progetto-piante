(function () {
  const DATA = window.PlantApp.DATA;
  const Store = window.PlantApp.Store;
  const Views = window.PlantApp.Views;

  const ROUTES = {
    home: { title: 'Home', showHeader: true, showSaved: false },
    stats: { title: 'Stats', showHeader: true, showSaved: false },
    diagnosis: { title: 'Photo Diagnosis', showHeader: true, showSaved: false },
    tips: { title: 'Botanical Tips', showHeader: true, showSaved: true },
    lore: { title: 'Esoteric Lore', showHeader: false, showSaved: false }
  };

  let currentRoute = 'home';

  function getRouteFromHash() {
    const raw = (window.location.hash || '#home').replace('#', '').toLowerCase();
    return ROUTES[raw] ? raw : 'home';
  }

  function updateChrome(route) {
    const cfg = ROUTES[route];
    const appHeader = document.getElementById('appHeader');
    const appMain = document.getElementById('appMain');
    const headerTitle = document.getElementById('headerTitle');
    const savedBtn = document.getElementById('savedDrawerBtn');

    document.body.classList.toggle('theme-lore', route === 'lore');

    if (cfg.showHeader) {
      appHeader.classList.remove('hidden');
      appMain.classList.remove('pt-5');
      appMain.classList.add('pt-20');
      headerTitle.textContent = cfg.title;
    } else {
      appHeader.classList.add('hidden');
      appMain.classList.remove('pt-20');
      appMain.classList.add('pt-5');
    }

    if (cfg.showSaved) {
      savedBtn.classList.remove('hidden');
      if (Views.tips && Views.tips.syncSavedBadge) Views.tips.syncSavedBadge();
    } else {
      savedBtn.classList.add('hidden');
    }

    document.querySelectorAll('#bottomNav [data-tab]').forEach((tab) => {
      const active = tab.dataset.tab === route;
      tab.classList.toggle('text-primary', active);
      tab.classList.toggle('font-bold', active);
      tab.classList.toggle('text-on-surface-variant', !active);
      if (active) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    });
  }

  function renderCurrentView() {
    currentRoute = getRouteFromHash();
    updateChrome(currentRoute);

    const root = document.getElementById('viewRoot');
    const view = Views[currentRoute];
    if (view && typeof view.render === 'function') {
      view.render(root);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openProfileModal() {
    const state = Store.getState();
    const lights = ['Bright Indirect', 'South Window', 'Medium / Filtered'];
    const completedAlerts = DATA.ALERTS.filter(
      (a) => (state.tips.checkedAlerts[a.id] || []).length === a.checklist.length
    ).length;

    const bodyHtml = `
      <div class="flex items-center gap-3 p-3.5 rounded-xl bg-surface-container">
        <div class="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined">potted_plant</span>
        </div>
        <div>
          <p class="text-sm font-bold text-on-surface">Indoor Plant Caretaker</p>
          <p class="text-xs text-on-surface-variant">${state.plants.length} plants · ${state.tips.completedGuides.length}/${DATA.GUIDES.length} guides · ${completedAlerts}/${DATA.ALERTS.length} alerts</p>
        </div>
      </div>
      <div class="flex flex-col gap-2">
        <span class="text-xs font-bold uppercase tracking-wide text-secondary">Home Light Environment</span>
        <div class="grid grid-cols-3 gap-2">
          ${lights
            .map(
              (l) => `
                <button type="button" data-light-pref="${l}" class="py-2 px-2 rounded-lg text-xs font-bold transition-colors ${
                  state.tips.lightEnv === l ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                }">${l}</button>
              `
            )
            .join('')}
        </div>
      </div>
      <button type="button" id="resetAllStateBtn" class="mt-2 py-2.5 px-4 rounded-xl bg-error-container text-on-error-container text-xs font-bold hover:opacity-90 transition-opacity">
        Reset Demo Data
      </button>
    `;

    Store.openModal('Preferences', 'Botanical Profile', bodyHtml);

    document.querySelectorAll('[data-light-pref]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.tips.lightEnv = btn.dataset.lightPref;
        Store.saveState();
        Store.showToast(`Light set to ${state.tips.lightEnv}`, 'wb_sunny');
        openProfileModal();
      });
    });

    document.getElementById('resetAllStateBtn').addEventListener('click', () => {
      Store.resetAll();
      Store.closeModal();
      Store.showToast('Demo state restored', 'restart_alt');
      renderCurrentView();
    });
  }

  function init() {
    document.getElementById('closeModalBtn').addEventListener('click', Store.closeModal);
    document.getElementById('modalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'modalBackdrop') Store.closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') Store.closeModal();
    });

    document.getElementById('profileBtn').addEventListener('click', openProfileModal);
    document.getElementById('savedDrawerBtn').addEventListener('click', () => {
      if (Views.tips && Views.tips.openSavedModal) {
        Views.tips.openSavedModal(document.getElementById('viewRoot'));
      }
    });

    window.addEventListener('hashchange', renderCurrentView);
    if (!window.location.hash) {
      window.history.replaceState(null, '', '#home');
    }
    renderCurrentView();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
