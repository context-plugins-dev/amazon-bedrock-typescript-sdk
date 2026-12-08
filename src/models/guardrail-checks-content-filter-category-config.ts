import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  categoryAmazonBedrockOperationsApiSchema,
  type CategoryAmazonBedrockOperationsApi,
} from "./category-amazon-bedrock-operations-api.js";

export type GuardrailChecksContentFilterCategoryConfig = {
  /** The content filter category to evaluate. */
  category: CategoryAmazonBedrockOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailChecksContentFilterCategoryConfigSchema: Schema<GuardrailChecksContentFilterCategoryConfig> =
  s.object<GuardrailChecksContentFilterCategoryConfig>(
    {
      category: categoryAmazonBedrockOperationsApiSchema,
    },
    { additionalProperties: s.json() },
  );
