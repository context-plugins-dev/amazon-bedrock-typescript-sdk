import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customExtractionConfigurationSchema,
  type CustomExtractionConfiguration,
} from "./custom-extraction-configuration.js";

/** Exactly one member is set. */
export type ExtractionConfiguration = {
  /** Exactly one member is set. */
  customExtractionConfiguration?: CustomExtractionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extractionConfigurationSchema: Schema<ExtractionConfiguration> =
  s.object<ExtractionConfiguration>(
    {
      customExtractionConfiguration: s.optional(s.lazy(() => customExtractionConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
