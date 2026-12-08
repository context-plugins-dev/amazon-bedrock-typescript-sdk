import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type HarnessReasoningContentBlockDelta = {
  /** Reasoning text delta. */
  text?: string;
  /** Redacted reasoning content. */
  redactedContent?: string;
  /** Signature for the reasoning content. */
  signature?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessReasoningContentBlockDeltaSchema: Schema<HarnessReasoningContentBlockDelta> =
  s.object<HarnessReasoningContentBlockDelta>(
    {
      text: s.optional(s.string()),
      redactedContent: s.optional(s.string()),
      signature: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
