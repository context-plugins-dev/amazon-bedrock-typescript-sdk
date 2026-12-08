import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { transcriptConfigurationSchema, type TranscriptConfiguration } from "./transcript-configuration.js";

export type AudioExtractionCategoryTypeConfiguration = {
  transcript?: TranscriptConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioExtractionCategoryTypeConfigurationSchema: Schema<AudioExtractionCategoryTypeConfiguration> =
  s.object<AudioExtractionCategoryTypeConfiguration>(
    {
      transcript: s.optional(s.lazy(() => transcriptConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
