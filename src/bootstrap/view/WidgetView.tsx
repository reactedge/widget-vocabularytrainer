import { WIDGET_ID } from "../config/widgetId.ts";
import { parseConfig } from '../config/ConfigSchema.ts';
import { LoadingCard } from '../../components/WidgetVocabularyTrainer/LoadingCard.tsx';

type Props = {
    contract: unknown;
};

export function WidgetView({ contract }: Props) {
    const { data, game } = parseConfig(contract);
    const title = data.title?.replace('%cardsPerGame%', String(game.cardsPerGame));

    return (
        <section aria-label={title || 'Vocabulary Trainer'} className={`reactedge-${WIDGET_ID} vocabularytrainer`}>
            <LoadingCard title={title} description={data.description} message="Loading words…" />
        </section>
    );
}
