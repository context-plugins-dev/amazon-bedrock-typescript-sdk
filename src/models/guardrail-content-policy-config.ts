import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailContentFilterConfigSchema,
  type GuardrailContentFilterConfig,
} from "./guardrail-content-filter-config.js";
import {
  guardrailContentFiltersTierConfigSchema,
  type GuardrailContentFiltersTierConfig,
} from "./guardrail-content-filters-tier-config.js";

export type GuardrailContentPolicyConfig = {
  /**
   * Contains the type of the content filter and how strongly it should apply to prompts and model
   * responses.
   */
  filtersConfig: GuardrailContentFilterConfig[];
  tierConfig?: GuardrailContentFiltersTierConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailContentPolicyConfigSchema: Schema<GuardrailContentPolicyConfig> =
  s.object<GuardrailContentPolicyConfig>(
    {
      filtersConfig: s.array(s.lazy(() => guardrailContentFilterConfigSchema)),
      tierConfig: s.optional(s.lazy(() => guardrailContentFiltersTierConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
