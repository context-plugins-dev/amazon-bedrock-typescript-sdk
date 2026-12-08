import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timestampSegmentSchema, type TimestampSegment } from "./timestamp-segment.js";

/** Exactly one member is set. */
export type VideoSegmentConfiguration = {
  timestampSegment?: TimestampSegment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoSegmentConfigurationSchema: Schema<VideoSegmentConfiguration> =
  s.object<VideoSegmentConfiguration>(
    {
      timestampSegment: s.optional(s.lazy(() => timestampSegmentSchema)),
    },
    { additionalProperties: s.json() },
  );
