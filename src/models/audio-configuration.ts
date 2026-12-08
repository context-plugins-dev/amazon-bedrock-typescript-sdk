import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  audioSegmentationConfigurationSchema,
  type AudioSegmentationConfiguration,
} from "./audio-segmentation-configuration.js";

export type AudioConfiguration = {
  segmentationConfiguration: AudioSegmentationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioConfigurationSchema: Schema<AudioConfiguration> = s.object<AudioConfiguration>(
  {
    segmentationConfiguration: audioSegmentationConfigurationSchema,
  },
  { additionalProperties: s.json() },
);
