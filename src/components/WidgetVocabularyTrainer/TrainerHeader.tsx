type Props = {
    title: string | undefined;
    description: string | undefined;
    className: string;
};

export function TrainerHeader({ title, description, className }: Props) {
    return (title || description) ? (
        <header className={className}>
            {title && <h2>{title}</h2>}
            {description && <p>{description}</p>}
        </header>
    ) : null;
}
