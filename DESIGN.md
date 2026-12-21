# Design notes

How the site looks, and the rules to keep when changing it. All colors live as CSS variables at the top of `index.html`; components use the variables, not hex values.

## Brand colors

From the color section of Yonsei's symbol page (yonsei.ac.kr, 엠블렘). The site lists PANTONE and CMYK only; the screen values below are each PANTONE color's standard sRGB equivalent.

| Role | PANTONE | Screen |
|---|---|---|
| Yonsei Blue | 281C | `#00205B` |
| Light blue | 660C | `#407EC9` |
| Gold | 123C | `#FFC72C` |
| Silver | 7543C | `#98A4AE` |
| Slate | 432C | `#333F48` |

The university emblem itself is a registered trademark, so the site doesn't use it. The square "연" mark in the top bar is plain text.

## One job per color

- **Blue** is structure and action: the top bar, links, the grammar pattern, selected answers, primary buttons, the active tab.
- **Gold** means "you are here" or "look at this": the current chapter chip, the unit number, highlighted words in examples, the line beside vocab examples, and the focus ring in dark mode and on the top bar.
- **Green / red** only ever mean right / wrong, and always come with ✓ / ✕ so color isn't the only signal.
- **Amber** is for warnings (old saved sets, storage full).

## Layout

- Top bar (sticky): name, language, search, book switch and chapter chips. The current chapter chip is gold on Yonsei Blue. From 840px wide, name, search and language share one row, so the bar is two rows.
- The hide button at the end of the top bar's first row hides the whole bar; a floating **Show top bar** pill (gold outline) brings it back. The choice is saved in localStorage as `bars`.
- Mode tabs (study guide, vocab test, reading, listening, writing): a bottom bar on phones and a side rail from 840px wide, following Android's guidance that a navigation bar holds 3–5 destinations and turns into a rail on large screens.
- Section headings are big and bold, with a short blue bar before each list label.
- Vocab on phones is one grouped list with dividers; on wide screens it's cards in a grid.
- One primary button per panel; on phones it fills the row.

## Accessibility targets

- Text contrast at least 4.5:1, large text and UI parts (input borders, focus rings, selected borders) at least 3:1 (WCAG 2.2 AA, 1.4.3 and 1.4.11). Every pair is listed below.
- Tap targets at least 44px high for buttons, inputs and chips (Android recommends 48dp; WCAG 2.2's minimum is 24px). The bottom bar's items are 56px tall.
- Visible focus ring on everything (`:focus-visible`, 2px).
- Korean text uses `word-break: keep-all` so lines break between words.
- `prefers-reduced-motion` turns off transitions.

## Type

Pretendard (SIL Open Font License) for everything, loaded from jsDelivr as the dynamic-subset variable font; Noto Sans JP / SC for Japanese and Chinese explanations.

## Contrast table

| Theme | Pair | Ratio | Needs |
|---|---|---|---|
| light | ink `#0B1730` on surface `#FFFFFF` | 17.80 | 4.5 |
| light | muted `#4A5873` on bg `#F2F5FA` | 6.55 | 4.5 |
| light | muted on surface-2 `#E9EEF6` (tags) | 6.14 | 4.5 |
| light | accent `#1550A8` on surface | 7.65 | 4.5 |
| light | accent on accent-soft `#E5EDF9` | 6.49 | 4.5 |
| light | muted on accent-soft (example translations) | 6.07 | 4.5 |
| light | white on Yonsei Blue (primary button, top bar) | 15.47 | 4.5 |
| light | bar-muted `#C3CEE6` on Yonsei Blue | 9.79 | 4.5 |
| light | bar-muted on search field `#1F3B6F` | 6.95 | 4.5 |
| light | Yonsei Blue on gold (chapter chip, unit badge) | 9.91 | 4.5 |
| light | mark-ink on mark `#FFE7A0` | 14.57 | 4.5 |
| light | ok `#17773A` on ok-soft `#E3F3E8` | 4.89 | 4.5 |
| light | bad `#B42318` on bad-soft `#FCE8E6` | 5.58 | 4.5 |
| light | warn `#8A5300` on warn-soft `#FFF3DA` | 5.75 | 4.5 |
| light | input border `#7E8CA3` on bg | 3.12 | 3 |
| light | focus `#407EC9` on bg | 3.81 | 3 |
| dark | ink `#EDF2FB` on surface `#101828` | 15.80 | 4.5 |
| dark | muted `#A9B6CC` on surface-2 `#18233A` | 7.65 | 4.5 |
| dark | accent `#8DB8FF` on surface | 8.82 | 4.5 |
| dark | muted on accent-soft `#132546` | 7.42 | 4.5 |
| dark | Yonsei Blue on accent (primary button) | 7.68 | 4.5 |
| dark | bar-muted `#AEBBD6` on bar `#0C1630` | 9.27 | 4.5 |
| dark | bar-muted on search field `#1F2941` | 7.49 | 4.5 |
| dark | mark-ink `#FFE7A0` on mark `#4D3C08` | 8.75 | 4.5 |
| dark | ok `#6BD394` on ok-soft `#0F2A1C` | 8.31 | 4.5 |
| dark | bad `#FF8B80` on bad-soft `#341414` | 7.37 | 4.5 |
| dark | warn `#F7BE55` on warn-soft `#2E2309` | 9.15 | 4.5 |
| dark | input border `#62728F` on surface | 3.65 | 3 |
| dark | focus (gold) on surface | 11.37 | 3 |

Ratios use the WCAG 2.x relative luminance formula. When you add a color, add its pair here.
