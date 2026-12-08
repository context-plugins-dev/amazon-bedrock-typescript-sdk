import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AudioSegment = {
  /**
   * The S3 URI where this specific audio segment is stored in the multimodal storage destination.
   */
  s3Uri: string;
  /** The text transcription of the audio segment content. */
  transcription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioSegmentSchema: Schema<AudioSegment> = s.object<AudioSegment>(
  {
    s3Uri: s.string(),
    transcription: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
