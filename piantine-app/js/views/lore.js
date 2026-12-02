window.PlantApp = window.PlantApp || {};
window.PlantApp.Views = window.PlantApp.Views || {};

(function () {
  const DATA = window.PlantApp.DATA;
  const Store = window.PlantApp.Store;

  function openMoonInfoModal() {
    Store.openModal(
      'Lunar Gardening Almanac',
      'Waxing Gibbous • Moon in Taurus',
      `<div class="flex flex-col gap-3 text-xs leading-relaxed text-on-surface-variant">
         <div class="p-3.5 rounded-xl bg-[#203024] text-[#F3EFE6] flex items-center justify-between">
           <div>
             <span class="mystic-font text-[10px] uppercase tracking-widest text-[#E2CA89] block">Lunar Day 11 • 82% Lit</span>
             <p class="serif-title text-base font-bold text-white mt-0.5">Leaf &amp; Sap Ascension</p>
           </div>
           <span class="px-2.5 py-1 rounded-lg bg-[#324D3A] text-[#E2CA89] font-semibold">Earth Element</span>
         </div>
         <p>In biodynamic and folklore traditions, a waxing moon in Taurus draws moisture gently upward into stems and broad foliage while grounding root stability.</p>
         <div class="grid grid-cols-2 gap-2">
           <div class="p-3 rounded-xl bg-surface-container">
             <span class="font-bold text-primary block mb-1">Recommended</span>
             <span>Foliar misting, wiping leaves, repotting established tropical aroids.</span>
           </div>
           <div class="p-3 rounded-xl bg-error-container/50">
             <span class="font-bold text-error block mb-1">Avoid Today</span>
             <span>Heavy structural pruning or dividing dormant tubers.</span>
           </div>
         </div>
       </div>`
    );
  }

  function openHeroTaleModal() {
    const hero = DATA.LORE_HERO;
    Store.openModal(
      hero.archiveBadge,
      hero.title,
      `<img src="${hero.image}" alt="${Store.escapeHtml(hero.title)}" class="w-full h-44 rounded-xl object-cover">
       <p class="text-xs italic text-primary font-semibold bg-surface-container p-3 rounded-xl">${Store.escapeHtml(hero.quote)}</p>
       <div class="flex flex-col gap-2.5 text-sm text-on-surface-variant leading-relaxed">
         ${hero.fullTale.map((p) => `<p>${Store.escapeHtml(p)}</p>`).join('')}
       </div>
       <div class="p-3.5 rounded-xl bg-[#203024] text-[#E2CA89] text-xs flex items-center justify-between">
         <span>${Store.escapeHtml(hero.affinity)} • ${Store.escapeHtml(hero.ward)}</span>
         <span class="font-bold">${Store.escapeHtml(hero.transit)}</span>
       </div>`
    );
  }

  function openSpeciesLoreModal(species) {
    Store.openModal(
      species.planetTag,
      species.name,
      `<div class="flex items-center gap-3.5">
         <img src="${species.image}" alt="${Store.escapeHtml(species.name)}" class="w-20 h-20 rounded-xl object-cover shrink-0 border border-stone-300">
         <div>
           <span class="text-[11px] font-mono px-2.5 py-0.5 rounded-md ${species.moonBadgeClass}">${Store.escapeHtml(species.moonPhase)}</span>
           <p class="text-xs italic text-on-surface-variant mt-2">${Store.escapeHtml(species.quote)}</p>
         </div>
       </div>
       <div class="flex flex-col gap-2.5 text-sm text-on-surface-variant leading-relaxed">
         ${species.loreBody.map((p) => `<p>${Store.escapeHtml(p)}</p>`).join('')}
       </div>
       <div class="p-3.5 rounded-xl bg-[#EFECE5] text-xs text-[#2B3C2F]">
         <strong>Lunar Ritual:</strong> ${Store.escapeHtml(species.ritual)}
       </div>`
    );
  }

  function render(container) {
    const hero = DATA.LORE_HERO;

    const speciesCardsHtml = DATA.GRIMOIRE_SPECIES.map(
      (sp) => `
        <article class="card-glass rounded-2xl p-3.5 border border-[#D5D0C6] shadow-sm space-y-3">
          <div class="flex gap-3">
            <img src="${sp.image}" alt="${Store.escapeHtml(sp.name)}" class="w-20 h-20 rounded-xl object-cover shrink-0 shadow-sm border border-stone-300">
            <div class="flex-1 min-w-0">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[10px] font-bold ${sp.planetColor} uppercase tracking-wider truncate">${Store.escapeHtml(sp.planetTag)}</span>
                <span class="text-[10px] ${sp.moonBadgeClass} px-2 py-0.5 rounded-md font-mono shrink-0">${Store.escapeHtml(sp.moonPhase)}</span>
              </div>
              <h4 class="serif-title text-base font-bold text-[#202E24] truncate mt-0.5">${Store.escapeHtml(sp.name)}</h4>
              <p class="text-xs text-[#5C6B5F] italic mt-0.5 line-clamp-2">${Store.escapeHtml(sp.quote)}</p>
            </div>
          </div>

          <div class="bg-[#EFECE5] rounded-xl p-2.5 text-xs text-[#405144] flex items-center justify-between gap-2">
            <div>
              <strong class="text-[#2B3C2F]">Lunar Ritual:</strong> ${Store.escapeHtml(sp.ritual)}
            </div>
            <button type="button" data-lore-species="${sp.id}" aria-label="Expand story" class="w-7 h-7 rounded-full bg-[#DFDCD4] hover:bg-[#D0CBC0] flex items-center justify-center text-[#3D5242] shrink-0 active:scale-95 transition-colors">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </button>
          </div>
        </article>
      `
    ).join('');

    container.innerHTML = `
      <div class="view-enter flex flex-col w-full space-y-5 pb-4">
        <!-- Editorial Header -->
        <header class="pt-1 pb-1 flex items-center justify-between">
          <div>
            <span class="mystic-font text-[11px] font-semibold tracking-[0.2em] text-[#7A6B4D] uppercase flex items-center gap-1.5">
              <svg class="w-3.5 h-3.5 text-[#B88E3C]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2a9.96 9.96 0 0 0-7.07 2.93A10 10 0 0 0 2 12a10 10 0 0 0 10 10c4.14 0 7.7-2.52 9.24-6.14a1 1 0 0 0-1.12-1.35A8 8 0 0 1 12 4a7.96 7.96 0 0 1 5.66 2.34 1 1 0 0 0 1.63-.84A9.95 9.95 0 0 0 12 2z"></path>
              </svg>
              Botanical Folklore &amp; Moon
            </span>
            <h1 class="serif-title text-2xl font-bold tracking-tight text-[#1F2C23] mt-0.5">Esoteric Lore</h1>
          </div>
          <div class="flex items-center gap-2">
            <button id="moonInfoBtn" type="button" aria-label="Moon Phase Info" class="w-9 h-9 rounded-full bg-[#DFDCD4] border border-[#CCC7BC] flex items-center justify-center text-[#35483A] shadow-sm hover:bg-[#D5D0C6] active:scale-95 transition-all">
              <svg class="w-5 h-5 text-[#8A7443]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                <path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
              </svg>
            </button>
            <div class="w-9 h-9 rounded-full bg-[#3D5E46] text-amber-100 flex items-center justify-center shadow">
              <svg class="w-4 h-4 text-[#F3EFE6] stroke-current" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">
                <path d="M12 22V10"></path>
                <path d="M12 14c-3-1-5-4-5-7 3 0 6 2 6 5"></path>
                <path d="M12 11c3-1 5-4 5-7-3 0-6 2-6 5"></path>
              </svg>
            </div>
          </div>
        </header>

        <!-- Lunar Calendar Widget -->
        <section class="card-glass rounded-2xl p-4 shadow-sm relative overflow-hidden border border-[#D5D0C6]">
          <div class="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-gradient-to-br from-amber-200/30 to-emerald-200/10 blur-xl pointer-events-none"></div>
          <div class="flex items-start justify-between gap-3 relative z-10">
            <div>
              <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#4A7C59]/15 text-[#2E5439] text-[11px] font-semibold tracking-wide uppercase">
                <span class="w-1.5 h-1.5 rounded-full bg-[#4A7C59] animate-pulse"></span>
                Waxing Gibbous • 82% Lit
              </div>
              <h2 class="serif-title text-lg font-bold text-[#1E2E23] mt-2">Moon in Taurus: Leaf Days</h2>
              <p class="text-xs text-[#526056] leading-relaxed mt-0.5">
                Sap rises toward foliage. Optimal time for foliar misting, repotting rooted aroids, and harvesting protective talisman cuttings.
              </p>
            </div>
            <div class="w-14 h-14 rounded-2xl bg-[#233528] flex flex-col items-center justify-center text-center p-1.5 shadow-md shrink-0 border border-[#8C7646]/30">
              <svg class="w-5 h-5 text-[#E2CA89] stroke-[1.5]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
                <circle cx="12" cy="12" r="2" fill="currentColor" class="opacity-40"></circle>
              </svg>
              <span class="mystic-font text-[9px] font-semibold text-[#E2CA89] mt-1 tracking-widest uppercase">Day 11</span>
            </div>
          </div>

          <div class="grid grid-cols-3 gap-2 mt-3.5 pt-3 border-t border-[#DFDCD4]/80 text-center">
            <div class="bg-[#ECE9E2]/80 rounded-xl py-2 px-1 border border-[#DCD7CB]">
              <span class="block text-[9px] text-[#78857A] uppercase font-semibold tracking-wider">Element</span>
              <span class="text-xs font-semibold text-[#2A4031] flex items-center justify-center gap-1 mt-0.5">Earth</span>
            </div>
            <div class="bg-[#ECE9E2]/80 rounded-xl py-2 px-1 border border-[#DCD7CB]">
              <span class="block text-[9px] text-[#78857A] uppercase font-semibold tracking-wider">Ritual</span>
              <span class="text-xs font-semibold text-[#4A7C59] flex items-center justify-center gap-1 mt-0.5">Mist Foliage</span>
            </div>
            <div class="bg-[#ECE9E2]/80 rounded-xl py-2 px-1 border border-[#DCD7CB]">
              <span class="block text-[9px] text-[#78857A] uppercase font-semibold tracking-wider">Avoid</span>
              <span class="text-xs font-semibold text-[#8C4646] flex items-center justify-center gap-1 mt-0.5">Hard Prune</span>
            </div>
          </div>
        </section>

        <!-- Featured Hero Mythic Tale -->
        <section class="rounded-3xl bg-[#203024] text-[#F3EFE6] overflow-hidden shadow-lg border border-[#3E5C46]/50 relative">
          <div class="relative h-56 w-full overflow-hidden">
            <img src="${hero.image}" alt="${Store.escapeHtml(hero.title)}" class="w-full h-full object-cover brightness-95">
            <div class="absolute inset-0 bg-gradient-to-t from-[#203024] via-[#203024]/40 to-transparent"></div>
            <div class="absolute top-3 left-3 bg-[#17221A]/80 backdrop-blur-md px-3 py-1 rounded-full border border-amber-400/30 text-amber-200 text-[11px] font-medium tracking-wide flex items-center gap-1.5">
              <span class="w-1.5 h-1.5 rounded-full bg-[#8BB693]"></span> ${Store.escapeHtml(hero.archiveBadge)}
            </div>
            <div class="absolute bottom-3 left-4 right-4">
              <span class="mystic-font text-[10px] uppercase tracking-[0.25em] text-[#D8BC76]">${Store.escapeHtml(hero.eyebrow)}</span>
              <h3 class="serif-title text-xl font-bold text-white tracking-wide leading-tight">${Store.escapeHtml(hero.title)}</h3>
            </div>
          </div>

          <div class="p-4 space-y-3">
            <p class="text-xs text-[#C6D2C9] leading-relaxed italic">${Store.escapeHtml(hero.quote)}</p>

            <div class="bg-[#19271E] rounded-2xl p-3 border border-[#2E4735] flex items-center justify-between gap-2">
              <div class="space-y-0.5">
                <span class="text-[9px] uppercase tracking-widest text-[#A3B8AA] font-semibold">Astrological Affinity</span>
                <div class="flex flex-wrap items-center gap-2 text-xs text-[#E1D4B6]">
                  <span>${Store.escapeHtml(hero.affinity)}</span>
                  <span class="text-[#A3B8AA]/40">•</span>
                  <span>${Store.escapeHtml(hero.ward)}</span>
                </div>
              </div>
              <div class="px-2.5 py-1 rounded-lg bg-[#324D3A]/60 border border-[#3E5C46]/50 text-[#E2CA89] text-[11px] font-medium tracking-wide shrink-0">
                ${Store.escapeHtml(hero.transit)}
              </div>
            </div>

            <div class="pt-1 flex items-center justify-between text-xs text-[#A8BAAE] gap-2">
              <span class="flex items-center gap-1.5">
                <svg class="w-3.5 h-3.5 text-[#D4AF37] shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                </svg>
                <span>${Store.escapeHtml(hero.timingNote)}</span>
              </span>
              <button id="readHeroTaleBtn" type="button" class="text-[#E6D199] font-semibold underline underline-offset-4 hover:text-white transition-colors shrink-0">
                Read Tale →
              </button>
            </div>
          </div>
        </section>

        <!-- Grimoire of Species -->
        <div class="flex items-center justify-between pt-1">
          <div>
            <h3 class="serif-title text-lg font-bold text-[#1F2C23]">Grimoire of Species</h3>
            <p class="text-[11px] text-[#69786C]">Mythological traditions &amp; lunar cycles</p>
          </div>
          <span class="text-xs font-semibold text-[#4A7C59] bg-[#4A7C59]/10 px-2.5 py-1 rounded-full">
            ${DATA.GRIMOIRE_SPECIES.length} Species Cataloged
          </span>
        </div>

        ${speciesCardsHtml}

        <!-- Alchemist's Watering Secret -->
        <div class="p-3.5 rounded-2xl bg-[#E0DCCE] border border-[#CFC9BC] flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-[#526B57] text-white flex items-center justify-center shrink-0 shadow-sm">
            <svg class="w-5 h-5 text-[#E8E6E1] stroke-[1.6]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 3h6m-3 0v4m-4 8a4 4 0 008 0l2-5H6l2 5z"></path>
              <circle cx="12" cy="14" r="1.5" fill="currentColor"></circle>
            </svg>
          </div>
          <div class="text-xs">
            <strong class="text-[#223326] block font-semibold">Alchemist's Watering Secret</strong>
            <span class="text-[#556357]">Steep dried chamomile or nettles in rainwater left overnight under the moon for a gentle biostimulant wash.</span>
          </div>
        </div>
      </div>
    `;

    document.getElementById('moonInfoBtn').addEventListener('click', openMoonInfoModal);
    document.getElementById('readHeroTaleBtn').addEventListener('click', openHeroTaleModal);
    container.querySelectorAll('[data-lore-species]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sp = DATA.GRIMOIRE_SPECIES.find((s) => s.id === btn.dataset.loreSpecies);
        if (sp) openSpeciesLoreModal(sp);
      });
    });
  }

  window.PlantApp.Views.lore = { render };
})();
