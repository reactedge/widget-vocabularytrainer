import { VOCABULARY_LEVELS, type VocabularyLevel } from '../../types/vocabularyLevel.ts';
import { TrainerHeader } from './TrainerHeader.tsx';

type Props = {
    title: string | undefined;
    description: string | undefined;
    level: VocabularyLevel | null;
};

export function LoadingState({ title, description, level }: Props) {
    return (
        <section
            aria-live="polite"
            className="vocabularytrainer-card vocabularytrainer-loading"
        >
            <TrainerHeader title={title} description={description} className="vocabularytrainer-loading__header" />
            <p className="vocabularytrainer-loading__message">
                {level === null ? 'Loading words…' : `Loading ${VOCABULARY_LEVELS[level]} words…`}
            </p>
        </section>
    );
}
