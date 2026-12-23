// Shapes of the JSON columns on Exercise, shared by the seed, the server and the UI.

export type ChoiceOption = {
  text: string;
  /** Why a translator might choose this rendering, or why to avoid it. */
  note: string;
  /** The same note in Arabic, shown in the Arabic interface. */
  noteAr?: string;
  /** Marks a literal rendering that does not work in the target language. */
  avoid?: boolean;
};

export type TranslationChoice = {
  /** The phrase in the source text the choice is about. */
  source: string;
  options: ChoiceOption[];
};

export type KeyTerm = {
  source: string;
  /** Renderings that count as correct for this term. */
  accepted: string[];
};
