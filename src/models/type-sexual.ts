import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The harmful category that the content filter is applied to. */
export const TypeSexual = {
  Sexual: "SEXUAL",
  Violence: "VIOLENCE",
  Hate: "HATE",
  Insults: "INSULTS",
  Misconduct: "MISCONDUCT",
  PromptAttack: "PROMPT_ATTACK",
} as const;
export type TypeSexual = (typeof TypeSexual)[keyof typeof TypeSexual] | (string & {});

export const typeSexualSchema: EnumSchema<TypeSexual> = s.enumOf<TypeSexual>(TypeSexual);
