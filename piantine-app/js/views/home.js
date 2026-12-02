window.PlantApp = window.PlantApp || {};
window.PlantApp.Views = window.PlantApp.Views || {};

(function () {
  const DATA = window.PlantApp.DATA;
  const Store = window.PlantApp.Store;

  function computeHealthLabel(score) {
    if (score >= 96) return `Perfect (${score}%)`;
    if (score >= 90) return `Excellent (${score}%)`;
    if (score >= 85) return `Great (${score}%)`;
    return `Good (${score}%)`;
  }

  function openPlantFormModal(existingPlant) {
    const isEdit = Boolean(existingPlant);
    const plant = existingPlant || {
      name: '',
      subtitle: 'Water in 5 days',
      room: 'Living Room',
      moisture: 60,
      healthScore: 95,
      image: DATA.PLANT_IMAGE_PRESETS[0].value
    };

    const parsedScore = existingPlant
      ? parseInt((existingPlant.healthLabel.match(/\d+/) || ['92'])[0], 10)
      : 95;

    const bodyHtml = `
      <form id="plantForm" class="flex flex-col gap-3.5">
        <div>
          <label class="block text-xs font-bold text-secondary mb-1" for="plantNameInput">Plant Name</label>
          <input id="plantNameInput" required type="text" value="${Store.escapeHtml(plant.name)}" placeholder="e.g. Calathea Orbifolia" class="w-full px-3.5 py-2.5 rounded-xl bg-surface-container text-sm text-on-surface border border-outline-variant/40 focus:outline-none focus:border-primary">
        </div>
        <div>
          <label class="block text-xs font-bold text-secondary mb-1" for="plantSubInput">Variety &amp; Watering Note</label>
          <input id="plantSubInput" required type="text" value="${Store.escapeHtml(plant.subtitle)}" placeholder="e.g. Orbifolia • Water in 4 days" class="w-full px-3.5 py-2.5 rounded-xl bg-surface-container text-sm text-on-surface border border-outline-variant/40 focus:outline-none focus:border-primary">
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold text-secondary mb-1" for="plantRoomInput">Room</label>
            <input id="plantRoomInput" required type="text" value="${Store.escapeHtml(plant.room)}" placeholder="Living Room" class="w-full px-3.5 py-2.5 rounded-xl bg-surface-container text-sm text-on-surface border border-outline-variant/40 focus:outline-none focus:border-primary">
          </div>
          <div>
            <label class="block text-xs font-bold text-secondary mb-1" for="plantImageSelect">Photo</label>
            <select id="plantImageSelect" class="w-full px-3 py-2.5 rounded-xl bg-surface-container text-sm text-on-surface border border-outline-variant/40 focus:outline-none focus:border-primary">
              ${DATA.PLANT_IMAGE_PRESETS.map(
                (p) => `<option value="${p.value}" ${p.value === plant.image ? 'selected' : ''}>${p.label}</option>`
              ).join('')}
            </select>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold text-secondary mb-1" for="plantMoistureInput">Soil Moisture (<span id="moistureValLabel">${plant.moisture}</span>%)</label>
            <input id="plantMoistureInput" type="range" min="10" max="100" value="${plant.moisture}" class="w-full accent-[#4a7c59]">
          </div>
          <div>
            <label class="block text-xs font-bold text-secondary mb-1" for="plantHealthInput">Health (<span id="healthValLabel">${parsedScore}</span>%)</label>
            <input id="plantHealthInput" type="range" min="50" max="100" value="${parsedScore}" class="w-full accent-[#4a7c59]">
          </div>
        </div>
        <button type="submit" class="mt-2 py-3 px-4 rounded-xl bg-primary text-on-primary text-sm font-bold shadow-sm hover:opacity-95 transition-opacity">
          ${isEdit ? 'Save Changes' : 'Add to Collection'}
        </button>
      </form>
    `;

    Store.openModal(isEdit ? 'Edit Companion' : 'New Companion', isEdit ? plant.name : 'Add a New Plant', bodyHtml);

    const moistureRange = document.getElementById('plantMoistureInput');
    const healthRange = document.getElementById('plantHealthInput');
    moistureRange.addEventListener('input', () => {
      document.getElementById('moistureValLabel').textContent = moistureRange.value;
    });
    healthRange.addEventListener('input', () => {
      document.getElementById('healthValLabel').textContent = healthRange.value;
    });

    document.getElementById('plantForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const state = Store.getState();
      const name = document.getElementById('plantNameInput').value.trim();
      const subtitle = document.getElementById('plantSubInput').value.trim();
      const room = document.getElementById('plantRoomInput').value.trim();
      const image = document.getElementById('plantImageSelect').value;
      const moisture = Number(moistureRange.value);
      const score = Number(healthRange.value);
      const isLow = moisture < 35;
      const moistureStatus = isLow ? `${moisture}% (Low)` : `${moisture}%`;

      if (isEdit) {
        const idx = state.plants.findIndex((p) => p.id === plant.id);
        if (idx >= 0) {
          state.plants[idx] = {
            ...state.plants[idx],
            name,
            subtitle,
            room,
            image,
            moisture,
            moistureStatus,
            isLowMoisture: isLow,
            healthLabel: computeHealthLabel(score)
          };
        }
        state.plantMode = 'normal';
        Store.showToast(`${name} updated`, 'check_circle');
      } else {
        state.plants.unshift({
          id: 'plant-' + Date.now(),
          name,
          subtitle,
          room,
          image,
          moisture,
          moistureStatus,
          isLowMoisture: isLow,
          healthLabel: computeHealthLabel(score),
          favorite: true,
          alt: `${name} houseplant`
        });
        Store.showToast(`${name} added to My Plants`, 'eco');
      }

      Store.saveState();
      Store.closeModal();
      render(document.getElementById('viewRoot'));
    });
  }

  function render(container) {
    const state = Store.getState();
    const mode = state.plantMode;

    const modeBanner =
      mode === 'edit'
        ? `<div class="mb-4 px-4 py-2.5 rounded-xl bg-surface-container-high border border-primary/30 flex items-center justify-between text-xs font-semibold text-on-surface">
             <span>Edit mode active — tap any plant card to edit.</span>
             <button type="button" id="cancelModeBtn" class="text-primary font-bold hover:underline">Done</button>
           </div>`
        : mode === 'remove'
          ? `<div class="mb-4 px-4 py-2.5 rounded-xl bg-error-container/70 border border-error/30 flex items-center justify-between text-xs font-semibold text-on-error-container">
               <span>Remove mode active — tap a plant card to remove it.</span>
               <button type="button" id="cancelModeBtn" class="font-bold underline">Done</button>
             </div>`
          : '';

    const cardsHtml = state.plants
      .map((plant) => {
        const ringClass =
          mode === 'edit'
            ? 'ring-2 ring-primary/60 cursor-pointer hover:shadow-md'
            : mode === 'remove'
              ? 'ring-2 ring-error/50 cursor-pointer hover:bg-error-container/20'
              : '';

        return `
          <div data-plant-card="${plant.id}" class="bg-surface-container-low rounded-2xl p-5 shadow-[0_4px_20px_rgba(46,50,48,0.06)] flex flex-col justify-between relative overflow-hidden group transition-all ${ringClass}">
            <div class="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full pointer-events-none"></div>
            <div class="flex gap-4 items-start">
              <div class="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 relative bg-surface-container">
                <img class="w-full h-full object-cover" src="${plant.image}" alt="${Store.escapeHtml(plant.alt || plant.name)}">
                <div class="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent"></div>
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs font-semibold text-tertiary bg-tertiary-fixed/30 px-2 py-0.5 rounded-full truncate">${Store.escapeHtml(plant.room)}</span>
                  <button type="button" data-fav-plant="${plant.id}" aria-label="Toggle favorite" class="p-1 -m-1 rounded-full hover:bg-primary/10 transition-colors">
                    <span class="material-symbols-outlined text-primary text-[20px] ${plant.favorite ? 'icon-filled' : ''}">favorite</span>
                  </button>
                </div>
                <h3 class="font-headline font-bold text-lg text-on-surface truncate mt-1">${Store.escapeHtml(plant.name)}</h3>
                <p class="text-xs text-on-surface-variant truncate">${Store.escapeHtml(plant.subtitle)}</p>
              </div>
            </div>

            <div class="mt-5 pt-4 border-t border-outline-variant/15 flex flex-col gap-3">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <span class="material-symbols-outlined text-primary text-[18px]">health_and_safety</span>
                  <span class="text-xs font-semibold text-on-surface">Health status</span>
                </div>
                <div class="flex items-center gap-1.5 bg-primary-fixed/40 px-2.5 py-1 rounded-full">
                  <span class="w-2 h-2 rounded-full bg-primary"></span>
                  <span class="text-xs font-bold text-on-primary-fixed">${Store.escapeHtml(plant.healthLabel)}</span>
                </div>
              </div>

              <div class="flex flex-col gap-1.5">
                <div class="flex justify-between text-xs">
                  <span class="text-on-surface-variant flex items-center gap-1">
                    <span class="material-symbols-outlined text-[16px]">humidity_percentage</span> Soil moisture
                  </span>
                  <span class="font-bold ${plant.isLowMoisture ? 'text-error' : 'text-on-surface'}">${Store.escapeHtml(plant.moistureStatus)}</span>
                </div>
                <div class="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                  <div class="${plant.isLowMoisture ? 'bg-error' : 'bg-primary'} h-full rounded-full transition-all duration-500" style="width: ${plant.moisture}%;"></div>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    container.innerHTML = `
      <div class="view-enter flex flex-col w-full pb-4">
        <!-- Welcoming Header & Quick Actions -->
        <div class="flex flex-col gap-4 mb-6">
          <div class="flex items-center justify-between">
            <div>
              <h1 class="font-headline text-3xl font-bold text-on-surface">My Plants</h1>
              <p class="text-sm text-on-surface-variant font-body mt-1">Your personal jungle flourishes with love.</p>
            </div>
            <div class="w-12 h-12 rounded-full bg-primary-container/30 flex items-center justify-center text-primary flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22V8"></path>
                <path d="M12 8C12 4 8 3 5 4C4 7 6 11 12 11"></path>
                <path d="M12 8C12 4 16 3 19 4C20 7 18 11 12 11"></path>
              </svg>
            </div>
          </div>

          <div class="grid grid-cols-3 gap-3 mt-1">
            <button id="addPlantBtn" type="button" class="flex items-center justify-center gap-1.5 py-3 px-3 bg-primary text-on-primary rounded-xl font-body font-semibold text-sm shadow-sm hover:opacity-95 transition-all active:scale-95">
              <span class="material-symbols-outlined text-[18px]">add</span>
              <span>Add Plant</span>
            </button>
            <button id="editModeBtn" type="button" class="flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl font-body font-semibold text-sm shadow-sm transition-all active:scale-95 ${
              mode === 'edit' ? 'bg-on-surface text-surface' : 'bg-surface-container-high text-on-surface hover:bg-surface-container-highest'
            }">
              <span class="material-symbols-outlined text-[18px]">edit</span>
              <span>Edit</span>
            </button>
            <button id="removeModeBtn" type="button" class="flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl font-body font-semibold text-sm shadow-sm transition-all active:scale-95 ${
              mode === 'remove' ? 'bg-error text-on-error' : 'bg-error-container text-on-error-container hover:opacity-90'
            }">
              <span class="material-symbols-outlined text-[18px]">delete</span>
              <span>Remove</span>
            </button>
          </div>
        </div>

        ${modeBanner}

        <!-- Plant Collection Grid -->
        <div id="plantsGrid" class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${cardsHtml}
          <div id="addPlantCard" role="button" tabindex="0" class="bg-surface-container/60 hover:bg-surface-container rounded-2xl p-5 border-2 border-dashed border-outline-variant/50 hover:border-primary/60 transition-all flex flex-col justify-between items-center text-center cursor-pointer min-h-[220px] active:scale-95 group">
            <div class="flex flex-col items-center justify-center flex-grow py-4">
              <div class="w-16 h-16 rounded-full bg-primary-container/30 text-primary flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 22V8"></path>
                  <path d="M12 8C12 4 8 3 5 4C4 7 6 11 12 11"></path>
                  <path d="M12 8C12 4 16 3 19 4C20 7 18 11 12 11"></path>
                </svg>
              </div>
              <h3 class="font-headline font-bold text-lg text-on-surface">Add a new plant</h3>
              <p class="text-xs text-on-surface-variant font-body max-w-xs mt-1.5 leading-relaxed">Track watering, health diagnosis, and growth tips for your green companion.</p>
            </div>
            <div class="w-full pt-3 border-t border-outline-variant/15 flex items-center justify-center">
              <span class="text-xs font-semibold text-primary flex items-center gap-1">
                <span class="material-symbols-outlined text-[16px]">add_circle</span> Add Plant
              </span>
            </div>
          </div>
        </div>

        <!-- Tip of the Day Banner -->
        <div class="mt-6 bg-surface-container rounded-2xl p-5 flex items-center gap-4">
          <div class="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 22V8"></path>
              <path d="M12 8C12 4 8 3 5 4C4 7 6 11 12 11"></path>
              <path d="M12 8C12 4 16 3 19 4C20 7 18 11 12 11"></path>
            </svg>
          </div>
          <div class="flex-1 min-w-0">
            <h4 class="font-headline font-bold text-sm text-on-surface">Tip of the Day</h4>
            <p class="text-xs text-on-surface-variant mt-0.5">Ferns love morning misting to keep their fronds lush and vibrant green.</p>
          </div>
        </div>
      </div>
    `;

    document.getElementById('addPlantBtn').addEventListener('click', () => openPlantFormModal(null));
    document.getElementById('addPlantCard').addEventListener('click', () => openPlantFormModal(null));

    document.getElementById('editModeBtn').addEventListener('click', () => {
      state.plantMode = state.plantMode === 'edit' ? 'normal' : 'edit';
      if (state.plantMode === 'edit') Store.showToast('Edit mode active: tap a card', 'edit');
      render(container);
    });

    document.getElementById('removeModeBtn').addEventListener('click', () => {
      state.plantMode = state.plantMode === 'remove' ? 'normal' : 'remove';
      if (state.plantMode === 'remove') Store.showToast('Tap a plant to remove', 'delete', 'error');
      render(container);
    });

    const cancelBtn = document.getElementById('cancelModeBtn');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => {
        state.plantMode = 'normal';
        render(container);
      });
    }

    container.querySelectorAll('[data-fav-plant]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const plant = state.plants.find((p) => p.id === btn.dataset.favPlant);
        if (!plant) return;
        plant.favorite = !plant.favorite;
        Store.saveState();
        render(container);
      });
    });

    container.querySelectorAll('[data-plant-card]').forEach((card) => {
      card.addEventListener('click', () => {
        const plantId = card.dataset.plantCard;
        const plant = state.plants.find((p) => p.id === plantId);
        if (!plant) return;

        if (state.plantMode === 'edit') {
          openPlantFormModal(plant);
        } else if (state.plantMode === 'remove') {
          Store.openModal(
            'Remove Plant',
            `Remove ${plant.name}?`,
            `<p class="text-sm text-on-surface-variant leading-relaxed">This will remove <strong>${Store.escapeHtml(plant.name)}</strong> (${Store.escapeHtml(plant.room)}) from your My Plants collection.</p>
             <div class="flex gap-2 pt-2">
               <button type="button" id="cancelRemoveBtn" class="flex-1 py-2.5 px-4 rounded-xl bg-surface-container-high text-on-surface text-xs font-bold">Cancel</button>
               <button type="button" id="confirmRemoveBtn" class="flex-1 py-2.5 px-4 rounded-xl bg-error text-on-error text-xs font-bold">Remove Plant</button>
             </div>`
          );
          document.getElementById('cancelRemoveBtn').addEventListener('click', Store.closeModal);
          document.getElementById('confirmRemoveBtn').addEventListener('click', () => {
            state.plants = state.plants.filter((p) => p.id !== plantId);
            state.plantMode = 'normal';
            Store.saveState();
            Store.closeModal();
            Store.showToast(`${plant.name} removed`, 'delete', 'error');
            render(container);
          });
        }
      });
    });
  }

  window.PlantApp.Views.home = { render };
})();
