import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HarnessReasoningTextBlock = {
  /** The reasoning text. */
  text: string;
  /** Signature for verifying the reasoning content. */
  signature?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessReasoningTextBlockSchema: Schema<HarnessReasoningTextBlock> =
  s.object<HarnessReasoningTextBlock>(
    {
      text: s.string(),
      signature: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
