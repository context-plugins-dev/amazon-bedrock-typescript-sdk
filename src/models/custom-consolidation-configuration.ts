import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  episodicConsolidationOverrideSchema,
  type EpisodicConsolidationOverride,
} from "./episodic-consolidation-override.js";
import {
  semanticConsolidationOverrideSchema,
  type SemanticConsolidationOverride,
} from "./semantic-consolidation-override.js";
import {
  summaryConsolidationOverrideSchema,
  type SummaryConsolidationOverride,
} from "./summary-consolidation-override.js";
import {
  userPreferenceConsolidationOverrideSchema,
  type UserPreferenceConsolidationOverride,
} from "./user-preference-consolidation-override.js";

/** Exactly one member is set. */
export type CustomConsolidationConfiguration = {
  semanticConsolidationOverride?: SemanticConsolidationOverride;
  summaryConsolidationOverride?: SummaryConsolidationOverride;
  userPreferenceConsolidationOverride?: UserPreferenceConsolidationOverride;
  episodicConsolidationOverride?: EpisodicConsolidationOverride;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customConsolidationConfigurationSchema: Schema<CustomConsolidationConfiguration> =
  s.object<CustomConsolidationConfiguration>(
    {
      semanticConsolidationOverride: s.optional(s.lazy(() => semanticConsolidationOverrideSchema)),
      summaryConsolidationOverride: s.optional(s.lazy(() => summaryConsolidationOverrideSchema)),
      userPreferenceConsolidationOverride: s.optional(
        s.lazy(() => userPreferenceConsolidationOverrideSchema),
      ),
      episodicConsolidationOverride: s.optional(s.lazy(() => episodicConsolidationOverrideSchema)),
    },
    { additionalProperties: s.json() },
  );
