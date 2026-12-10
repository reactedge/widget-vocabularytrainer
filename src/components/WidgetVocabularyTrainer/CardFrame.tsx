import type { ReactNode } from 'react';

type Props = {
    children: ReactNode;
    controls?: {
        revealed: boolean;
        onFlip: () => void;
    };
};

export function CardFrame({ children, controls }: Props) {
    const Element = controls ? 'button' : 'section';
    const buttonProps = controls && {
        type: 'button' as const,
        'aria-label': controls.revealed ? 'Hide translation' : 'Reveal translation',
        'aria-pressed': controls.revealed,
        onClick: controls.onFlip,
    };

    return (
        <Element className="vocabularytrainer-card" {...buttonProps}>
            {children}
        </Element>
    );
}
