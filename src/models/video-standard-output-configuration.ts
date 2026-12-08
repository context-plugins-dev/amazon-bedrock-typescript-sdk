import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { videoStandardExtractionSchema, type VideoStandardExtraction } from "./video-standard-extraction.js";
import {
  videoStandardGenerativeFieldSchema,
  type VideoStandardGenerativeField,
} from "./video-standard-generative-field.js";

export type VideoStandardOutputConfiguration = {
  extraction?: VideoStandardExtraction;
  generativeField?: VideoStandardGenerativeField;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoStandardOutputConfigurationSchema: Schema<VideoStandardOutputConfiguration> =
  s.object<VideoStandardOutputConfiguration>(
    {
      extraction: s.optional(s.lazy(() => videoStandardExtractionSchema)),
      generativeField: s.optional(s.lazy(() => videoStandardGenerativeFieldSchema)),
    },
    { additionalProperties: s.json() },
  );
