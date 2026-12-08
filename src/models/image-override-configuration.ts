import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modalityProcessingConfigurationSchema,
  type ModalityProcessingConfiguration,
} from "./modality-processing-configuration.js";
import {
  sensitiveDataConfigurationSchema,
  type SensitiveDataConfiguration,
} from "./sensitive-data-configuration.js";

export type ImageOverrideConfiguration = {
  modalityProcessing?: ModalityProcessingConfiguration;
  sensitiveDataConfiguration?: SensitiveDataConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageOverrideConfigurationSchema: Schema<ImageOverrideConfiguration> =
  s.object<ImageOverrideConfiguration>(
    {
      modalityProcessing: s.optional(s.lazy(() => modalityProcessingConfigurationSchema)),
      sensitiveDataConfiguration: s.optional(s.lazy(() => sensitiveDataConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
