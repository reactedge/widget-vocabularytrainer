import { renderToString } from 'react-dom/server';

export function renderHtml(): string {
    return renderToString(<h1>Vocabulary trainer loading</h1>);
}
