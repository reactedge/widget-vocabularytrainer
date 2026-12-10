import { VOCABULARY_LEVELS, type VocabularyLevel } from '../../types/vocabularyLevel.ts';

type Props = {
    correct: number;
    level: VocabularyLevel | null;
    total: number;
    onRestart: () => void;
};

export function GameSummary({ correct, level, total, onRestart }: Props) {
    return (
        <section
            aria-label="Game result"
            aria-live="polite"
            className="vocabularytrainer-summary"
        >
            <h3>{level === null ? 'Vocabulary' : VOCABULARY_LEVELS[level]} achievement</h3>
            <p className="vocabularytrainer-summary__score">
                {correct} / {total}
            </p>
            <p>words you knew</p>
            <button onClick={onRestart} type="button">
                Play again
            </button>
        </section>
    );
}
