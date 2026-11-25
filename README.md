# 4·5급 Study Guide

Grammar explanations, vocabulary usage notes and example sentences for the Yonsei Korean textbooks (새 연세한국어 어휘와 문법):

- **4-1** and **4-2**: all 20 chapters of 4급 (4-1: chapters 1–10, 4-2: chapters 11–20)
- **5-1**: chapters 1–10 of 5급 (the first half of the term, up to the midterm)

The explanations are available in English, 日本語, 中文 (简体) and Türkçe.

## Files

- `index.html` – the page
- `app.js` – page logic (books, chapters, search, language switch, hide-translation quiz mode)
- `guide-en.js`, `guide-ja.js`, `guide-zh.js`, `guide-tr.js` – 4급 content, one file per language
- `guide5-en.js`, `guide5-ja.js`, `guide5-zh.js`, `guide5-tr.js` – 5급 content, one file per language

It's a plain static site with no build step. Opening `index.html` directly in a browser also works.

### Adding 5-2 later

Push chapters 11–20 into the `guide5-*.js` files, then add `{id:"5-2",lv:5,from:11,to:20}` to the `BOOKS` list at the top of `app.js`.

## Publishing on GitHub Pages

1. Go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, then select `main` and `/ (root)`, and save.
2. After a minute or two the site will be live at `https://<your-username>.github.io/yonsei-kli/`.

## Sharing links

- Open in a specific language: add `?lang=ja`, `?lang=zh`, `?lang=tr` or `?lang=en`
- Jump to a 5급 chapter: add `#5-ch3` (chapters 1–10)
- Jump to a 4급 chapter: add `#ch3` (chapters 1–20)
- Both: `index.html?lang=tr#5-ch7`

Without a chapter in the URL, the page opens the visitor's last chapter, otherwise 5-1 chapter 1. Without `?lang`, it uses the visitor's last choice, otherwise their browser language, otherwise English.
