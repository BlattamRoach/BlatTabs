# BlatTabs — описание для магазина

## Короткое описание (<= 132 символов)

Менеджер сохранённых вкладок: новая вкладка (Ctrl+T) — карточки, пространства, группы, поиск, клавиатура, тёмная тема.

## Полное описание (RU)

**BlatTabs** — менеджер сохранённых вкладок для Chrome. Расширение заменяет пустую страницу новой вкладки: **Ctrl+T** (или кнопка «+») открывает вашу собственную стартовую страницу — сетку карточек со всеми сохранёнными ссылками.

Сохраняйте вкладки одним кликом из popup или горячей клавишей **Ctrl+Shift+S** — и мгновенно возвращайтесь к ним на новой вкладке (Ctrl+T). Пространства и группы синхронизируются между устройствами через `chrome.storage.sync`.

Дизайн — минималистичный монохром в духе Vercel: чёрный/белый/серый, системный шрифт, тонкие 1px-границы; тёмная тема одним кликом.

### Возможности

- **Сохранение вкладок** — popup «Сохранить вкладку» или Ctrl+Shift+S; дедупликация по URL.
- **Newtab-override** — страница новой вкладки становится вашим менеджером вкладок (Ctrl+T).
- **Пространства и группы** — плоские категории: пространства без вложенности, группы живут внутри одного пространства; перенос карточки перетаскиванием на чип пространства или на шапку/слот группы.
- **Поиск** — мгновенная фильтрация по имени, заголовку и URL.
- **Быстрый поиск** — тумблер в настройках («Общие» → «Поиск»): печатайте буквы, и поиск начнётся сразу, без клика по строке (с вспышкой буквы в центре).
- **Автофокус в поиск** — тумблер в настройках («Общие» → «Поиск»): после кнопки «+» или Ctrl+T курсор сразу встаёт в строку поиска — можно печатать сразу, без клика по строке.
- **Drag & drop** — перетаскивание карточек на чипы пространств (нативный HTML5 DnD, без библиотек).
- **Скрываемые рейки** — левую и правую рейки можно скрыть тумблерами в настройках («Внешний вид»): колонка схлопывается, а рейка появляется оверлеем при наведении на край — поиск, настройки и открытые вкладки остаются доступны.
- **Зеркало вкладок браузера** — правая рейка выводит открытые вкладки браузера в том же порядке, что и верхняя полоса (перетаскивание в рейке переставляет реальные вкладки; открытие и закрытие вкладок обновляет рейку сразу). Перетащите вкладку из рейки в сетку карточек — она сохранится карточкой, браузерная вкладка останется открытой.
- **Перестановка пространств** — перетащите чип пространства на другой чип: по ряду за курсором идёт тёплая слот-заглушка (единственный индикатор вставки, как при перетаскивании карточек); левая половина цели — вставить перед, правая — после; порядок чипов меняется, вкладки и активное пространство остаются на своих местах; дроп в любом месте ряда (зазор между чипами, отступы, кнопка «+ Пространство») — в позицию заглушки (как при перетаскивании карточек). Дроп карточки на чип пространства (перенос вкладки в пространство) — как раньше.
- **Открытие всех вкладок группы** — ⧉ на шапке группы (появляется при наведении): открывает все вкладки группы в новых вкладках браузера; работает и у свёрнутой группы.
- **Открытие всех вкладок пространства** — ⧉ в мета-строке пространства (ряд чипов): открывает все вкладки активного пространства новыми вкладками в ТЕКУЩЕМ окне (фоновые).
- **Открытие в фоне** — средний клик (колесо мыши) по карточке открывает сайт новой фоновой вкладкой, вы остаётесь на странице BlatTabs.
- **Reorder карточек** — перетаскивание карточки на другую карточку меняет порядок (верхняя/нижняя половина — перед/после).
- **Массовое открытие и удаление** — чекбоксы на карточках + панель «N выбрано / Открыть / Сбросить / Удалить»; «✕ Удалить» — выбранные вкладки уходят в корзину без подтверждения (подтверждение — только при удалении пространства/группы и окончательном удалении из корзины).
- **Клавиатурная навигация** — стрелки по карточкам (с зацикливанием), Enter — открыть, Delete — удалить, Esc — сброс.
- **Тёмная тема** — кнопки «Светлая»/«Тёмная» в настройках («Внешний вид» → «Тема»), выбор сохраняется.
- **Фон** — своя картинка-фон страницы: выбирается в настройках, видна в обеих темах, хранится на устройстве (до ~4 МБ).
- **Цвет вкладок** — свой цвет карточек сохранённых вкладок: пикер в настройках, работает в обеих темах, хранится на устройстве.
- **Пресеты внешнего вида** — сохранённые виды (профили): любой вид можно сохранить, переименовать, экспортировать в JSON-файл и импортировать на другом устройстве (или передать другу). Кнопка «Скриншот» рядом с выбором темы сохраняет кадр страницы без названий вкладок и групп — для демонстрации вида.
- **Гибкая кастомизация** — «Внешний вид» в настройках: 16 цветовых пикеров (фоны, рейки, панели, текст, акценты, призрак перетаскивания, скроллбар, выбранные карточки), слайдеры геометрии (скругление, зазор, ширина и высота карточек, размер текста, отступы центральной колонки, ширины реек, слайдеры прозрачности карточек и прозрачности фона реек), выбор шрифтов интерфейса и моноширинного; всё применяется на лету и хранится на устройстве.
- **Горячая клавиша** — Ctrl+Shift+S сохраняет текущую вкладку.
- **Хранилище** — список вкладок — в `chrome.storage.local` (per-device, до ~10 МБ — влезает большая коллекция); пространства и группы — в `chrome.storage.sync` (синхронизация между устройствами).
- **Экспорт / импорт JSON** — один файл бэкапа: вкладки с пространствами и группами, корзина и пресеты внешнего вида (импорт — слиянием или с полной заменой).

### Превью

- Превью 1 — главная страница в светлой теме: пространства и группы, карточки вкладок.
- Превью 2 — та же страница в тёмной теме.
- Превью 3 — поиск активен: сетка отфильтрована по запросу.

## Full description (EN)

**BlatTabs** is a saved-tabs manager for Chrome. It replaces the empty new-tab page: **Ctrl+T** (or the «+» button) opens your own start page — a grid of cards with all your saved links.

Save tabs with one click from the popup or the **Ctrl+Shift+S** hotkey — and jump back to them instantly on the new-tab page (Ctrl+T). Spaces and groups are synchronized across devices via `chrome.storage.sync`.

The design is minimal monochrome, Vercel-style: black/white/grey, system font, crisp 1px borders; dark theme in one click.

### Features

- **Save tabs** — popup «Save tab» or Ctrl+Shift+S; deduplication by URL.
- **New-tab override** — the new-tab page becomes your tab manager (Ctrl+T).
- **Spaces & groups** — flat categories: spaces with no nesting, groups live inside a single space; move a card by dragging it onto a space chip or a group header/slot.
- **Search** — instant filter by name, title and URL.
- **Quick search** — a toggle in the settings ("General" → "Search"): type letters and search starts immediately, no click on the field needed (with a letter flash in the center).
- **Autofocus search** — a toggle in the settings ("General" → "Search"): after the «+» button or Ctrl+T the cursor lands right in the search box — start typing immediately, no click needed.
- **Drag & drop** — drag cards onto space chips (native HTML5 DnD, no libraries).
- **Hideable rails** — hide the left or right rail with toggles in the settings ("Appearance"): the column collapses and the rail appears as an overlay on hovering the edge — search, settings and open tabs stay available.
- **Browser tabs mirror** — the right rail lists your open browser tabs in the same order as the top strip (dragging them in the rail reorders the real tabs; new tabs and closes update the rail live). Drag a tab from the rail into the card grid to save it as a card — the browser tab stays open.
- **Open all tabs of a group** — the ⧉ button on a group's header (revealed on hover) opens every tab of that group in new browser tabs; works for collapsed groups too.
- **Open all tabs of a space** — the ⧉ button in the space meta-row (chips row) opens every tab of the active space as new background tabs in the CURRENT window.
- **Bulk open & delete** — checkboxes on cards + «N selected / Open / Clear / Delete» panel; «✕ Delete» sends the selection to the trash (without confirmation; confirmation is only for deleting a space/group and for permanent trash removal).
- **Keyboard navigation** — arrow keys across cards (wrapping), Enter to open, Delete to remove, Esc to reset.
- **Dark theme** — "Light"/"Dark" buttons in the settings ("Appearance" → "Theme"), choice is persisted.
- **Background image** — pick a custom background image in the settings; it works in both themes and is stored on the device (up to ~4 MB).
- **Tab color** — pick a custom color for saved-tab cards in the settings; it works in both themes and is stored on the device.
- **Flexible customization** — Appearance settings: 16 color pickers (backgrounds, rails, panels, text, accents, drag ghost, scrollbar, selected cards), geometry sliders (corner radius, gap, card width and height, text size, center column padding, rail widths, saved-card opacity, saved-card text opacity and rail background opacity sliders), interface and monospace font pickers; everything applies live and is stored on the device.
- **Hotkey** — Ctrl+Shift+S saves the current tab.
- **Storage** — the tab list lives in `chrome.storage.local` (per device, up to ~10 MB — large collections fit); spaces and groups live in `chrome.storage.sync` (across devices).
- **JSON export / import** — migrate your collection with spaces and groups.

Язык интерфейса: русский (по умолчанию) и английский — переключатель в «Настройках → Общие → Язык».
