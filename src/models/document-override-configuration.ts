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
import { splitterConfigurationSchema, type SplitterConfiguration } from "./splitter-configuration.js";

export type DocumentOverrideConfiguration = {
  splitter?: SplitterConfiguration;
  modalityProcessing?: ModalityProcessingConfiguration;
  sensitiveDataConfiguration?: SensitiveDataConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentOverrideConfigurationSchema: Schema<DocumentOverrideConfiguration> =
  s.object<DocumentOverrideConfiguration>(
    {
      splitter: s.optional(s.lazy(() => splitterConfigurationSchema)),
      modalityProcessing: s.optional(s.lazy(() => modalityProcessingConfigurationSchema)),
      sensitiveDataConfiguration: s.optional(s.lazy(() => sensitiveDataConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
