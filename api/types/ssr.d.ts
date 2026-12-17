import type { ReactElement } from "react";

export type PracticeLevel = "beginner" | "intermediate" | "advanced";
export type LevelLink = { label: string; href: string };
export type ChallengeCopy = { title: string; description: string };
export type PracticeGame = { cardsPerGame: number; revealAfterSeconds: number };
export type PracticeExample = { label: string; english: string; french: string };

export type PreviewPropsForWidget =
  | { level: "random"; data: ChallengeCopy; levels: LevelLink[] }
  | { level: PracticeLevel; game: PracticeGame; example: PracticeExample };

export declare function WidgetComponent(props: PreviewPropsForWidget): ReactElement;
