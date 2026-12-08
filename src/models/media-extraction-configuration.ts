import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  audioExtractionConfigurationSchema,
  type AudioExtractionConfiguration,
} from "./audio-extraction-configuration.js";
import {
  imageExtractionConfigurationSchema,
  type ImageExtractionConfiguration,
} from "./image-extraction-configuration.js";
import {
  videoExtractionConfigurationSchema,
  type VideoExtractionConfiguration,
} from "./video-extraction-configuration.js";

export type MediaExtractionConfiguration = {
  imageExtractionConfiguration?: ImageExtractionConfiguration;
  audioExtractionConfiguration?: AudioExtractionConfiguration;
  videoExtractionConfiguration?: VideoExtractionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaExtractionConfigurationSchema: Schema<MediaExtractionConfiguration> =
  s.object<MediaExtractionConfiguration>(
    {
      imageExtractionConfiguration: s.optional(s.lazy(() => imageExtractionConfigurationSchema)),
      audioExtractionConfiguration: s.optional(s.lazy(() => audioExtractionConfigurationSchema)),
      videoExtractionConfiguration: s.optional(s.lazy(() => videoExtractionConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
