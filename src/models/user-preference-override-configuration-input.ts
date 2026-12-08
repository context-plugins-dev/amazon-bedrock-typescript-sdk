import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  userPreferenceOverrideConsolidationConfigurationInputSchema,
  type UserPreferenceOverrideConsolidationConfigurationInput,
} from "./user-preference-override-consolidation-configuration-input.js";
import {
  userPreferenceOverrideExtractionConfigurationInputSchema,
  type UserPreferenceOverrideExtractionConfigurationInput,
} from "./user-preference-override-extraction-configuration-input.js";

export type UserPreferenceOverrideConfigurationInput = {
  extraction?: UserPreferenceOverrideExtractionConfigurationInput;
  consolidation?: UserPreferenceOverrideConsolidationConfigurationInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userPreferenceOverrideConfigurationInputSchema: Schema<UserPreferenceOverrideConfigurationInput> =
  s.object<UserPreferenceOverrideConfigurationInput>(
    {
      extraction: s.optional(s.lazy(() => userPreferenceOverrideExtractionConfigurationInputSchema)),
      consolidation: s.optional(s.lazy(() => userPreferenceOverrideConsolidationConfigurationInputSchema)),
    },
    { additionalProperties: s.json() },
  );
