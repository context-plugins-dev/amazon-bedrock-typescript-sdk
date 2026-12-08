import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockEmbeddingModelConfigurationSchema,
  type BedrockEmbeddingModelConfiguration,
} from "./bedrock-embedding-model-configuration.js";

export type EmbeddingModelConfiguration = {
  bedrockEmbeddingModelConfiguration?: BedrockEmbeddingModelConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const embeddingModelConfigurationSchema: Schema<EmbeddingModelConfiguration> =
  s.object<EmbeddingModelConfiguration>(
    {
      bedrockEmbeddingModelConfiguration: s.optional(s.lazy(() => bedrockEmbeddingModelConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
