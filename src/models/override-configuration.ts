import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  audioOverrideConfigurationSchema,
  type AudioOverrideConfiguration,
} from "./audio-override-configuration.js";
import {
  documentOverrideConfigurationSchema,
  type DocumentOverrideConfiguration,
} from "./document-override-configuration.js";
import {
  imageOverrideConfigurationSchema,
  type ImageOverrideConfiguration,
} from "./image-override-configuration.js";
import {
  modalityRoutingConfigurationSchema,
  type ModalityRoutingConfiguration,
} from "./modality-routing-configuration.js";
import {
  videoOverrideConfigurationSchema,
  type VideoOverrideConfiguration,
} from "./video-override-configuration.js";

export type OverrideConfiguration = {
  document?: DocumentOverrideConfiguration;
  image?: ImageOverrideConfiguration;
  video?: VideoOverrideConfiguration;
  audio?: AudioOverrideConfiguration;
  modalityRouting?: ModalityRoutingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const overrideConfigurationSchema: Schema<OverrideConfiguration> = s.object<OverrideConfiguration>(
  {
    document: s.optional(s.lazy(() => documentOverrideConfigurationSchema)),
    image: s.optional(s.lazy(() => imageOverrideConfigurationSchema)),
    video: s.optional(s.lazy(() => videoOverrideConfigurationSchema)),
    audio: s.optional(s.lazy(() => audioOverrideConfigurationSchema)),
    modalityRouting: s.optional(s.lazy(() => modalityRoutingConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
