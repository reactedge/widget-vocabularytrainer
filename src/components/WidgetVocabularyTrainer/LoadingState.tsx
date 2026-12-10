import { VOCABULARY_LEVELS, type VocabularyLevel } from '../../types/vocabularyLevel.ts';
import { LoadingCard } from './LoadingCard.tsx';

type Props = {
    title: string | undefined;
    description: string | undefined;
    level: VocabularyLevel | null;
};

export function LoadingState({ title, description, level }: Props) {
    return (
        <LoadingCard
            title={title}
            description={description}
            message={`Loading ${level === null ? 'words' : VOCABULARY_LEVELS[level]}…`}
        />
    );
}
