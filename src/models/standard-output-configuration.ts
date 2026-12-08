import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  audioStandardOutputConfigurationSchema,
  type AudioStandardOutputConfiguration,
} from "./audio-standard-output-configuration.js";
import {
  documentStandardOutputConfigurationSchema,
  type DocumentStandardOutputConfiguration,
} from "./document-standard-output-configuration.js";
import {
  imageStandardOutputConfigurationSchema,
  type ImageStandardOutputConfiguration,
} from "./image-standard-output-configuration.js";
import {
  videoStandardOutputConfigurationSchema,
  type VideoStandardOutputConfiguration,
} from "./video-standard-output-configuration.js";

export type StandardOutputConfiguration = {
  document?: DocumentStandardOutputConfiguration;
  image?: ImageStandardOutputConfiguration;
  video?: VideoStandardOutputConfiguration;
  audio?: AudioStandardOutputConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const standardOutputConfigurationSchema: Schema<StandardOutputConfiguration> =
  s.object<StandardOutputConfiguration>(
    {
      document: s.optional(s.lazy(() => documentStandardOutputConfigurationSchema)),
      image: s.optional(s.lazy(() => imageStandardOutputConfigurationSchema)),
      video: s.optional(s.lazy(() => videoStandardOutputConfigurationSchema)),
      audio: s.optional(s.lazy(() => audioStandardOutputConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
