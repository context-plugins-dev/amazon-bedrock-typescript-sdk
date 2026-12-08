import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailContextualGroundingFilterConfigSchema,
  type GuardrailContextualGroundingFilterConfig,
} from "./guardrail-contextual-grounding-filter-config.js";
import {
  guardrailContextualGroundingTierConfigSchema,
  type GuardrailContextualGroundingTierConfig,
} from "./guardrail-contextual-grounding-tier-config.js";

export type GuardrailContextualGroundingPolicyConfig = {
  /** The filter configuration details for the guardrails contextual grounding policy. */
  filtersConfig: GuardrailContextualGroundingFilterConfig[];
  tierConfig?: GuardrailContextualGroundingTierConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailContextualGroundingPolicyConfigSchema: Schema<GuardrailContextualGroundingPolicyConfig> =
  s.object<GuardrailContextualGroundingPolicyConfig>(
    {
      filtersConfig: s.array(s.lazy(() => guardrailContextualGroundingFilterConfigSchema)),
      tierConfig: s.optional(s.lazy(() => guardrailContextualGroundingTierConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
