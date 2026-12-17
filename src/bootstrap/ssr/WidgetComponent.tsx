import { WIDGET_ID } from "../config/widgetId.ts";
import type { PreviewPropsForWidget } from "../../../api/types/ssr.js";

export function WidgetComponent(props: PreviewPropsForWidget) {
  return (
    <section className={`reactedge-${WIDGET_ID} vocabularytrainer space-y-4 rounded-xl border p-6 text-center`}>
      {props.level === "random" ? (
        <>
          <h2>{props.data.title}</h2>
          <p>{props.data.description}</p>
          <h3>Choose your level</h3>
          <ul className="flex flex-wrap justify-center gap-3">
            {props.levels.map(({ href, label }) => (
              <li key={href}><a className="underline" href={href.startsWith("/") && !href.startsWith("//") ? href : undefined}>{label}</a></li>
            ))}
          </ul>
        </>
      ) : (
        <>
          <h3>{props.example.label} vocabulary</h3>
          <p>{props.game.cardsPerGame} cards · {props.game.revealAfterSeconds} seconds per card</p>
          <details>
            <summary className="cursor-pointer">How do you say “{props.example.english}” in French?</summary>
            <p lang="fr">{props.example.french}</p>
          </details>
        </>
      )}
    </section>
  );
}
