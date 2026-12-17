# @reactedge/vocabularytrainer

Install with `npm install @reactedge/vocabularytrainer`. The host supplies React and React DOM.

```tsx
import { WidgetComponent } from "@reactedge/vocabularytrainer/ssr";
```

Pass the level and matching links or practice example. See the exported declarations for the exact props.
Use the package component for initial HTML and retain the existing client handoff.

## Existing adapter installations

Install with `pnpm add -E @reactedge/vocabularytrainer` in a React 19 Next.js app using
the ReactEdge adapter. The app supplies React and React DOM. The adapter
calls the named `Widget` export. Keep the store manifest and runtime settings
outside the package.

Styles are embedded in the shadow root. This client entry requires the
`vocabularytrainerApi.baseUrl` runtime integration. Keep the existing level-specific store manifests.

For an existing store with a direct index.js entry, run this ESM preparation
step from the frontend before Next.js starts. Use a staging store first.

```js
import { copyFile, mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
const resolve = createRequire(import.meta.url).resolve;
const store = process.env.STORE_NAME;
if (!store || !/^[a-zA-Z0-9_-]+$/.test(store)) throw new Error("Set STORE_NAME");
const dir = `../reactedge/${store}/release/source/vocabularytrainer`;
await mkdir(dir, { recursive: true });
await copyFile(resolve("@reactedge/vocabularytrainer"), dir + "/index.js");
```

From `widgets/vocabularytrainer` in the platform checkout, run `npm run test:package`
and `npm pack ./dist/npm` to build a local tarball.

## Server rendering

Import `WidgetComponent` from `@reactedge/vocabularytrainer/ssr` for initial HTML. See `ssr.d.ts` for props. This entry does not mount a React root or load external services. Supply level links or a practice example from the host application.

## Typed imports

Use the named `Widget` export from `@reactedge/vocabularytrainer` for mounting and `WidgetComponent` from `@reactedge/vocabularytrainer/ssr` for the preview. Both entries include TypeScript declarations. Build from the platform checkout with the shared npm package preset.
