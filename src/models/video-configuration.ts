import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  videoSegmentationConfigurationSchema,
  type VideoSegmentationConfiguration,
} from "./video-segmentation-configuration.js";

export type VideoConfiguration = {
  segmentationConfiguration: VideoSegmentationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoConfigurationSchema: Schema<VideoConfiguration> = s.object<VideoConfiguration>(
  {
    segmentationConfiguration: videoSegmentationConfigurationSchema,
  },
  { additionalProperties: s.json() },
);
