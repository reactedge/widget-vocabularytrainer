import { CardFrame } from './CardFrame.tsx';
import { TrainerHeader } from './TrainerHeader.tsx';

type Props = {
    title: string | undefined;
    description: string | undefined;
    message: string;
};

export function LoadingCard({ title, description, message }: Props) {
    return (
        <>
            <CardFrame>
                <TrainerHeader title={title} description={description} className="vocabularytrainer-loading__header" />
            </CardFrame>
            <p className="vocabularytrainer-loading__message" role="status">{message}</p>
        </>
    );
}
