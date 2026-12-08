import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CountTokensResponse = {
  /**
   * The number of tokens in the provided input according to the specified model's tokenization
   * rules. This count represents the number of input tokens that would be processed if the same
   * input were sent to the model in an inference request. Use this value to estimate costs and
   * ensure your inputs stay within model token limits.
   */
  inputTokens: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const countTokensResponseSchema: Schema<CountTokensResponse> = s.object<CountTokensResponse>(
  {
    inputTokens: s.int(),
  },
  { additionalProperties: s.json() },
);
