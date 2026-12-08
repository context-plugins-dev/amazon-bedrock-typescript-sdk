import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The content filter category that was evaluated. */
export const CategoryGuardrailChecksContentFilterResultEntry = {
  Violence: "VIOLENCE",
  Hate: "HATE",
  Sexual: "SEXUAL",
  Misconduct: "MISCONDUCT",
  Insults: "INSULTS",
} as const;
export type CategoryGuardrailChecksContentFilterResultEntry =
  | (typeof CategoryGuardrailChecksContentFilterResultEntry)[keyof typeof CategoryGuardrailChecksContentFilterResultEntry]
  | (string & {});

export const categoryGuardrailChecksContentFilterResultEntrySchema: EnumSchema<CategoryGuardrailChecksContentFilterResultEntry> =
  s.enumOf<CategoryGuardrailChecksContentFilterResultEntry>(CategoryGuardrailChecksContentFilterResultEntry);
