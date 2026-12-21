# Shared library Worker

This folder is the small server behind the **Shared library**: a Cloudflare Worker with a D1 database for the sets and an R2 bucket for listening audio. Classmates who know the class password can share the sets they generated and open sets others shared, so nobody pays twice for the same kind of set. On Cloudflare's free plan this costs nothing at class size.

- The class password is a Worker secret (`SHARE_PASSWORD`). The Worker checks it on every request. It is never in the site's JavaScript, which anyone can read.
- A second secret, `ADMIN_PASSWORD`, lets the site owner delete any shared set. Whoever shared a set can also delete it from the browser they shared it from.
- Listening sets can carry their audio: when the sharer has a Google Text-to-Speech key, **Share with class** also records each line at normal speed and uploads it (MP3 only, up to 1 MB a line). Classmates then hear that recording without any key of their own, and the speed setting changes it in the player.
- Only the generated content is shared: the passage or script, questions and translation, or the writing task. Answers, writing drafts and feedback stay in each person's browser.
- The name on a shared set is whatever the sharer typed in **Your name**. It isn't checked against anything.
- Sets from the shared library are shown as plain text in the page, so a set can't run code in someone else's browser.

## Setting it up

You need Node.js and a free Cloudflare account. Run these in a terminal, inside this `worker` folder.

1. Sign Wrangler (Cloudflare's command-line tool) in to your account. It opens the browser to log in.
   ```sh
   npx wrangler login
   ```
2. Create the database.
   ```sh
   npx wrangler d1 create yonsei-kli-shared
   ```
   It prints a `database_id`. If Wrangler asks whether to add the binding for you, answer no, because `wrangler.jsonc` already has it: paste the `database_id` into `wrangler.jsonc` in place of `PASTE-THE-database_id-FROM-wrangler-d1-create-HERE`.
3. Turn on R2 for your account. In the Cloudflare dashboard, go to **Storage & databases** → **R2** → **Overview** and complete the checkout to add an R2 subscription. R2 has a free monthly amount (10 GB stored); Cloudflare's docs don't say whether the checkout asks for a card. Then create the bucket. `wrangler.jsonc` already binds it as `AUDIO`.
   ```sh
   npx wrangler r2 bucket create yonsei-kli-audio
   ```
4. Create the table.
   ```sh
   npx wrangler d1 execute yonsei-kli-shared --remote --file=./schema.sql
   ```
5. Check `ALLOWED_ORIGINS` in `wrangler.jsonc`. It is the site's address without the path (`https://daehanmigukin.github.io`). Browsers on any other site can't use the Worker. To try the site on your own computer too, add that address after a comma, for example `https://daehanmigukin.github.io,http://localhost:8000`.
6. Deploy.
   ```sh
   npx wrangler deploy
   ```
   The output shows the Worker's address, ending in `workers.dev`.
7. Set the two passwords. Each command asks you to type the value.
   ```sh
   npx wrangler secret put SHARE_PASSWORD
   npx wrangler secret put ADMIN_PASSWORD
   ```
   You can also set them in the Cloudflare dashboard: **Workers & Pages** → your Worker → **Settings** → **Variables and Secrets** → **Add**, type **Secret**, then **Deploy**.
8. In `practice.js` near the top, set `SHARE_API` to the Worker's address from step 6, then commit and push:
   ```js
   const SHARE_API="https://yonsei-kli-shared.<your-subdomain>.workers.dev";
   ```

The **Shared library** section then appears on the Reading, Listening and Writing tabs. Each person enters the class password and their name there once.

## Later

- **Change the class password:** run `npx wrangler secret put SHARE_PASSWORD` again. Everyone then enters the new one.
- **Delete any set:** enter the admin password under **Shared library** in your browser. A **Delete from shared library** button then shows for every shared set.
- **Look at the data:** `npx wrangler d1 execute yonsei-kli-shared --remote --command="SELECT id, mode, lv, ch, title, by_name FROM sets"`

## API

All requests need `Authorization: Bearer <class password>`.

| Request | What it does |
| --- | --- |
| `GET /api/check` | Checks the password |
| `GET /api/sets?mode=read&lv=5&ch=6` | Lists shared sets for one chapter and tab, newest first, without their contents |
| `GET /api/sets/<id>` | One set with its contents |
| `POST /api/sets` with `{mode, lv, ch, by, set}` | Shares a set (up to 200 KB) and answers `{id, token}`. The same set shared twice is stored once. |
| `DELETE /api/sets/<id>` | With `X-KLI-Token: <token from POST>` or `X-KLI-Admin: <admin password>`. Also deletes the set's audio. |
| `PUT /api/sets/<id>/audio/<n>` | Line `n` of a listening set as `audio/mpeg` (up to 1 MB), with the same token or admin header. Lines count as there only when uploaded in order. |
| `GET /api/sets/<id>/audio/<n>` | That line's MP3 |
