import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VideoSegment = {
  /**
   * The S3 URI where this specific video segment is stored in the multimodal storage destination.
   */
  s3Uri: string;
  /** A text summary describing the content of the video segment. */
  summary?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoSegmentSchema: Schema<VideoSegment> = s.object<VideoSegment>(
  {
    s3Uri: s.string(),
    summary: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
