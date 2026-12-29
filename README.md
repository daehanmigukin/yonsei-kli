# 4·5급 Study Guide

Grammar explanations, vocabulary usage notes and example sentences for the Yonsei Korean textbooks (새 연세한국어 어휘와 문법), plus practice tabs to test yourself on each chapter:

- **4-1** and **4-2**: all 20 chapters of 4급 (4-1: chapters 1–10, 4-2: chapters 11–20)
- **5-1**: chapters 1–10 of 5급 (the first half of the term, up to the midterm)

The explanations are available in English, 日本語, 中文 (简体), 繁體中文 (台灣) and Türkçe. 繁體中文 covers 5급 so far; anything not translated yet shows the 简体 version.

## Practice tabs

The bar at the bottom of the screen (a rail on the left on a wide screen) switches between the study guide and four practice modes. The button at the top right (an arrow pointing up) hides the top bar for more reading room; **Show top bar** brings it back, and the browser remembers the choice. Each one works on the chapter selected in the chapter bar.

- **Vocab test** works with no setup. Pick the words (this chapter, the book up to this chapter, the whole level, or the words you keep missing), the lists (dialogue / extended vocab) and the question type: meaning → word, word → meaning, fill the blank in the textbook sentence, type the word, or mixed. Each answer shows the word's usage note with its collocations and example. Results are saved in the browser, so missed words come up more often and "Words I keep missing" quizzes only those. Keys 1–4 pick an answer and Enter goes on.
- **Reading** makes a new passage on the chapter's theme (explanatory text, news article, column, essay or interview) that uses the chapter's words and grammar, with 5 TOPIK II-style questions, explanations, a glossary and a translation.
- **Listening** makes a new conversation, news report, lecture or interview script with 5 TOPIK II-style questions. Play it, then check your answers; the script and translation open after checking.
- **Writing** makes a TOPIK-style task on the chapter's theme: Q54 essay, Q53 data description (with a chart) or Q51–52 fill-in. Write your answer with a live character count and an optional timer, then get an estimated score, every correction (particles, word choice, collocations, written style), the chapter words and grammar you used, your text corrected and a model answer.
- Reading and listening ask for the level's real difficulty, not just its words: every chapter grammar point plus other advanced forms (including grammar from the level's earlier chapters), longer sentences with embedded clauses, abstract written vocabulary used naturally, no numbered 첫째/둘째 points, and something left to infer. After checking answers, **Grammar in this text** lists the grammar the passage used, with the words where it appears.
- The vocab test can also use **new sentences by the AI** (Claude or Gemini) each time instead of the textbook ones.

To keep sets from feeling the same, each new reading or listening set gets random picks the page makes, favouring ones it hasn't used lately for that chapter: which unit to focus on, an angle (18, such as a personal story, survey results, a debate, a comparison with other countries, an unexpected side effect), a tone (16, such as reflective, funny, surprising, sad, satirical) and the people in it (20 backgrounds, each with two of 24 personality traits that shape their opinion and experience). Each set also saves a one-line summary, and the last 10 summaries for that chapter are sent as things not to repeat. The picks show as tags once you check your answers. History is kept per browser, so a phone and a laptop don't know about each other's sets.

Every generated set is saved in the browser (localStorage), up to 30 per chapter and tab, with your answers, writing draft and feedback. **Saved sets** lists them with the date, title and your score; picking one opens it without a new API call, **Try this set again** clears your answers (and shuffles the choices again) for another attempt, and **Delete set** removes it. Browsers usually allow about 5 MB per site; if storage fills up, the oldest saved sets anywhere on the site are removed first and the page says how many. A listening set reopened later plays through Google again if a Google key is set (the audio itself isn't stored); the browser voice costs nothing.

### Keys

Reading, listening, writing and the new-sentence vocab test call an AI directly from your browser with your own API key. Open **AI settings** on any of those tabs and pick the **AI provider**: Claude (Anthropic) or Gemini (Google). Everything works the same with either one: the answer checks, the fix-only-the-broken-questions retry, prompts in your language, the random angle/tone/characters and saved sets.

- **Anthropic API key** (for Claude). Get one from the Claude Console at https://platform.claude.com. Usage is billed to that account per request; a claude.ai subscription doesn't cover it.
- **Model**: Claude Opus 5.5 (default, best Korean), Claude Sonnet 5.5 or Claude Haiku 5.5 (cheaper and faster).
- **Gemini API key** (for Gemini). Make one in Google AI Studio on its API Keys page (https://aistudio.google.com/apikey) with **Create API key**. Usage limits and billing are set by Google for that key.
- **Gemini model**: Gemini 3.8 Flash (default), Gemini 4 Argon (Google's top model, slower and pricier) or Gemini 3.5 Flash-Lite (cheapest). Both keys can be saved; switching the provider doesn't delete the other key.
- **Google Cloud Text-to-Speech API key** (optional). With it, listening scripts are read by Google's Korean voices: Chirp 3 HD where your key has them, otherwise Neural2, WaveNet or Standard, with a female and a male voice for two speakers. To make one, create a Google Cloud project, enable the Cloud Text-to-Speech API, and create an API key under Credentials. Google asks for a billing account, and bills past its monthly free amount. It's a good idea to restrict the key to the Text-to-Speech API and to this site's address.
- Without a Google key, listening uses the browser's own Korean text-to-speech voice, if the device has one.

Keys are saved only in that browser (localStorage) and sent only to `api.anthropic.com`, `generativelanguage.googleapis.com` (Gemini) and `texttospeech.googleapis.com`. Each person who uses the site enters their own keys. **Remove keys** deletes them.

Without a key for the chosen provider, **Copy prompt for an AI chat** copies a ready prompt with the chapter's theme, words and grammar to paste into a Claude or Gemini chat, which then quizzes you there.

### Shared library

Classmates can also share the sets they generate with each other, behind one class password, so a set someone already paid for can be opened by everyone. It runs on a small Cloudflare Worker with a D1 database in `worker/`, which the site owner sets up once (see `worker/README.md`); until `SHARE_API` at the top of `practice.js` is set, the feature stays hidden.

- Under **Shared library**, enter the class password and your name. The password is checked by the Worker, not by the page.
- **Share with class** on a saved set uploads it with your name. Only the generated content goes up, not your answers, draft or feedback.
- **Shared by classmates** lists the sets shared for that chapter and tab. **Open** copies one into your own saved sets, ready to answer.
- A listening set shared by someone with a Google Text-to-Speech key carries its audio (🔊 in the list), stored in Cloudflare R2. Anyone with the class password can then play it with no key at all, and it starts as soon as the first line arrives.
- Whoever shared a set can delete it from the browser they shared it from, and the site owner can delete any set with the admin password.
- **Fill the shared library** (site owner only, shown once the admin password is entered) makes one reading and one listening set for every chapter of the book with the owner's own AI key, records the listening audio with their Google key, and shares them. A chapter and tab that already has a shared set is skipped, so it can be stopped and run again.

## Files

- `index.html` – the page and its styles
- `DESIGN.md` – colors, layout rules and the contrast table
- `app.js` – page logic (books, chapters, search, language switch, hide-translation quiz mode, practice tabs)
- `practice.js` – the practice tabs: vocab test, and reading / listening / writing sets generated by Claude or Gemini
- `worker/` – the optional shared-library server (Cloudflare Worker + D1) and how to deploy it
- `vendor/anthropic-sdk.js`, `vendor/gemini-sdk.js` – the Anthropic and Google Gen AI SDKs bundled for the browser (see `vendor/README.md`)
- `guide-en.js`, `guide-ja.js`, `guide-zh.js`, `guide-tr.js` – 4급 content, one file per language
- `guide5-en.js`, `guide5-ja.js`, `guide5-zh.js`, `guide5-tr.js`, `guide5-tw.js` – 5급 content, one file per language (`tw` is Traditional Chinese with Taiwan usage)

It's a plain static site with no build step. When you change any `.js` file, bump `window.V` in `index.html` (it's added to every script address as `?v=`), so visitors' browsers fetch the new copy instead of a cached one. Opening `index.html` directly in a browser also works for the guide and the vocab test. Generating sets needs the page to be served over http(s), such as on GitHub Pages or with `python3 -m http.server`, because the SDK loads as a module.

### Adding 5-2 later

Push chapters 11–20 into the `guide5-*.js` files, then add `{id:"5-2",lv:5,from:11,to:20}` to the `BOOKS` list at the top of `app.js`.

## Publishing on GitHub Pages

1. Go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, then select `main` and `/ (root)`, and save.
2. After a minute or two the site will be live at `https://<your-username>.github.io/yonsei-kli/`.

## Sharing links

- Open in a specific language: add `?lang=ja`, `?lang=zh`, `?lang=tw` (繁體中文), `?lang=tr` or `?lang=en`
- Jump to a 5급 chapter: add `#5-ch3` (chapters 1–10)
- Jump to a 4급 chapter: add `#ch3` (chapters 1–20)
- Both: `index.html?lang=tr#5-ch7`
- Open a practice tab: add `/test`, `/read`, `/listen` or `/write` after the chapter, like `#5-ch3/test`

Without a chapter in the URL, the page opens the visitor's last chapter, otherwise 5-1 chapter 1. Without `?lang`, it uses the visitor's last choice, otherwise their browser language, otherwise English.
