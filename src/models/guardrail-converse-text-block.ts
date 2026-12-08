import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { qualifierSchema, type Qualifier } from "./qualifier.js";

export type GuardrailConverseTextBlock = {
  /** The text that you want to guard. */
  text: string;
  /** The qualifier details for the guardrails contextual grounding filter. */
  qualifiers?: Qualifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailConverseTextBlockSchema: Schema<GuardrailConverseTextBlock> =
  s.object<GuardrailConverseTextBlock>(
    {
      text: s.string(),
      qualifiers: s.optional(s.array(s.lazy(() => qualifierSchema))),
    },
    { additionalProperties: s.json() },
  );
