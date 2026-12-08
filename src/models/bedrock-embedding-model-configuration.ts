import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioConfigurationSchema, type AudioConfiguration } from "./audio-configuration.js";
import { embeddingDataTypeSchema, type EmbeddingDataType } from "./embedding-data-type.js";
import { videoConfigurationSchema, type VideoConfiguration } from "./video-configuration.js";

export type BedrockEmbeddingModelConfiguration = {
  /** The dimensions details for the vector configuration used on the Bedrock embeddings model. */
  dimensions?: number;
  /**
   * The data type for the vectors when using a model to convert text into vector embeddings. The
   * model must support the specified data type for vector embeddings. Floating-point (float32) is
   * the default data type, and is supported by most models for vector embeddings. See Supported
   * embeddings models for information on the available models and their vector data types.
   */
  embeddingDataType?: EmbeddingDataType;
  /**
   * Configuration settings for processing audio content in multimodal knowledge bases. This field
   * is deprecated. Use modelConfiguration instead.
   */
  audio?: AudioConfiguration[];
  /**
   * Configuration settings for processing video content in multimodal knowledge bases. This field
   * is deprecated. Use modelConfiguration instead.
   */
  video?: VideoConfiguration[];
  /**
   * Model-specific configuration for the embedding model, provided as a JSON object. Use this field
   * to specify settings that apply to the embedding model that you selected, such as how audio and
   * video files are divided into segments. The fields that this object accepts depend on the
   * embedding model. For the settings that each model accepts, see the documentation for that
   * model. For an example of a CreateKnowledgeBase request that uses this field to configure a
   * multimodal embedding model, see the Examples section of CreateKnowledgeBase.
   */
  modelConfiguration?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockEmbeddingModelConfigurationSchema: Schema<BedrockEmbeddingModelConfiguration> =
  s.object<BedrockEmbeddingModelConfiguration>(
    {
      dimensions: s.optional(s.int()),
      embeddingDataType: s.optional(s.lazy(() => embeddingDataTypeSchema)),
      audio: s.optional(s.array(s.lazy(() => audioConfigurationSchema))),
      video: s.optional(s.array(s.lazy(() => videoConfigurationSchema))),
      modelConfiguration: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
