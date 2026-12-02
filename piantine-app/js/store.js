window.PlantApp = window.PlantApp || {};

(function () {
  const DATA = window.PlantApp.DATA;
  const STORAGE_KEY = 'verdant_botanical_app_v1';

  const defaultState = {
    plants: structuredClone(DATA.INITIAL_PLANTS),
    plantMode: 'normal', // 'normal' | 'edit' | 'remove'
    wateredIds: [],
    diagnosisHistory: structuredClone(DATA.DIAGNOSIS_HISTORY),
    tips: {
      season: 'autumn',
      lightEnv: 'Bright Indirect',
      savedItems: [],
      checkedAlerts: {},
      completedGuides: [],
      activeCategory: 'All',
      searchQuery: '',
      quickTipIndex: 0
    }
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        plants: Array.isArray(parsed.plants) ? parsed.plants : structuredClone(DATA.INITIAL_PLANTS),
        wateredIds: Array.isArray(parsed.wateredIds) ? parsed.wateredIds : [],
        diagnosisHistory: Array.isArray(parsed.diagnosisHistory) ? parsed.diagnosisHistory : structuredClone(DATA.DIAGNOSIS_HISTORY),
        tips: {
          ...structuredClone(defaultState.tips),
          ...(parsed.tips || {}),
          savedItems: Array.isArray(parsed.tips && parsed.tips.savedItems) ? parsed.tips.savedItems : [],
          checkedAlerts: parsed.tips && typeof parsed.tips.checkedAlerts === 'object' ? parsed.tips.checkedAlerts : {},
          completedGuides: Array.isArray(parsed.tips && parsed.tips.completedGuides) ? parsed.tips.completedGuides : []
        }
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  let state = loadState();
  let toastTimer = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }

  function showToast(message, icon = 'check_circle', tone = 'default') {
    const banner = document.getElementById('toastBanner');
    const msgEl = document.getElementById('toastMessage');
    const iconEl = document.getElementById('toastIcon');
    if (!banner || !msgEl || !iconEl) return;

    msgEl.textContent = message;
    iconEl.textContent = icon;
    banner.className =
      'fixed bottom-24 left-1/2 -translate-x-1/2 z-50 pointer-events-none transition-all duration-200 px-4 py-2.5 rounded-full text-xs font-bold shadow-lg flex items-center gap-2 whitespace-nowrap ' +
      (tone === 'error'
        ? 'bg-error text-on-error'
        : 'bg-inverse-surface text-inverse-on-surface');

    iconEl.className =
      'material-symbols-outlined text-[16px] ' +
      (tone === 'error' ? 'text-on-error' : 'text-primary-fixed');

    requestAnimationFrame(() => {
      banner.classList.remove('opacity-0', 'translate-y-2');
      banner.classList.add('opacity-100', 'translate-y-0');
    });

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      banner.classList.add('opacity-0', 'translate-y-2');
      banner.classList.remove('opacity-100', 'translate-y-0');
    }, 2400);
  }

  function openModal(eyebrow, title, bodyHtml) {
    const backdrop = document.getElementById('modalBackdrop');
    document.getElementById('modalEyebrow').textContent = eyebrow;
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = bodyHtml;
    backdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    const backdrop = document.getElementById('modalBackdrop');
    if (!backdrop) return;
    backdrop.classList.add('hidden');
    document.body.style.overflow = '';
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  window.PlantApp.Store = {
    getState: () => state,
    saveState,
    resetAll: () => {
      state = structuredClone(defaultState);
      saveState();
    },
    showToast,
    openModal,
    closeModal,
    escapeHtml
  };
})();
