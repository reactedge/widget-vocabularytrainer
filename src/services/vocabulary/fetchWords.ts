import { parseWord } from './word.ts';
import type { VocabularyWord } from './word.ts';

export async function fetchRandomWord(
    baseUrl: string,
    signal: AbortSignal,
): Promise<VocabularyWord> {
    const response = await fetch(
        `${baseUrl.replace(/\/$/, '')}/words/random`,
        { signal },
    );

    if (!response.ok) {
        throw new Error(`Vocabulary service returned HTTP ${response.status}.`);
    }

    return parseWord(await response.json());
}
