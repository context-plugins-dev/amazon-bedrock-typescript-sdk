import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedReasoningCheckInputTextReference = {
  /** The specific text from the original input that this reference points to. */
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningCheckInputTextReferenceSchema: Schema<AutomatedReasoningCheckInputTextReference> =
  s.object<AutomatedReasoningCheckInputTextReference>(
    {
      text: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
