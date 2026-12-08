import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AudioSegmentationConfiguration = {
  /**
   * The duration in seconds for each audio segment. Audio files will be divided into chunks of this
   * length for processing.
   */
  fixedLengthDuration: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioSegmentationConfigurationSchema: Schema<AudioSegmentationConfiguration> =
  s.object<AudioSegmentationConfiguration>(
    {
      fixedLengthDuration: s.int(),
    },
    { additionalProperties: s.json() },
  );
