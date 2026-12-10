import type { VocabularyWord } from '../services/vocabulary/word.ts';
import type { VocabularyLevel } from './vocabularyLevel.ts';

export type VocabularyTrainerScreen =
    | { readonly kind: 'select-level'; readonly onSelectLevel: (level: VocabularyLevel) => void }
    | { readonly kind: 'loading'; readonly level: VocabularyLevel | null }
    | { readonly kind: 'unavailable'; readonly onRetry: () => void }
    | {
        readonly kind: 'complete';
        readonly level: VocabularyLevel | null;
        readonly correct: number;
        readonly total: number;
        readonly onRestart: () => void;
    }
    | {
        readonly kind: 'playing';
        readonly level: VocabularyLevel | null;
        readonly current: number;
        readonly total: number;
        readonly correct: number;
        readonly secondsLeft: number | null;
        readonly word: VocabularyWord;
        readonly revealed: boolean;
        readonly onFlip: () => void;
        readonly onKnown: () => void;
        readonly onLearning: () => void;
    };
