import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cloudWatchConfigSchema, type CloudWatchConfig } from "./cloud-watch-config.js";
import { s3ConfigSchema, type S3Config } from "./s3-config.js";

export type LoggingConfig = {
  cloudWatchConfig?: CloudWatchConfig;
  s3Config?: S3Config;
  /** Set to include text data in the log delivery. */
  textDataDeliveryEnabled?: boolean;
  /** Set to include image data in the log delivery. */
  imageDataDeliveryEnabled?: boolean;
  /** Set to include embeddings data in the log delivery. */
  embeddingDataDeliveryEnabled?: boolean;
  /** Set to include video data in the log delivery. */
  videoDataDeliveryEnabled?: boolean;
  /** Set to include audio data in the log delivery. */
  audioDataDeliveryEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loggingConfigSchema: Schema<LoggingConfig> = s.object<LoggingConfig>(
  {
    cloudWatchConfig: s.optional(s.lazy(() => cloudWatchConfigSchema)),
    s3Config: s.optional(s.lazy(() => s3ConfigSchema)),
    textDataDeliveryEnabled: s.optional(s.boolean()),
    imageDataDeliveryEnabled: s.optional(s.boolean()),
    embeddingDataDeliveryEnabled: s.optional(s.boolean()),
    videoDataDeliveryEnabled: s.optional(s.boolean()),
    audioDataDeliveryEnabled: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
