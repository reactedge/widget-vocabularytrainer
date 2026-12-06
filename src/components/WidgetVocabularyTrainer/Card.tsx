import type { VocabularyWord } from '../../services/vocabulary/word.ts';
import { CardFrame } from './CardFrame.tsx';

type Props = {
    word: VocabularyWord;
    revealed: boolean;
    onFlip: () => void;
};

export function Card({ word, revealed, onFlip }: Props) {
    return (
        <CardFrame controls={{ revealed, onFlip }}>
            <span className="vocabularytrainer-card__eyebrow">
                {revealed ? 'French translation' : 'English word'}
            </span>
            <span className="vocabularytrainer-card__word">
                {revealed ? word.french : word.english}
            </span>
            <span className="vocabularytrainer-card__hint">
                {revealed ? 'Tap to hide' : 'Tap to reveal'}
            </span>
        </CardFrame>
    );
}
