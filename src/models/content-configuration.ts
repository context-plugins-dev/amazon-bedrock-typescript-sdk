import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  levelAmazonBedrockMemoriesApiSchema,
  type LevelAmazonBedrockMemoriesApi,
} from "./level-amazon-bedrock-memories-api.js";

export type ContentConfiguration = {
  /** Type of content to stream. @default "MEMORY_RECORDS" */
  type?: "MEMORY_RECORDS";
  /** Level of detail for streamed content. */
  level?: LevelAmazonBedrockMemoriesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contentConfigurationSchema: Schema<ContentConfiguration> = s.object<ContentConfiguration>(
  {
    type: s.defaulted(s.literal("MEMORY_RECORDS"), "MEMORY_RECORDS"),
    level: s.optional(s.lazy(() => levelAmazonBedrockMemoriesApiSchema)),
  },
  { additionalProperties: s.json() },
);
