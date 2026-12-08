import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HarnessTokenUsage = {
  /** The number of input tokens consumed. */
  inputTokens: number;
  /** The number of output tokens generated. */
  outputTokens: number;
  /** The total number of tokens consumed. */
  totalTokens: number;
  /** The number of input tokens read from cache. */
  cacheReadInputTokens?: number;
  /** The number of input tokens written to cache. */
  cacheWriteInputTokens?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessTokenUsageSchema: Schema<HarnessTokenUsage> = s.object<HarnessTokenUsage>(
  {
    inputTokens: s.int(),
    outputTokens: s.int(),
    totalTokens: s.int(),
    cacheReadInputTokens: s.optional(s.int()),
    cacheWriteInputTokens: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
