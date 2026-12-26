const saveBtn = document.getElementById('save-current-tab');
const spaceSelect = document.getElementById('space-select');
const savedMsg = document.getElementById('saved-msg');
const addSpaceBtn = document.getElementById('popup-add-space');

// Модалка
const spaceModal = document.getElementById('space-modal');
const spaceNameInput = document.getElementById('space-name-input');
const modalCancel = document.getElementById('modal-cancel');
const modalConfirm = document.getElementById('modal-confirm');

let spaces = [];
let lastSpaceId = ''; // Помним последнее выбранное пространство
let savedMsgTimer = null;
let savingSpace = false;

// Загрузка списка пространств + запомненное blattam-last-space
function loadSpaces() {
  chrome.storage.sync.get(['blattam-spaces', 'blattam-last-space'], (result) => {
    spaces = Array.isArray(result['blattam-spaces']) ? result['blattam-spaces'] : [];
    lastSpaceId = result['blattam-last-space'] || '';
    renderSpaces();
  });
}

function renderSpaces() {
  // Сохраняем текущий выбор
  const currentVal = spaceSelect.value;

  spaceSelect.innerHTML = '';
  spaces.forEach(sp => {
    if (!sp || !sp.id) return;
    const opt = document.createElement('option');
    opt.value = sp.id;
    opt.textContent = sp.name;
    spaceSelect.appendChild(opt);
  });

  // Восстанавливаем выбор: текущий → blattam-last-space → первое пространство
  if (spaces.some(sp => sp && sp.id === currentVal)) {
    spaceSelect.value = currentVal;
  } else if (spaces.some(sp => sp && sp.id === lastSpaceId)) {
    spaceSelect.value = lastSpaceId;
  } else {
    const first = spaces.find(sp => sp && sp.id);
    if (first) spaceSelect.value = first.id;
  }
}

// Сохранение вкладки
saveBtn.onclick = () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const tab = tabs[0];
    if (!tab) return;
    try {
      const url = new URL(tab.url || '');
      const isBlatDoro = url.protocol === 'chrome-extension:' &&
        url.host === 'gpmoclkbpbambeddnlfbbllmdfejajdc' && url.pathname === '/app.html';
      if (url.protocol !== 'http:' && url.protocol !== 'https:' && !isBlatDoro) return;
    } catch {
      return;
    }

    const spaceId = spaceSelect.value || null;
    lastSpaceId = spaceId || '';
    // Popup обновляет blattam-last-space при сохранении
    if (spaceId) chrome.storage.sync.set({ 'blattam-last-space': spaceId });

    chrome.runtime.sendMessage({
      action: 'save-current',
      name: tab.title || '',
      spaceId
    }, (res) => {
      if (chrome.runtime.lastError) return;
      if (res && res.ok) {
        savedMsg.classList.add('show');
        clearTimeout(savedMsgTimer);
        savedMsgTimer = setTimeout(() => savedMsg.classList.remove('show'), 2000);
      }
    });
  });
};

// Новое пространство из popup
addSpaceBtn.addEventListener('click', () => {
  spaceNameInput.value = '';
  spaceModal.classList.add('open');
  setTimeout(() => spaceNameInput.focus(), 50);
});

modalCancel.addEventListener('click', closeModal);
spaceModal.addEventListener('click', (e) => {
  if (e.target === spaceModal) closeModal();
});

function closeModal() {
  spaceModal.classList.remove('open');
}

modalConfirm.addEventListener('click', () => {
  if (savingSpace) return;
  const name = spaceNameInput.value.trim();
  if (!name) return;
  savingSpace = true;

  chrome.runtime.sendMessage({ action: 'create-space', name }, (result) => {
    savingSpace = false;
    if (chrome.runtime.lastError) return;
    // Сначала перечитываем актуальный список из storage,
    // а не полагаемся на локальный кэш / ответ background.
    chrome.storage.sync.get('blattam-spaces', (stored) => {
      if (chrome.runtime.lastError) return;
      spaces = Array.isArray(stored['blattam-spaces']) ? stored['blattam-spaces'] : [];
      if (result && result.id) {
        lastSpaceId = result.id;
      }
      renderSpaces();
      // renderSpaces() восстанавливает прежний выбор — переопределяем его
      // только если новое пространство реально в списке
      if (result && result.id && spaces.some(sp => sp && sp.id === result.id)) {
        spaceSelect.value = result.id;
      }
    });
  });

  closeModal();
});

spaceNameInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') modalConfirm.click();
  if (e.key === 'Escape') modalCancel.click();
});

// Автообновление списков при изменении из view
chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName !== 'sync') return;
  const spacesChanged = !!changes['blattam-spaces'];
  const lastSpaceChanged = !!(changes['blattam-last-space'] && changes['blattam-last-space'].newValue);
  if (spacesChanged) {
    spaces = changes['blattam-spaces'].newValue || [];
  }
  if (lastSpaceChanged) {
    lastSpaceId = changes['blattam-last-space'].newValue;
  }
  if (spacesChanged || lastSpaceChanged) {
    renderSpaces();
    // Внешняя смена blattam-last-space (из view) — следим за ней,
    // даже если в popup уже был выбор
    if (lastSpaceChanged && spaces.some(sp => sp && sp.id === lastSpaceId)) {
      spaceSelect.value = lastSpaceId;
    }
  }
});


// Старт
loadLang().then(function () { loadSpaces(); });
