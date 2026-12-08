import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningCheckTranslationSchema,
  type AutomatedReasoningCheckTranslation,
} from "./automated-reasoning-check-translation.js";

export type AutomatedReasoningCheckTranslationOption = {
  /** Different logical interpretations that were detected during translation of the input. */
  translations?: AutomatedReasoningCheckTranslation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningCheckTranslationOptionSchema: Schema<AutomatedReasoningCheckTranslationOption> =
  s.object<AutomatedReasoningCheckTranslationOption>(
    {
      translations: s.optional(s.array(s.lazy(() => automatedReasoningCheckTranslationSchema))),
    },
    { additionalProperties: s.json() },
  );
