import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  audioLanguageConfigurationSchema,
  type AudioLanguageConfiguration,
} from "./audio-language-configuration.js";
import {
  modalityProcessingConfigurationSchema,
  type ModalityProcessingConfiguration,
} from "./modality-processing-configuration.js";
import {
  sensitiveDataConfigurationSchema,
  type SensitiveDataConfiguration,
} from "./sensitive-data-configuration.js";

export type AudioOverrideConfiguration = {
  modalityProcessing?: ModalityProcessingConfiguration;
  languageConfiguration?: AudioLanguageConfiguration;
  sensitiveDataConfiguration?: SensitiveDataConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioOverrideConfigurationSchema: Schema<AudioOverrideConfiguration> =
  s.object<AudioOverrideConfiguration>(
    {
      modalityProcessing: s.optional(s.lazy(() => modalityProcessingConfigurationSchema)),
      languageConfiguration: s.optional(s.lazy(() => audioLanguageConfigurationSchema)),
      sensitiveDataConfiguration: s.optional(s.lazy(() => sensitiveDataConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
