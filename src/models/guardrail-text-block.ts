import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { qualifierSchema, type Qualifier } from "./qualifier.js";

export type GuardrailTextBlock = {
  /** The input text details to be evaluated by the guardrail. */
  text: string;
  /** The qualifiers describing the text block. */
  qualifiers?: Qualifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailTextBlockSchema: Schema<GuardrailTextBlock> = s.object<GuardrailTextBlock>(
  {
    text: s.string(),
    qualifiers: s.optional(s.array(s.lazy(() => qualifierSchema))),
  },
  { additionalProperties: s.json() },
);
