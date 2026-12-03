import { useCallback, useEffect, useState } from 'react';
import { fetchRandomWord } from '../../services/vocabulary/fetchWords.ts';
import type { VocabularyWord } from '../../services/vocabulary/word.ts';

export type VocabularyWordsState =
    | { readonly kind: 'loading' }
    | { readonly kind: 'unavailable' }
    | { readonly kind: 'ready'; readonly word: VocabularyWord };

export function useVocabularyWords(apiBaseUrl: string) {
    const [requestId, setRequestId] = useState(0);
    const [attempt, setAttempt] = useState(0);
    const [state, setState] = useState<VocabularyWordsState>({ kind: 'loading' });

    useEffect(() => {
        const controller = new AbortController();
        setState({ kind: 'loading' });
        fetchRandomWord(apiBaseUrl, controller.signal)
            .then((word) => setState({ kind: 'ready', word }))
            .catch(() => {
                if (!controller.signal.aborted) setState({ kind: 'unavailable' });
            });
        return () => controller.abort();
    }, [apiBaseUrl, attempt, requestId]);

    const loadNext = useCallback(() => {
        setState({ kind: 'loading' });
        setAttempt(0);
        setRequestId((value) => value + 1);
    }, []);
    const retry = useCallback(() => {
        setState({ kind: 'loading' });
        setAttempt((value) => value + 1);
    }, []);

    return { state, loadNext, retry };
}
