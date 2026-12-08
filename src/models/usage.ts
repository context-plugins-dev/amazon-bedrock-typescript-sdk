import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Usage = {
  /** Contains information about the input tokens from the foundation model usage. */
  inputTokens?: number;
  /** Contains information about the output tokens from the foundation model usage. */
  outputTokens?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usageSchema: Schema<Usage> = s.object<Usage>(
  {
    inputTokens: s.optional(s.int()),
    outputTokens: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
