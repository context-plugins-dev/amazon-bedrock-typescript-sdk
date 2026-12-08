import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The filter type details for the guardrails contextual grounding filter. */
export const TypeGuardrailContextualGroundingFilter = {
  Grounding: "GROUNDING",
  Relevance: "RELEVANCE",
} as const;
export type TypeGuardrailContextualGroundingFilter =
  | (typeof TypeGuardrailContextualGroundingFilter)[keyof typeof TypeGuardrailContextualGroundingFilter]
  | (string & {});

export const typeGuardrailContextualGroundingFilterSchema: EnumSchema<TypeGuardrailContextualGroundingFilter> =
  s.enumOf<TypeGuardrailContextualGroundingFilter>(TypeGuardrailContextualGroundingFilter);
