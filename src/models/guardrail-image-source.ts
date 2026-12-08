import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type GuardrailImageSource = {
  /** The bytes details of the guardrail image source. Object used in independent api. */
  bytes?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailImageSourceSchema: Schema<GuardrailImageSource> = s.object<GuardrailImageSource>(
  {
    bytes: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
