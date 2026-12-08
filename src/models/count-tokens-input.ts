import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { converseTokensRequestSchema, type ConverseTokensRequest } from "./converse-tokens-request.js";
import {
  invokeModelTokensRequestSchema,
  type InvokeModelTokensRequest,
} from "./invoke-model-tokens-request.js";

/** Exactly one member is set. */
export type CountTokensInput = {
  invokeModel?: InvokeModelTokensRequest;
  converse?: ConverseTokensRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const countTokensInputSchema: Schema<CountTokensInput> = s.object<CountTokensInput>(
  {
    invokeModel: s.optional(s.lazy(() => invokeModelTokensRequestSchema)),
    converse: s.optional(s.lazy(() => converseTokensRequestSchema)),
  },
  { additionalProperties: s.json() },
);
