import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The contextual grounding filter type. */
export const TypeBedrockRuntimeGuardrailContextualGroundingFilter = {
  Grounding: "GROUNDING",
  Relevance: "RELEVANCE",
} as const;
export type TypeBedrockRuntimeGuardrailContextualGroundingFilter =
  | (typeof TypeBedrockRuntimeGuardrailContextualGroundingFilter)[keyof typeof TypeBedrockRuntimeGuardrailContextualGroundingFilter]
  | (string & {});

export const typeBedrockRuntimeGuardrailContextualGroundingFilterSchema: EnumSchema<TypeBedrockRuntimeGuardrailContextualGroundingFilter> =
  s.enumOf<TypeBedrockRuntimeGuardrailContextualGroundingFilter>(
    TypeBedrockRuntimeGuardrailContextualGroundingFilter,
  );
