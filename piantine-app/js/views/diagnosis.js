window.PlantApp = window.PlantApp || {};
window.PlantApp.Views = window.PlantApp.Views || {};

(function () {
  const DATA = window.PlantApp.DATA;
  const Store = window.PlantApp.Store;

  let flashEnabled = false;
  let cameraMirrored = false;
  let customPreviewUrl = null;
  let scanCounter = 0;

  function openDiagnosisDetail(item) {
    const bodyHtml = `
      <div class="flex items-center gap-4">
        <img src="${item.image}" alt="${Store.escapeHtml(item.plant)}" class="w-20 h-20 rounded-xl object-cover bg-surface-container shrink-0">
        <div>
          <span class="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full ${item.badgeClass}">${Store.escapeHtml(item.status)}</span>
          <p class="text-xs text-primary font-bold mt-1.5">${Store.escapeHtml(item.confidence || '95% AI Match')} · ${Store.escapeHtml(item.timeAgo || 'Just now')}</p>
        </div>
      </div>
      <p class="text-sm text-on-surface-variant leading-relaxed">${Store.escapeHtml(item.details || item.summary)}</p>
      <div class="flex flex-col gap-2">
        <h4 class="text-xs font-bold uppercase tracking-wider text-secondary">Recommended Care</h4>
        <ul class="flex flex-col gap-2">
          ${(item.actions || [item.summary]).map(
            (act, idx) => `
              <li class="flex items-start gap-2.5 text-xs text-on-surface bg-surface-container p-3 rounded-lg leading-relaxed">
                <span class="w-5 h-5 rounded-full bg-primary text-on-primary font-bold flex items-center justify-center shrink-0 text-[11px]">${idx + 1}</span>
                <span>${Store.escapeHtml(act)}</span>
              </li>
            `
          ).join('')}
        </ul>
      </div>
    `;
    Store.openModal('Leaf Check-up Result', item.plant, bodyHtml);
  }

  function render(container) {
    const state = Store.getState();
    const previewSrc = customPreviewUrl || 'assets/images/diagnosis-viewfinder.svg';

    const historyHtml = state.diagnosisHistory
      .map(
        (item) => `
          <div data-diag-id="${item.id}" role="button" tabindex="0" class="bg-surface-container-low rounded-xl p-4 flex items-center gap-4 shadow-sm hover:bg-surface-container transition-all cursor-pointer">
            <img src="${item.image}" alt="${Store.escapeHtml(item.plant)}" class="w-14 h-14 rounded-lg object-cover bg-surface-container shrink-0">
            <div class="flex flex-col flex-grow min-w-0">
              <div class="flex items-center justify-between gap-2">
                <span class="font-headline font-semibold text-sm text-on-surface truncate">${Store.escapeHtml(item.plant)}</span>
                <span class="${item.badgeClass} px-2.5 py-0.5 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0">${Store.escapeHtml(item.status)}</span>
              </div>
              <p class="text-xs text-on-surface-variant truncate mt-0.5">${Store.escapeHtml(item.summary)}</p>
              ${
                item.timeAgo
                  ? `<div class="flex items-center gap-1 text-[11px] text-primary mt-1">
                       <span class="material-symbols-outlined text-[14px]">schedule</span>
                       <span>${Store.escapeHtml(item.timeAgo)}</span>
                     </div>`
                  : ''
              }
            </div>
            <span class="material-symbols-outlined text-on-surface-variant text-[18px] shrink-0">chevron_right</span>
          </div>
        `
      )
      .join('');

    container.innerHTML = `
      <div class="view-enter flex flex-col w-full gap-6 pb-4">
        <!-- Intro Card -->
        <div class="bg-surface-container-low rounded-xl p-6 flex flex-col gap-2 shadow-sm">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22V8"></path>
                <path d="M12 8C12 4 8 3 5 4C4 7 6 11 12 11"></path>
                <path d="M12 8C12 4 16 3 19 4C20 7 18 11 12 11"></path>
              </svg>
            </div>
            <div>
              <h2 class="font-headline text-lg font-bold text-on-surface">Ready for a Check-up</h2>
              <p class="text-xs text-on-surface-variant font-body">Frame a leaf to instantly identify what it needs.</p>
            </div>
          </div>
        </div>

        <!-- Camera Viewfinder Simulation -->
        <div class="relative w-full h-80 rounded-2xl overflow-hidden shadow-md bg-surface-container flex flex-col items-center justify-center group">
          <img id="viewfinderPreview" src="${previewSrc}" alt="Leaf viewfinder feed" class="absolute inset-0 w-full h-full object-cover transition-transform duration-300 ${cameraMirrored ? '-scale-x-100' : ''} ${flashEnabled ? 'brightness-110' : 'brightness-95'}">
          <div class="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40 pointer-events-none"></div>

          <!-- Alignment Guidelines -->
          <div class="absolute inset-8 border-2 border-dashed border-white/60 rounded-xl flex items-center justify-center pointer-events-none">
            <div class="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-white"></div>
            <div class="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-white"></div>
            <div class="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-white"></div>
            <div class="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-white"></div>
            <span class="bg-black/45 text-white text-[11px] font-body px-3 py-1 rounded-full backdrop-blur-md">Align leaf here</span>
          </div>

          <!-- Top Camera Controls -->
          <div class="absolute top-4 inset-x-4 flex justify-between items-center z-10">
            <button id="toggleFlashBtn" type="button" aria-label="Toggle flash" class="w-10 h-10 rounded-full ${flashEnabled ? 'bg-tertiary text-on-tertiary' : 'bg-black/30 text-white'} backdrop-blur-md flex items-center justify-center hover:bg-black/50 transition-all">
              <span class="material-symbols-outlined text-[20px]">${flashEnabled ? 'flash_on' : 'flash_off'}</span>
            </button>
            <div class="bg-black/35 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-body flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-primary-fixed animate-pulse"></span>
              <span>AI Ready</span>
            </div>
            <button id="flipCameraBtn" type="button" aria-label="Flip camera" class="w-10 h-10 rounded-full bg-black/30 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/50 transition-all">
              <span class="material-symbols-outlined text-[20px]">flip_camera_ios</span>
            </button>
          </div>

          <!-- Bottom Camera Controls -->
          <div class="absolute bottom-6 inset-x-6 flex justify-around items-center z-10">
            <input id="leafFileInput" type="file" accept="image/*" class="hidden">
            <button id="uploadLeafBtn" type="button" aria-label="Upload leaf photo" class="w-10 h-10 rounded-full bg-black/30 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/50 transition-all">
              <span class="material-symbols-outlined text-[20px]">photo_library</span>
            </button>
            <button id="shutterScanBtn" type="button" aria-label="Analyze leaf" class="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all">
              <span class="material-symbols-outlined text-[32px]">photo_camera</span>
            </button>
            <button id="scanHelpBtn" type="button" aria-label="Framing tips" class="w-10 h-10 rounded-full bg-black/30 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/50 transition-all">
              <span class="material-symbols-outlined text-[20px]">help_outline</span>
            </button>
          </div>
        </div>

        <!-- Recent Diagnostics History -->
        <div class="flex flex-col gap-3">
          <div class="flex justify-between items-center px-1">
            <h3 class="font-headline font-bold text-on-surface text-base">Diagnosis History</h3>
            <button type="button" id="viewAllDiagBtn" class="text-xs text-primary font-bold hover:underline">View all</button>
          </div>
          ${historyHtml}
        </div>
      </div>
    `;

    document.getElementById('toggleFlashBtn').addEventListener('click', () => {
      flashEnabled = !flashEnabled;
      Store.showToast(flashEnabled ? 'Fill light on' : 'Fill light off', flashEnabled ? 'flash_on' : 'flash_off');
      render(container);
    });

    document.getElementById('flipCameraBtn').addEventListener('click', () => {
      cameraMirrored = !cameraMirrored;
      render(container);
    });

    const fileInput = document.getElementById('leafFileInput');
    document.getElementById('uploadLeafBtn').addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        customPreviewUrl = reader.result;
        Store.showToast('Leaf photo loaded in viewfinder', 'photo_library');
        render(container);
      };
      reader.readAsDataURL(file);
    });

    document.getElementById('scanHelpBtn').addEventListener('click', () => {
      Store.openModal(
        'Scanning Guide',
        'How to Frame a Leaf',
        `<ul class="flex flex-col gap-2.5 text-xs text-on-surface leading-relaxed">
           <li class="p-3 rounded-xl bg-surface-container">1. Use soft indirect daylight rather than harsh flash shadows.</li>
           <li class="p-3 rounded-xl bg-surface-container">2. Center one leaf inside the dashed frame so spots or dry margins are sharp.</li>
           <li class="p-3 rounded-xl bg-surface-container">3. Upload an existing photo from your gallery anytime via the bottom-left icon.</li>
         </ul>`
      );
    });

    const shutterBtn = document.getElementById('shutterScanBtn');
    shutterBtn.addEventListener('click', () => {
      if (shutterBtn.disabled) return;
      shutterBtn.disabled = true;
      shutterBtn.innerHTML = '<span class="material-symbols-outlined text-[24px] animate-spin">progress_activity</span>';
      shutterBtn.classList.add('opacity-80');

      setTimeout(() => {
        shutterBtn.innerHTML = '<span class="material-symbols-outlined text-[24px]">check</span>';
        shutterBtn.classList.remove('bg-primary');
        shutterBtn.classList.add('bg-tertiary');

        const template = DATA.SIMULATED_SCANS[scanCounter % DATA.SIMULATED_SCANS.length];
        scanCounter += 1;
        const newDiag = {
          ...template,
          id: 'diag-' + Date.now(),
          timeAgo: 'Just now',
          image: previewSrc
        };

        setTimeout(() => {
          state.diagnosisHistory.unshift(newDiag);
          Store.saveState();
          Store.showToast('Analysis complete!', 'verified');
          render(container);
          openDiagnosisDetail(newDiag);
        }, 700);
      }, 1100);
    });

    container.querySelectorAll('[data-diag-id]').forEach((card) => {
      card.addEventListener('click', () => {
        const item = state.diagnosisHistory.find((d) => d.id === card.dataset.diagId);
        if (item) openDiagnosisDetail(item);
      });
    });

    document.getElementById('viewAllDiagBtn').addEventListener('click', () => {
      const listHtml = state.diagnosisHistory
        .map(
          (item) => `
            <div class="p-3.5 rounded-xl bg-surface-container flex items-center gap-3">
              <img src="${item.image}" alt="${Store.escapeHtml(item.plant)}" class="w-12 h-12 rounded-lg object-cover shrink-0">
              <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-sm font-bold text-on-surface truncate">${Store.escapeHtml(item.plant)}</span>
                  <span class="${item.badgeClass} px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0">${Store.escapeHtml(item.status)}</span>
                </div>
                <p class="text-xs text-on-surface-variant truncate mt-0.5">${Store.escapeHtml(item.summary)}</p>
              </div>
            </div>
          `
        )
        .join('');
      Store.openModal('Archive', `Diagnosis History (${state.diagnosisHistory.length})`, `<div class="flex flex-col gap-2.5">${listHtml}</div>`);
    });
  }

  window.PlantApp.Views.diagnosis = { render };
})();
