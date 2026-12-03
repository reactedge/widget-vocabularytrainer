import type { WidgetConfig } from '../../bootstrap/config/Config.ts';
import { useVocabularyGameSession } from './useVocabularyGameSession.ts';
import { useVocabularyWords } from '../infra/useVocabularyWords.ts';
import type { VocabularyTrainerScreen } from '../../types/vocabularyTrainerScreen.ts';

type Props = {
    readonly apiBaseUrl: string;
    readonly game: WidgetConfig['game'];
};

export function useVocabularyTrainerController({
    apiBaseUrl,
    game,
}: Props): VocabularyTrainerScreen {
    const wordsQuery = useVocabularyWords(apiBaseUrl);
    const session = useVocabularyGameSession(
        game.cardsPerGame,
        game.revealAfterSeconds,
        wordsQuery.state.kind === 'ready',
        wordsQuery.loadNext,
    );

    if (wordsQuery.state.kind === 'loading') {
        return { kind: 'loading' };
    }
    if (wordsQuery.state.kind === 'unavailable') {
        return { kind: 'unavailable', onRetry: wordsQuery.retry };
    }
    if (session.session.currentIndex >= game.cardsPerGame) {
        return {
            kind: 'complete',
            correct: session.session.correct,
            total: game.cardsPerGame,
            onRestart: session.start,
        };
    }

    return {
        kind: 'playing',
        current: session.session.currentIndex + 1,
        total: game.cardsPerGame,
        correct: session.session.correct,
        secondsLeft: session.secondsLeft,
        word: wordsQuery.state.word,
        revealed: session.session.revealed,
        onFlip: session.flip,
        onKnown: () => session.answer(true),
        onLearning: () => session.answer(false),
    };
}
