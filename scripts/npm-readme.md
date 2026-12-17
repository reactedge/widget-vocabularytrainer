# @reactedge/vocabularytrainer

Install with `npm install @reactedge/vocabularytrainer`. See the [ReactEdge npm guide](https://github.com/reactedge/platform/blob/4a36246338d64bc500abbcd96765e9b6c5c5c552/docs/npm-guide.md) for installation, mounting and packaging.

## Server preview

Import `WidgetComponent` and `PreviewPropsForWidget` from `@reactedge/vocabularytrainer/ssr`. The preview renders without an API connection.

- For `random`, pass `data` with a title and description, plus `levels` with labels and site-relative links.
- For `beginner`, `intermediate` or `advanced`, pass `game` with the card count and reveal delay, plus an `example` with a label and English and French text.

## Interactive game

Mount the root `Widget` with the matching level contract and a runtime containing a valid `integrations.vocabularytrainerApi.baseUrl`. The widget validates this URL on startup. Keep the preview visible until the game mounts. Styles are embedded in the shadow root. Existing adapter installations should retain their level-specific manifests.
