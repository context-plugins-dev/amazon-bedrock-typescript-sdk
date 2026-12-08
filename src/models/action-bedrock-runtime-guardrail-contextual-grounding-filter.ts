import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action performed by the guardrails contextual grounding filter. */
export const ActionBedrockRuntimeGuardrailContextualGroundingFilter = {
  Blocked: "BLOCKED",
  None: "NONE",
} as const;
export type ActionBedrockRuntimeGuardrailContextualGroundingFilter =
  | (typeof ActionBedrockRuntimeGuardrailContextualGroundingFilter)[keyof typeof ActionBedrockRuntimeGuardrailContextualGroundingFilter]
  | (string & {});

export const actionBedrockRuntimeGuardrailContextualGroundingFilterSchema: EnumSchema<ActionBedrockRuntimeGuardrailContextualGroundingFilter> =
  s.enumOf<ActionBedrockRuntimeGuardrailContextualGroundingFilter>(
    ActionBedrockRuntimeGuardrailContextualGroundingFilter,
  );
