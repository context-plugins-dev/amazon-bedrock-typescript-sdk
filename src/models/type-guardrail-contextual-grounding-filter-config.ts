import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The filter details for the guardrails contextual grounding filter. */
export const TypeGuardrailContextualGroundingFilterConfig = {
  Grounding: "GROUNDING",
  Relevance: "RELEVANCE",
} as const;
export type TypeGuardrailContextualGroundingFilterConfig =
  | (typeof TypeGuardrailContextualGroundingFilterConfig)[keyof typeof TypeGuardrailContextualGroundingFilterConfig]
  | (string & {});

export const typeGuardrailContextualGroundingFilterConfigSchema: EnumSchema<TypeGuardrailContextualGroundingFilterConfig> =
  s.enumOf<TypeGuardrailContextualGroundingFilterConfig>(TypeGuardrailContextualGroundingFilterConfig);
