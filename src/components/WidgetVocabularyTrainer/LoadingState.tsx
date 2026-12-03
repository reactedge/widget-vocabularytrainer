type Props = {
    title: string;
    description: string;
};

export function LoadingState({ title, description }: Props) {
    return (
        <section
            aria-live="polite"
            className="vocabularytrainer-card vocabularytrainer-loading"
        >
            <header className="vocabularytrainer-loading__header">
                <h2>{title}</h2>
                <p>{description}</p>
            </header>
            <p className="vocabularytrainer-loading__message">Loading words…</p>
        </section>
    );
}
