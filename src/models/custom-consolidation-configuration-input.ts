import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  episodicOverrideConsolidationConfigurationInputSchema,
  type EpisodicOverrideConsolidationConfigurationInput,
} from "./episodic-override-consolidation-configuration-input.js";
import {
  semanticOverrideConsolidationConfigurationInputSchema,
  type SemanticOverrideConsolidationConfigurationInput,
} from "./semantic-override-consolidation-configuration-input.js";
import {
  summaryOverrideConsolidationConfigurationInputSchema,
  type SummaryOverrideConsolidationConfigurationInput,
} from "./summary-override-consolidation-configuration-input.js";
import {
  userPreferenceOverrideConsolidationConfigurationInputSchema,
  type UserPreferenceOverrideConsolidationConfigurationInput,
} from "./user-preference-override-consolidation-configuration-input.js";

/** Exactly one member is set. */
export type CustomConsolidationConfigurationInput = {
  semanticConsolidationOverride?: SemanticOverrideConsolidationConfigurationInput;
  summaryConsolidationOverride?: SummaryOverrideConsolidationConfigurationInput;
  userPreferenceConsolidationOverride?: UserPreferenceOverrideConsolidationConfigurationInput;
  episodicConsolidationOverride?: EpisodicOverrideConsolidationConfigurationInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customConsolidationConfigurationInputSchema: Schema<CustomConsolidationConfigurationInput> =
  s.object<CustomConsolidationConfigurationInput>(
    {
      semanticConsolidationOverride: s.optional(
        s.lazy(() => semanticOverrideConsolidationConfigurationInputSchema),
      ),
      summaryConsolidationOverride: s.optional(
        s.lazy(() => summaryOverrideConsolidationConfigurationInputSchema),
      ),
      userPreferenceConsolidationOverride: s.optional(
        s.lazy(() => userPreferenceOverrideConsolidationConfigurationInputSchema),
      ),
      episodicConsolidationOverride: s.optional(
        s.lazy(() => episodicOverrideConsolidationConfigurationInputSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
