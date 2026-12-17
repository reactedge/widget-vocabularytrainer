import type { ReactElement } from "react";

type Example = { label: string; english: string; french: string };
type PreviewProps =
  | { level: "random"; data: { title: string; description: string }; levels: { label: string; href: string }[] }
  | { level: "beginner" | "intermediate" | "advanced"; game: { cardsPerGame: number; revealAfterSeconds: number }; example: Example };

export type PreviewPropsForWidget = PreviewProps;
export declare function WidgetComponent(props: PreviewPropsForWidget): ReactElement;
