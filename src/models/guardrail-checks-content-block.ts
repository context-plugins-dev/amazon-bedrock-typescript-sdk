import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type GuardrailChecksContentBlock = {
  /** The text content to evaluate. */
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailChecksContentBlockSchema: Schema<GuardrailChecksContentBlock> =
  s.object<GuardrailChecksContentBlock>(
    {
      text: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
