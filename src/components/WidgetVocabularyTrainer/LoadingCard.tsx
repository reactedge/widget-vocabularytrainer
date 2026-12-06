import { CardFrame } from './CardFrame.tsx';
import { TrainerHeader } from './TrainerHeader.tsx';

type Props = {
    title: string | undefined;
    description: string | undefined;
    message: string;
};

export function LoadingCard({ title, description, message }: Props) {
    return (
        <CardFrame>
            <TrainerHeader title={title} description={description} className="vocabularytrainer-loading__header" />
            <p className="vocabularytrainer-loading__message" role="status">
                <svg aria-hidden="true" className="vocabularytrainer-loading__spinner" viewBox="0 0 24 24">
                    <circle
                        cx="12"
                        cy="12"
                        r="9"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeDasharray="42 15"
                    />
                </svg>
                {message}
            </p>
        </CardFrame>
    );
}
