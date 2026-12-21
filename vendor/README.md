# vendor

`anthropic-sdk.js` is the official Anthropic TypeScript SDK (`@anthropic-ai/sdk` 1.23.0, Apache-2.0, license in `anthropic-sdk.LICENSE`) bundled into one browser ES module, so the site keeps working with no build step and no CDN. `practice.js` only loads it the first time someone generates a set.

To rebuild it (for example to update the SDK):

```sh
mkdir sdk-build && cd sdk-build
npm init -y && npm i @anthropic-ai/sdk@1.23.0 esbuild
cat > entry.mjs <<'JS'
export { default as Anthropic } from '@anthropic-ai/sdk';
export { betaJSONSchemaOutputFormat } from '@anthropic-ai/sdk/helpers/beta/json-schema';
JS
npx esbuild entry.mjs --bundle --format=esm --platform=browser --minify --legal-comments=eof --outfile=../vendor/anthropic-sdk.js
```
