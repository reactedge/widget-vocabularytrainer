# Vocabulary Trainer widget

This runtime-shadow widget displays English words and their French
translations. The game size and per-card reveal timer come from
`public/default.json`.

The widget requires the `vocabularytrainerApi` runtime integration. Its
`baseUrl` should point to the vocabulary service. The adapter requests
`GET {baseUrl}/words/random`, which should return one record with non-empty
`english` and `french` strings. It fetches the first card when a game loads and
requests another after each non-final answer. Duplicate cards are allowed.
The service endpoint is a local placeholder until the service is deployed.

The widget keeps game progress, card flipping, timed reveal, and scoring
locally. It ends the game after the configured number of answered cards and
counts “I knew it” responses as correct. If a request fails or the service
returns invalid data, the widget shows its service-unavailable state with a
retry action.
