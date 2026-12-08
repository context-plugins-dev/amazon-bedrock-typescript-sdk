import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TokenBasedTriggerInput = {
  /** Number of tokens that trigger memory processing. */
  tokenCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tokenBasedTriggerInputSchema: Schema<TokenBasedTriggerInput> = s.object<TokenBasedTriggerInput>(
  {
    tokenCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
