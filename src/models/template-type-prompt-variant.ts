import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of prompt template to use. */
export const TemplateTypePromptVariant = {
  Text: "TEXT",
  Chat: "CHAT",
} as const;
export type TemplateTypePromptVariant =
  | (typeof TemplateTypePromptVariant)[keyof typeof TemplateTypePromptVariant]
  | (string & {});

export const templateTypePromptVariantSchema: EnumSchema<TemplateTypePromptVariant> =
  s.enumOf<TemplateTypePromptVariant>(TemplateTypePromptVariant);
