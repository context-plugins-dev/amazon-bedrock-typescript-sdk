import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioExtractionStatusSchema, type AudioExtractionStatus } from "./audio-extraction-status.js";

export type AudioExtractionConfiguration = {
  /** Whether audio extraction is enabled or disabled. */
  audioExtractionStatus: AudioExtractionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioExtractionConfigurationSchema: Schema<AudioExtractionConfiguration> =
  s.object<AudioExtractionConfiguration>(
    {
      audioExtractionStatus: audioExtractionStatusSchema,
    },
    { additionalProperties: s.json() },
  );
