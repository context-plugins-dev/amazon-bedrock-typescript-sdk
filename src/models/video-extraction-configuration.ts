import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { videoExtractionStatusSchema, type VideoExtractionStatus } from "./video-extraction-status.js";

export type VideoExtractionConfiguration = {
  /** Whether video extraction is enabled or disabled. */
  videoExtractionStatus: VideoExtractionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoExtractionConfigurationSchema: Schema<VideoExtractionConfiguration> =
  s.object<VideoExtractionConfiguration>(
    {
      videoExtractionStatus: videoExtractionStatusSchema,
    },
    { additionalProperties: s.json() },
  );
