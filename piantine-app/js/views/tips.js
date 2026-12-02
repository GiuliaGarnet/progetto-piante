window.PlantApp = window.PlantApp || {};
window.PlantApp.Views = window.PlantApp.Views || {};

(function () {
  const DATA = window.PlantApp.DATA;
  const Store = window.PlantApp.Store;
  let expandedAlertId = null;

  function tipsState() {
    return Store.getState().tips;
  }

  function isSaved(type, id) {
    return tipsState().savedItems.some((item) => item.type === type && item.id === id);
  }

  function syncSavedBadge() {
    const label = document.getElementById('savedCountLabel');
    if (label) label.textContent = String(tipsState().savedItems.length);
  }

  function toggleSavedItem(item, container) {
    const t = tipsState();
    const idx = t.savedItems.findIndex((x) => x.type === item.type && x.id === item.id);
    if (idx >= 0) {
      t.savedItems.splice(idx, 1);
      Store.showToast('Removed from saved tips', 'bookmark_remove');
    } else {
      t.savedItems.push(item);
      Store.showToast('Saved to your botanical list', 'bookmark_added');
    }
    Store.saveState();
    syncSavedBadge();
    if (container) render(container);
  }

  function openGuideModal(guideId, container) {
    const guide = DATA.GUIDES.find((g) => g.id === guideId);
    if (!guide) return;
    const t = tipsState();
    const saved = isSaved('guide', guide.id);
    const completed = t.completedGuides.includes(guide.id);

    let toolHtml = '';
    if (guide.toolType === 'soil-calculator') {
      toolHtml = `
        <div class="rounded-xl bg-surface-container p-4 flex flex-col gap-3">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold uppercase tracking-wide text-primary">Interactive Mix Calculator</span>
            <span id="potVolumeLabel" class="text-xs font-bold text-on-surface bg-surface-container-low px-2.5 py-1 rounded-full">4.0 L batch</span>
          </div>
          <input id="potVolumeRange" type="range" min="1" max="12" step="0.5" value="4" class="w-full accent-[#4a7c59]">
          <div id="mixBreakdown" class="grid grid-cols-2 gap-2 text-xs"></div>
        </div>
      `;
    } else if (guide.toolType === 'watering-checker') {
      toolHtml = `
        <div class="rounded-xl bg-surface-container p-4 flex flex-col gap-3">
          <span class="text-xs font-bold uppercase tracking-wide text-primary">Watering Readiness Check</span>
          <div class="flex flex-col gap-2 text-xs">
            <label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" class="water-check accent-[#4a7c59] w-4 h-4"> Top 5cm (2 in) feels completely dry</label>
            <label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" class="water-check accent-[#4a7c59] w-4 h-4"> Pot feels noticeably light when lifted</label>
            <label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" class="water-check accent-[#4a7c59] w-4 h-4"> Drainage holes are unobstructed</label>
          </div>
          <div id="waterCheckResult" class="p-3 rounded-lg bg-surface-container-low text-xs font-semibold text-on-surface-variant">
            Tick what you observe to get an instant recommendation.
          </div>
        </div>
      `;
    } else if (guide.toolType === 'pole-checker') {
      toolHtml = `
        <div class="rounded-xl bg-surface-container p-4 flex flex-col gap-3">
          <span class="text-xs font-bold uppercase tracking-wide text-primary">Moss Moisture Quick Check</span>
          <div class="grid grid-cols-3 gap-2">
            <button type="button" data-pole-state="dry" class="pole-btn py-2 px-2 rounded-lg bg-surface-container-low text-xs font-bold text-on-surface hover:bg-primary/10">Dry &amp; Crispy</button>
            <button type="button" data-pole-state="damp" class="pole-btn py-2 px-2 rounded-lg bg-surface-container-low text-xs font-bold text-on-surface hover:bg-primary/10">Cool &amp; Damp</button>
            <button type="button" data-pole-state="soggy" class="pole-btn py-2 px-2 rounded-lg bg-surface-container-low text-xs font-bold text-on-surface hover:bg-primary/10">Soaking Wet</button>
          </div>
          <div id="poleResult" class="p-3 rounded-lg bg-surface-container-low text-xs text-on-surface-variant">
            Select how your sphagnum moss feels to the touch.
          </div>
        </div>
      `;
    }

    const bodyHtml = `
      <div class="h-44 w-full rounded-xl bg-cover bg-center shrink-0" style="background-image: url('${guide.image}');"></div>
      <p class="text-sm text-on-surface-variant leading-relaxed">${Store.escapeHtml(guide.summary)}</p>
      <div class="flex flex-col gap-2">
        <h4 class="text-xs font-bold uppercase tracking-wider text-secondary">Step-by-Step Method</h4>
        <ol class="flex flex-col gap-2">
          ${guide.steps
            .map(
              (step, i) => `
                <li class="flex items-start gap-2.5 text-xs text-on-surface leading-relaxed bg-surface-container p-3 rounded-lg">
                  <span class="w-5 h-5 rounded-full bg-primary text-on-primary font-bold flex items-center justify-center shrink-0 text-[11px]">${i + 1}</span>
                  <span>${Store.escapeHtml(step)}</span>
                </li>
              `
            )
            .join('')}
        </ol>
      </div>
      ${toolHtml}
      <div class="flex items-center gap-2 pt-2">
        <button type="button" id="modalSaveGuideBtn" class="flex-1 py-2.5 px-4 rounded-xl bg-surface-container-high text-on-surface text-xs font-bold flex items-center justify-center gap-1.5">
          <span class="material-symbols-outlined text-[16px] ${saved ? 'icon-filled text-primary' : ''}">bookmark</span>
          <span>${saved ? 'Saved' : 'Save Guide'}</span>
        </button>
        <button type="button" id="modalCompleteGuideBtn" class="flex-1 py-2.5 px-4 rounded-xl bg-primary text-on-primary text-xs font-bold flex items-center justify-center gap-1.5">
          <span class="material-symbols-outlined text-[16px]">${completed ? 'task_alt' : 'check'}</span>
          <span>${completed ? 'Completed' : 'Mark as Read'}</span>
        </button>
      </div>
    `;

    Store.openModal(`${guide.badge} · ${guide.readTime}`, guide.title, bodyHtml);

    const rangeEl = document.getElementById('potVolumeRange');
    if (rangeEl) {
      const updateMix = () => {
        const total = parseFloat(rangeEl.value);
        document.getElementById('potVolumeLabel').textContent = `${total.toFixed(1)} L batch`;
        const parts = [
          { name: 'Peat / Coco Coir (40%)', val: (total * 0.4).toFixed(2) },
          { name: 'Pine / Orchid Bark (30%)', val: (total * 0.3).toFixed(2) },
          { name: 'Coarse Perlite (20%)', val: (total * 0.2).toFixed(2) },
          { name: 'Charcoal (10%)', val: (total * 0.1).toFixed(2) }
        ];
        document.getElementById('mixBreakdown').innerHTML = parts
          .map(
            (p) => `
              <div class="p-2.5 rounded-lg bg-surface-container-low flex flex-col">
                <span class="text-[11px] text-secondary">${p.name}</span>
                <span class="text-sm font-bold text-on-surface">${p.val} L</span>
              </div>
            `
          )
          .join('');
      };
      rangeEl.addEventListener('input', updateMix);
      updateMix();
    }

    const waterChecks = document.querySelectorAll('.water-check');
    if (waterChecks.length) {
      const updateWaterCheck = () => {
        const checked = Array.from(waterChecks).map((el) => el.checked);
        const resultEl = document.getElementById('waterCheckResult');
        if (checked[0] && checked[1] && checked[2]) {
          resultEl.textContent = 'Ready to water deeply! Pour slowly until 15% drains through, then empty saucer.';
          resultEl.className = 'p-3 rounded-lg bg-primary/15 text-xs font-bold text-on-primary-fixed';
        } else if (!checked[2] && (checked[0] || checked[1])) {
          resultEl.textContent = 'Check pot drainage first so excess water cannot pool at the roots.';
          resultEl.className = 'p-3 rounded-lg bg-tertiary-fixed/60 text-xs font-bold text-on-tertiary-fixed';
        } else {
          resultEl.textContent = 'Hold off on watering — check again in 2–3 days before saturating.';
          resultEl.className = 'p-3 rounded-lg bg-surface-container-low text-xs font-semibold text-on-surface-variant';
        }
      };
      waterChecks.forEach((c) => c.addEventListener('change', updateWaterCheck));
    }

    const poleBtns = document.querySelectorAll('.pole-btn');
    if (poleBtns.length) {
      const advice = {
        dry: 'Time to rehydrate: invert a small bottle with pinhole cap on top of the pole so water trickles slowly through the moss.',
        damp: 'Ideal moisture! Aerial roots will happily anchor and branch inside the moss.',
        soggy: 'Pause pole watering for 3–4 days and increase gentle airflow to avoid stem rot.'
      };
      poleBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          poleBtns.forEach((b) => b.classList.remove('bg-primary', 'text-on-primary'));
          btn.classList.add('bg-primary', 'text-on-primary');
          document.getElementById('poleResult').textContent = advice[btn.dataset.poleState];
        });
      });
    }

    const saveModalBtn = document.getElementById('modalSaveGuideBtn');
    saveModalBtn.addEventListener('click', () => {
      toggleSavedItem({ type: 'guide', id: guide.id, title: guide.title, subtitle: guide.badge }, container);
      const nowSaved = isSaved('guide', guide.id);
      saveModalBtn.querySelector('span.material-symbols-outlined').classList.toggle('icon-filled', nowSaved);
      saveModalBtn.querySelector('span:last-child').textContent = nowSaved ? 'Saved' : 'Save Guide';
    });

    const completeModalBtn = document.getElementById('modalCompleteGuideBtn');
    completeModalBtn.addEventListener('click', () => {
      const idx = t.completedGuides.indexOf(guide.id);
      if (idx >= 0) {
        t.completedGuides.splice(idx, 1);
        Store.showToast('Guide unmarked', 'radio_button_unchecked');
      } else {
        t.completedGuides.push(guide.id);
        Store.showToast('Guide marked as read!', 'task_alt');
      }
      Store.saveState();
      render(container);
      const nowDone = t.completedGuides.includes(guide.id);
      completeModalBtn.querySelector('span.material-symbols-outlined').textContent = nowDone ? 'task_alt' : 'check';
      completeModalBtn.querySelector('span:last-child').textContent = nowDone ? 'Completed' : 'Mark as Read';
    });
  }

  function openSavedModal(container) {
    const t = tipsState();
    const items = t.savedItems;
    const bodyHtml =
      items.length === 0
        ? `<div class="py-8 text-center flex flex-col items-center gap-2">
             <span class="material-symbols-outlined text-4xl text-secondary">bookmarks</span>
             <p class="text-sm font-bold text-on-surface">No saved tips yet</p>
             <p class="text-xs text-on-surface-variant">Tap any bookmark icon on seasonal advisories, guides, or pro tips to keep them here.</p>
           </div>`
        : `<div class="flex flex-col gap-2.5">
             ${items
               .map(
                 (item) => `
                   <div class="p-3.5 rounded-xl bg-surface-container flex items-center justify-between gap-3">
                     <div class="min-w-0">
                       <span class="text-[10px] font-bold uppercase tracking-wider text-primary">${Store.escapeHtml(item.subtitle)}</span>
                       <p class="text-sm font-bold text-on-surface truncate">${Store.escapeHtml(item.title)}</p>
                     </div>
                     <div class="flex items-center gap-1 shrink-0">
                       ${item.type === 'guide' ? `<button type="button" data-open-saved-guide="${item.id}" class="px-2.5 py-1.5 rounded-lg bg-primary text-on-primary text-xs font-bold">Open</button>` : ''}
                       <button type="button" data-remove-saved="${item.type}:${item.id}" aria-label="Remove saved item" class="p-1.5 rounded-lg text-secondary hover:text-error transition-colors">
                         <span class="material-symbols-outlined text-[18px]">delete</span>
                       </button>
                     </div>
                   </div>
                 `
               )
               .join('')}
           </div>`;

    Store.openModal('Your Collection', `Saved Tips & Guides (${items.length})`, bodyHtml);

    document.querySelectorAll('[data-open-saved-guide]').forEach((btn) => {
      btn.addEventListener('click', () => openGuideModal(btn.dataset.openSavedGuide, container));
    });

    document.querySelectorAll('[data-remove-saved]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [type, id] = btn.dataset.removeSaved.split(':');
        t.savedItems = t.savedItems.filter((x) => !(x.type === type && x.id === id));
        Store.saveState();
        syncSavedBadge();
        render(container);
        openSavedModal(container);
      });
    });
  }

  function render(container) {
    const t = tipsState();
    syncSavedBadge();

    const season = DATA.SEASONS[t.season] || DATA.SEASONS.autumn;
    const seasonSaved = isSaved('season', season.id);

    const seasonPillsHtml = Object.values(DATA.SEASONS)
      .map((s) => {
        const active = s.id === season.id;
        return `<button type="button" data-season="${s.id}" role="tab" aria-selected="${active}" class="px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
          active ? 'bg-primary text-on-primary shadow-sm' : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'
        }">${s.label}</button>`;
      })
      .join('');

    let checkedAlertsCount = 0;
    const alertsHtml = DATA.ALERTS.map((alert) => {
      const checkedIndices = t.checkedAlerts[alert.id] || [];
      const allDone = checkedIndices.length === alert.checklist.length;
      if (allDone) checkedAlertsCount += 1;
      const isExpanded = expandedAlertId === alert.id;
      const iconBg = alert.tone === 'primary' ? 'bg-primary/10 text-primary' : 'bg-tertiary/10 text-tertiary';
      const labelTone = alert.tone === 'primary' ? 'text-primary' : 'text-tertiary';
      const dotColor = allDone ? 'bg-primary' : alert.tone === 'primary' ? 'bg-tertiary' : 'bg-primary';

      return `
        <div class="rounded-xl bg-surface-container transition-all hover:shadow-md overflow-hidden">
          <button type="button" data-toggle-alert="${alert.id}" class="w-full text-left flex items-start gap-4 p-4 cursor-pointer">
            <div class="w-12 h-12 rounded-xl ${iconBg} flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined icon-filled">${alert.icon}</span>
            </div>
            <div class="flex flex-col flex-grow min-w-0">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-bold ${labelTone} uppercase tracking-wide truncate">${Store.escapeHtml(alert.species)}</span>
                <div class="flex items-center gap-1.5 shrink-0">
                  ${
                    allDone
                      ? '<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/15 text-primary">Done</span>'
                      : `<span class="w-2 h-2 rounded-full ${dotColor}"></span>`
                  }
                  <span class="material-symbols-outlined text-[18px] text-secondary transition-transform ${isExpanded ? 'rotate-180' : ''}">expand_more</span>
                </div>
              </div>
              <h4 class="text-base font-bold text-on-surface truncate">${Store.escapeHtml(alert.title)}</h4>
              <p class="text-xs text-on-surface-variant ${isExpanded ? '' : 'line-clamp-2'} mt-1 leading-relaxed">${Store.escapeHtml(alert.summary)}</p>
            </div>
          </button>
          ${
            isExpanded
              ? `<div class="px-4 pb-4 pt-1 border-t border-outline-variant/25 flex flex-col gap-3">
                   <div class="flex flex-wrap gap-1.5 pt-2">
                     ${alert.metrics.map((m) => `<span class="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface-variant">${Store.escapeHtml(m)}</span>`).join('')}
                   </div>
                   <div class="flex flex-col gap-2">
                     ${alert.checklist
                       .map((step, idx) => {
                         const checked = checkedIndices.includes(idx);
                         return `
                           <label class="flex items-start gap-2.5 p-2.5 rounded-lg bg-surface-container-low cursor-pointer hover:bg-surface-container-high/60 transition-colors">
                             <input type="checkbox" data-alert-check="${alert.id}" data-step-idx="${idx}" ${checked ? 'checked' : ''} class="mt-0.5 accent-[#4a7c59] w-4 h-4 rounded">
                             <span class="text-xs leading-relaxed ${checked ? 'line-through text-secondary' : 'text-on-surface'}">${Store.escapeHtml(step)}</span>
                           </label>
                         `;
                       })
                       .join('')}
                   </div>
                 </div>`
              : ''
          }
        </div>
      `;
    }).join('');

    const categories = ['All', 'Soil', 'Watering', 'Climbing'];
    const filterPillsHtml = categories
      .map((cat) => {
        const active = t.activeCategory === cat;
        return `<button type="button" data-filter-cat="${cat}" class="px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
          active ? 'bg-on-surface text-inverse-on-surface shadow-sm' : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'
        }">${cat}</button>`;
      })
      .join('');

    const query = (t.searchQuery || '').trim().toLowerCase();
    const filteredGuides = DATA.GUIDES.filter((g) => {
      const matchesCat = t.activeCategory === 'All' || g.category === t.activeCategory;
      const matchesQuery =
        !query ||
        g.title.toLowerCase().includes(query) ||
        g.badge.toLowerCase().includes(query) ||
        g.summary.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });

    const guidesCountLabel =
      filteredGuides.length === DATA.GUIDES.length
        ? `${DATA.GUIDES.length} guides available`
        : `${filteredGuides.length} of ${DATA.GUIDES.length} shown`;

    const guidesGridHtml =
      filteredGuides.length === 0
        ? `<div class="rounded-xl bg-surface-container-low p-6 text-center flex flex-col items-center gap-2">
             <span class="material-symbols-outlined text-3xl text-secondary">search_off</span>
             <p class="text-sm font-bold text-on-surface">No matching guides</p>
             <button type="button" id="resetGuideFiltersBtn" class="text-xs font-bold text-primary hover:underline">Reset filters</button>
           </div>`
        : filteredGuides
            .map((guide) => {
              const saved = isSaved('guide', guide.id);
              const completed = t.completedGuides.includes(guide.id);
              return `
                <article class="rounded-xl bg-surface-container-low overflow-hidden shadow-sm flex flex-col transition-shadow hover:shadow-md">
                  <div role="button" tabindex="0" data-open-guide="${guide.id}" class="h-44 w-full bg-cover bg-center relative cursor-pointer" style="background-image: url('${guide.image}');">
                    <div class="absolute inset-0 bg-gradient-to-t from-on-surface/70 via-on-surface/10 to-transparent flex items-end justify-between p-4">
                      <span class="text-xs font-bold text-inverse-on-surface bg-on-surface/50 backdrop-blur-md px-3 py-1 rounded-full">${Store.escapeHtml(guide.badge)}</span>
                      ${completed ? '<span class="text-[11px] font-bold text-on-primary bg-primary px-2.5 py-1 rounded-full flex items-center gap-1"><span class="material-symbols-outlined text-[13px]">check</span>Read</span>' : ''}
                    </div>
                  </div>
                  <div class="p-5 flex flex-col gap-3">
                    <div class="flex items-start justify-between gap-2">
                      <h4 class="text-base font-headline font-bold text-on-surface">${Store.escapeHtml(guide.title)}</h4>
                      <button type="button" data-save-guide="${guide.id}" aria-label="Bookmark guide" class="p-1.5 -mr-1.5 -mt-1 rounded-lg text-primary hover:bg-primary/10 transition-colors shrink-0">
                        <span class="material-symbols-outlined text-[20px] ${saved ? 'icon-filled' : ''}">bookmark</span>
                      </button>
                    </div>
                    <p class="text-xs text-on-surface-variant leading-relaxed">${Store.escapeHtml(guide.summary)}</p>
                    <div class="flex items-center justify-between pt-2 border-t border-outline-variant/20">
                      <span class="text-xs text-secondary flex items-center gap-1">
                        <span class="material-symbols-outlined text-sm">schedule</span> ${Store.escapeHtml(guide.readTime)}
                      </span>
                      <button type="button" data-open-guide="${guide.id}" class="px-4 py-2 rounded-lg bg-primary text-on-primary text-xs font-bold shadow-sm hover:opacity-90 transition-opacity">
                        Read Guide
                      </button>
                    </div>
                  </div>
                </article>
              `;
            })
            .join('');

    const tip = DATA.PRO_TIPS[t.quickTipIndex % DATA.PRO_TIPS.length];
    const quickTipSaved = isSaved('quicktip', tip.id);

    container.innerHTML = `
      <div class="view-enter flex flex-col w-full gap-6 pb-4">
        <!-- Top Greeting & Seasonal Banner -->
        <section class="flex flex-col gap-3">
          <div class="flex items-center justify-between gap-3">
            <div>
              <span class="text-xs uppercase tracking-wider font-bold text-primary">Current Season: ${season.label}</span>
              <h2 class="text-2xl font-headline font-bold text-on-surface">Botanical Care Tips</h2>
            </div>
            <button id="cycleSeasonBtn" type="button" title="Switch season advisory" class="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-tertiary shadow-sm hover:bg-primary-fixed/40 transition-colors shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22V8"></path>
                <path d="M12 8C12 4 8 3 5 4C4 7 6 11 12 11"></path>
                <path d="M12 8C12 4 16 3 19 4C20 7 18 11 12 11"></path>
              </svg>
            </button>
          </div>

          <div id="seasonPills" class="flex items-center gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Select season">
            ${seasonPillsHtml}
          </div>

          <div class="relative overflow-hidden rounded-xl bg-surface-container-low p-6 shadow-sm flex flex-col gap-4">
            <div class="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-primary-fixed/20 pointer-events-none"></div>
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2 text-tertiary">
                <span class="material-symbols-outlined icon-filled">${season.icon}</span>
                <span class="text-xs font-bold tracking-wide uppercase">${Store.escapeHtml(season.title)}</span>
              </div>
              <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary">${Store.escapeHtml(season.tag)}</span>
            </div>
            <p class="text-sm text-on-surface-variant leading-relaxed">${Store.escapeHtml(season.body)}</p>
            <div class="flex items-center justify-between pt-2">
              <span class="text-xs text-secondary font-semibold">${Store.escapeHtml(season.updated)}</span>
              <button id="saveSeasonTipBtn" type="button" class="text-xs font-bold text-primary flex items-center gap-1 hover:opacity-80 transition-opacity px-2.5 py-1.5 rounded-lg bg-primary/10">
                <span>${seasonSaved ? 'Saved' : 'Save tip'}</span>
                <span class="material-symbols-outlined text-sm ${seasonSaved ? 'icon-filled' : ''}">bookmark</span>
              </button>
            </div>
          </div>
        </section>

        <!-- Plant Care Alerts -->
        <section class="flex flex-col gap-3">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-headline font-bold text-on-surface">Plant Care Alerts</h3>
            <span class="text-xs text-secondary font-semibold">${checkedAlertsCount}/${DATA.ALERTS.length} checked</span>
          </div>
          <div id="alertsList" class="flex flex-col gap-3">${alertsHtml}</div>
        </section>

        <!-- Guides & Tricks -->
        <section class="flex flex-col gap-3">
          <div class="flex items-center justify-between gap-2">
            <h3 class="text-lg font-headline font-bold text-on-surface">Guides &amp; Tricks</h3>
            <span class="text-xs text-secondary font-semibold">${guidesCountLabel}</span>
          </div>

          <div class="flex flex-col gap-2.5">
            <div class="relative">
              <span class="material-symbols-outlined text-[18px] text-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">search</span>
              <input id="guideSearchInput" type="search" value="${Store.escapeHtml(t.searchQuery)}" placeholder="Search soil mix, watering, moss poles..." class="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-container-low text-sm text-on-surface placeholder:text-secondary/70 border border-outline-variant/40 focus:outline-none focus:border-primary transition-colors">
            </div>
            <div id="guideFilterPills" class="flex items-center gap-2 overflow-x-auto pb-1">${filterPillsHtml}</div>
          </div>

          <div id="guidesGrid" class="grid grid-cols-1 gap-4">${guidesGridHtml}</div>
        </section>

        <!-- Quick Pro Tip -->
        <section class="rounded-xl bg-secondary-fixed/60 p-5 flex items-center gap-4 shadow-sm">
          <div class="w-10 h-10 rounded-full bg-tertiary text-on-tertiary flex items-center justify-center shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 22V8"></path>
              <path d="M12 8C12 4 8 3 5 4C4 7 6 11 12 11"></path>
              <path d="M12 8C12 4 16 3 19 4C20 7 18 11 12 11"></path>
            </svg>
          </div>
          <div class="flex flex-col flex-grow min-w-0">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold text-on-secondary-fixed-variant uppercase">Quick Pro Tip · ${(t.quickTipIndex % DATA.PRO_TIPS.length) + 1}/${DATA.PRO_TIPS.length}</span>
              <div class="flex items-center gap-1">
                <button id="saveQuickTipBtn" type="button" aria-label="Save quick tip" class="p-1.5 rounded-lg text-on-secondary-fixed-variant hover:bg-on-secondary-fixed/10 transition-colors">
                  <span class="material-symbols-outlined text-[18px] ${quickTipSaved ? 'icon-filled' : ''}">bookmark</span>
                </button>
                <button id="nextQuickTipBtn" type="button" aria-label="Next pro tip" class="p-1.5 rounded-lg text-on-secondary-fixed-variant hover:bg-on-secondary-fixed/10 transition-colors">
                  <span class="material-symbols-outlined text-[18px]">autorenew</span>
                </button>
              </div>
            </div>
            <p class="text-xs text-on-secondary-fixed mt-1 leading-relaxed">${Store.escapeHtml(tip.text)}</p>
          </div>
        </section>
      </div>
    `;

    container.querySelectorAll('[data-season]').forEach((btn) => {
      btn.addEventListener('click', () => {
        t.season = btn.dataset.season;
        Store.saveState();
        render(container);
      });
    });

    document.getElementById('cycleSeasonBtn').addEventListener('click', () => {
      const order = Object.keys(DATA.SEASONS);
      const next = order[(order.indexOf(t.season) + 1) % order.length];
      t.season = next;
      Store.saveState();
      Store.showToast(`Switched to ${DATA.SEASONS[next].label} advisory`, DATA.SEASONS[next].icon);
      render(container);
    });

    document.getElementById('saveSeasonTipBtn').addEventListener('click', () => {
      toggleSavedItem({ type: 'season', id: season.id, title: season.title, subtitle: `${season.label} Advisory` }, container);
    });

    document.getElementById('alertsList').addEventListener('click', (e) => {
      if (e.target.matches('[data-alert-check]') || e.target.closest('label')) return;
      const btn = e.target.closest('[data-toggle-alert]');
      if (!btn) return;
      expandedAlertId = expandedAlertId === btn.dataset.toggleAlert ? null : btn.dataset.toggleAlert;
      render(container);
    });

    document.getElementById('alertsList').addEventListener('change', (e) => {
      const cb = e.target.closest('[data-alert-check]');
      if (!cb) return;
      const id = cb.dataset.alertCheck;
      const idx = Number(cb.dataset.stepIdx);
      const set = new Set(t.checkedAlerts[id] || []);
      if (cb.checked) set.add(idx);
      else set.delete(idx);
      t.checkedAlerts[id] = Array.from(set);
      Store.saveState();
      render(container);
    });

    container.querySelectorAll('[data-filter-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        t.activeCategory = btn.dataset.filterCat;
        Store.saveState();
        render(container);
      });
    });

    const searchInput = document.getElementById('guideSearchInput');
    searchInput.addEventListener('input', () => {
      const caret = searchInput.selectionStart;
      t.searchQuery = searchInput.value;
      Store.saveState();
      render(container);
      const restored = document.getElementById('guideSearchInput');
      if (restored) {
        restored.focus();
        restored.setSelectionRange(caret, caret);
      }
    });

    const resetBtn = document.getElementById('resetGuideFiltersBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        t.activeCategory = 'All';
        t.searchQuery = '';
        Store.saveState();
        render(container);
      });
    }

    container.querySelectorAll('[data-save-guide]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const guide = DATA.GUIDES.find((g) => g.id === btn.dataset.saveGuide);
        if (guide) {
          toggleSavedItem({ type: 'guide', id: guide.id, title: guide.title, subtitle: guide.badge }, container);
        }
      });
    });

    container.querySelectorAll('[data-open-guide]').forEach((el) => {
      el.addEventListener('click', () => openGuideModal(el.dataset.openGuide, container));
    });

    document.getElementById('nextQuickTipBtn').addEventListener('click', () => {
      t.quickTipIndex = (t.quickTipIndex + 1) % DATA.PRO_TIPS.length;
      Store.saveState();
      render(container);
    });

    document.getElementById('saveQuickTipBtn').addEventListener('click', () => {
      toggleSavedItem({ type: 'quicktip', id: tip.id, title: tip.text, subtitle: 'Quick Pro Tip' }, container);
    });
  }

  window.PlantApp.Views.tips = {
    render,
    openSavedModal,
    syncSavedBadge
  };
})();
