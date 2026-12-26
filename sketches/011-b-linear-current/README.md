# 011-b-linear-current — Linear-минимализм на текущем дизайне

Симбиоз текущего кода настроек BlatTabs (`theme.css` + `view.html`) с прототипом
`010-b-minimal-linear`: сохранены палитра, каркас и классы текущего дизайна;
от Linear взят только визуальный язык — hairline-разделители, плотные строки
32px, моноширина для значений/kbd, плоские сегменты с подчёркиванием.

Стенд-алон: один `index.html`, весь CSS/JS inline, внешних ресурсов нет
(системные шрифты, `<link rel="icon" href="data:,">`). Работает из `file://` и по http.

## Карта симбиоза

| Элемент | Источник |
|---|---|
| Токены `:root` и `[data-theme="dark"]` (монохром + тёплый `--ghost-bg`/`--ghost-ring`) | Текущий `theme.css` — дословно, без новых базовых цветов |
| Шрифты `--font-ui` / `--font-mono` | Текущий `theme.css` |
| Модалка: `#settings-modal .modal`, max 980px, radius 8px, `h3` «Настройки» | Текущий `view.html` |
| `.settings-grid` (200px nav + `.settings-main` scroll), 5 `.settings-nav-item` в том же порядке/лейблах | Текущий `view.html` |
| 13 `.settings-section-title` в том же порядке: Пресеты, Тема, Цвета, Размер и форма, Шрифт, Фон, Фон левой рейки, Фон правой рейки, Язык, Поиск, Горячие клавиши, Частые вопросы, О программе | Текущий `view.html` |
| Классы DOM: `settings-modal`, `settings-nav-item`, `settings-pane`, `settings-section`, `preset-save-row`, `#preset-name-input`, `preset-list`, `preset-row`, `preset-file-row`, `lang-row`, `cust-row`, `cust-lbl`, `cust-val`, `cust-reset`, `bg-row`, `qs-row`, `hk-row`, `hk-box`, `hk-val`, `faq-item`, `about-row` | Текущий `view.html` |
| ID контролов: `#theme-btn-light/dark`, `#tab-color-input`, `#cust-color-*`, `#cust-geo-radius/gap/cardheight`, `#cust-card-opacity`, `#cust-font`, `#cust-font-mono`, `#preset-export-btn`, `#preset-import-btn`, `#preset-file-input`, `#preset-status`, `#bg-*-btn/preview`, `#lang-btn-ru/en`, `#qs-toggle`, `#sf-toggle`, `#hk-reset-all`, `#about-version` | Текущий `view.html` |
| Тексты FAQ и «О программе», версия 2.7.1 | Текущий `view.html` |
| Hairline-разделители 1px только (`--line`/`--line2`), без теней и фоновых карточек | 010-b |
| Плотные строки 32px для `cust-row`/`hk-row`/`qs-row`/`preset-row`, тонкий трек слайдера 2px + thumb 12px в цвет `--ink` | 010-b |
| Моноширинные `settings-section-title` (uppercase, 10px, `--text-faint`), значения, hex, `hk-val`, бейджи пресетов | 010-b |
| Сегменты (тема, язык) — плоские табы с подчёркиванием 2px `--ink`, без пилюли/фона | 010-b |
| Активный пункт навигации: `--card-bg` + левая чернильная черта 2px, без кольца; иконки ◐ ○ ⌨ ? i | 010-b (иконки), 010-b (актив) |
| Кнопки: плоские, 1px `--line2`, radius 4px, 28px; цветовые пикера 24×24 | 010-b |
| `faq-item` без фона — только hairline снизу | 010-b |
| Hex-подпись у каждого цветового пикера (mono) | 010-b (адаптировано под `.cust-val`) |
| Отброшено из 010-b: собственные токены (`#111`/`#0e0e0e`, `--ink-2/3`, `--accent`), ширина 920×620, отдельная шапка с crumb, сетка `.nav`/`.content`, превью-полоска фона, свотч-точки, переключатели-`switch` | — |
| Отброшено из текущего: фон/кольцо у активной навигации, пилюльные сегменты, карточки `preset-row`/`faq-item`, тени, 17 цветов / 12+ слайдеров / 11 хоткеев / 16 FAQ | — (объём приведён к брифу 010: 5 цветов, 4 слайдера, 2 font-select, 5 хоткеев, 2 FAQ) |
| Тёплый акцент | Только как значение «Акцент» (`--ink` по умолчанию); в хром UI — только чернильный |

## Дизайн-токены

Все значения — из `theme.css` (выписка ключевых):

| Токен | Светлая (`:root`) | Тёмная (`[data-theme="dark"]`) |
|---|---|---|
| `--bg` | `#ffffff` | `#1f1c1b` |
| `--surface` / `--card-bg` | `#ffffff` / `#f5f5f5` | `#2a2624` / `#36312d` |
| `--hover` | `#fafafa` | `#38322f` |
| `--text` / `--text-soft` / `--text-muted` / `--text-faint` | `#171717` / `#4d4d4d` / `#666666` / `#808080` | `#f5f2ee` / `#d7d1cb` / `#a8a09a` / `#827c76` |
| `--line` / `--line2` | `rgba(0,0,0,0.08)` / `#ebebeb` | `rgba(255,255,255,0.10)` / `rgba(255,255,255,0.16)` |
| `--ink` / `--on-ink` | `#171717` / `#ffffff` | `#f5f2ee` / `#1f1c1b` |
| `--ghost-bg` / `--ghost-ring` | `#fbe3b6` / `#d99a4e` | `#4c3c22` / `#d7a24d` |
| `--font-ui` / `--font-mono` | system-ui… / ui-monospace… | то же |

## Интерактив (проверено)

- Переключение 5 панелей — видна ровно одна.
- Тема: `data-theme` на `<html>` через сегмент; язык — плоский сегмент.
- Слайдеры (4) обновляют mono-подписи; цветовые пикера (5) обновляют hex.
- Пресеты: один активный; хоткеи (5): клик по `hk-box` → «Нажмите клавишу…»,
  первое нажатие записывается, Esc — «не задано».

## Скриншоты (`screenshots/`, 1280×860)

- `light-appearance.png` — светлая тема, Внешний вид.
- `dark-appearance.png` — тёмная тема, Внешний вид.
- `light-general.png` — светлая тема, Общие.
- `dark-hotkeys.png` — тёмная тема, Горячие клавиши.

## Проверка

Сервер: `python -m http.server 18722 --bind 127.0.0.1` (папка `sketches/011-b-linear-current`),
сервер остановлен после снятия. Playwright, свежий контекст на каждый кадр,
`env -u PLAYWRIGHT_BROWSERS_PATH`: перед каждым захватом проверялись URL,
`data-theme`, активная панель, количество пунктов навигации (5), заголовок
«Настройки» и вхождение модалки (980×720) в вьюпорт. Консольных ошибок — 0 в обеих темах.
