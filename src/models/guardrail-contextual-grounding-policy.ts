import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailContextualGroundingFilterSchema,
  type GuardrailContextualGroundingFilter,
} from "./guardrail-contextual-grounding-filter.js";
import {
  guardrailContextualGroundingTierSchema,
  type GuardrailContextualGroundingTier,
} from "./guardrail-contextual-grounding-tier.js";

export type GuardrailContextualGroundingPolicy = {
  /** The filter details for the guardrails contextual grounding policy. */
  filters: GuardrailContextualGroundingFilter[];
  tier?: GuardrailContextualGroundingTier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailContextualGroundingPolicySchema: Schema<GuardrailContextualGroundingPolicy> =
  s.object<GuardrailContextualGroundingPolicy>(
    {
      filters: s.array(s.lazy(() => guardrailContextualGroundingFilterSchema)),
      tier: s.optional(s.lazy(() => guardrailContextualGroundingTierSchema)),
    },
    { additionalProperties: s.json() },
  );
