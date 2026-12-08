import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { countTokensInputSchema, type CountTokensInput } from "./count-tokens-input.js";

export type ModelCountTokensRequest = {
  /** Exactly one member is set. */
  input: CountTokensInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelCountTokensRequestSchema: Schema<ModelCountTokensRequest> =
  s.object<ModelCountTokensRequest>(
    {
      input: countTokensInputSchema,
    },
    { additionalProperties: s.json() },
  );
