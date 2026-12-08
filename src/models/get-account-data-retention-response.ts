import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modeAmazonBedrockOperationsApiSchema,
  type ModeAmazonBedrockOperationsApi,
} from "./mode-amazon-bedrock-operations-api.js";

export type GetAccountDataRetentionResponse = {
  /** The data retention mode configured for the account. */
  mode: ModeAmazonBedrockOperationsApi;
  /** The time at which the data retention mode was last updated. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAccountDataRetentionResponseSchema: Schema<GetAccountDataRetentionResponse> =
  s.object<GetAccountDataRetentionResponse>(
    {
      mode: modeAmazonBedrockOperationsApiSchema,
      updatedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
