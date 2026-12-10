import { parseWord } from './word.ts';
import type { VocabularyWord } from './word.ts';
import type { VocabularyLevel } from '../../types/vocabularyLevel.ts';

export async function fetchRandomWord(
    baseUrl: string,
    level: VocabularyLevel | null,
    version: string | undefined,
    signal: AbortSignal,
): Promise<VocabularyWord> {
    const path = version === undefined
        ? `/word-route-multi-levels?level=${level}`
        : `/word-route-per-level?version=${encodeURIComponent(version)}`;
    const response = await fetch(`${baseUrl.replace(/\/$/, '')}${path}`, { signal });

    if (!response.ok) {
        throw new Error(`Vocabulary service returned HTTP ${response.status}.`);
    }

    return parseWord(await response.json());
}
