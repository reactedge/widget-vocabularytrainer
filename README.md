# Vocabulary Trainer widget

This runtime-shadow widget displays English words and their French
translations. The game size and per-card reveal timer come from
`public/default.json`.

The widget requires the `vocabularytrainerApi` runtime integration. Its
`baseUrl` should point to the vocabulary service. Without a
`game.version`, the adapter requests
`GET {baseUrl}/word-route-multi-levels?level=<level>`, and players choose Beginner,
Intermediate, or Advanced before the first card loads. If `game.version` is set
(for example, `v1`), the level picker is hidden
and the adapter requests `GET {baseUrl}/word-route-per-level?version=v1`.
Both endpoints return one record with non-empty `english` and `french` strings.
The widget requests another card from the same source after each non-final
answer. Duplicate cards are allowed.

The widget keeps game progress, card flipping, timed reveal, and scoring
locally. It ends the game after the configured number of answered cards and
counts “I knew it” responses as correct. The result shows the selected level
as an achievement. Play again returns to the level picker. If a request fails
or the service returns invalid data, the widget can retry at the current level.
