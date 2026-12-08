import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VideoSegmentationConfiguration = {
  /**
   * The duration in seconds for each video segment. Video files will be divided into chunks of this
   * length for processing.
   */
  fixedLengthDuration: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoSegmentationConfigurationSchema: Schema<VideoSegmentationConfiguration> =
  s.object<VideoSegmentationConfiguration>(
    {
      fixedLengthDuration: s.int(),
    },
    { additionalProperties: s.json() },
  );
