import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvokeModelTokensRequest = {
  /**
   * The request body to count tokens for, formatted according to the model's expected input format.
   * To learn about the input format for different models, see Model inference parameters and
   * responses.
   */
  body: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invokeModelTokensRequestSchema: Schema<InvokeModelTokensRequest> =
  s.object<InvokeModelTokensRequest>(
    {
      body: s.string(),
    },
    { additionalProperties: s.json() },
  );
