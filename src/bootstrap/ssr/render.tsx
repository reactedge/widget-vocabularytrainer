import { renderToString } from 'react-dom/server';
import { WidgetView } from '../view/WidgetView.tsx';
import { ssrStyles } from './styles.ts';

export function renderHtml(config: unknown): string {
    return renderToString(
        <>
            <style>{ssrStyles}</style>
            <WidgetView contract={config} />
        </>,
    );
}
