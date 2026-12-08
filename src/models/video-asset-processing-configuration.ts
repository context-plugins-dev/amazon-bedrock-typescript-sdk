import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  videoSegmentConfigurationSchema,
  type VideoSegmentConfiguration,
} from "./video-segment-configuration.js";

export type VideoAssetProcessingConfiguration = {
  /** Exactly one member is set. */
  segmentConfiguration?: VideoSegmentConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoAssetProcessingConfigurationSchema: Schema<VideoAssetProcessingConfiguration> =
  s.object<VideoAssetProcessingConfiguration>(
    {
      segmentConfiguration: s.optional(s.lazy(() => videoSegmentConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
