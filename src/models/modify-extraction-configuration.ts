import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customExtractionConfigurationInputSchema,
  type CustomExtractionConfigurationInput,
} from "./custom-extraction-configuration-input.js";

/** Exactly one member is set. */
export type ModifyExtractionConfiguration = {
  /** Exactly one member is set. */
  customExtractionConfiguration?: CustomExtractionConfigurationInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyExtractionConfigurationSchema: Schema<ModifyExtractionConfiguration> =
  s.object<ModifyExtractionConfiguration>(
    {
      customExtractionConfiguration: s.optional(s.lazy(() => customExtractionConfigurationInputSchema)),
    },
    { additionalProperties: s.json() },
  );
