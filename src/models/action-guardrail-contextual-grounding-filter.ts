import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action to take when content fails the contextual grounding evaluation. Supported values
 * include: BLOCK – Block the content and replace it with blocked messaging. NONE – Take no action
 * but return detection information in the trace response.
 */
export const ActionGuardrailContextualGroundingFilter = {
  Block: "BLOCK",
  None: "NONE",
} as const;
export type ActionGuardrailContextualGroundingFilter =
  | (typeof ActionGuardrailContextualGroundingFilter)[keyof typeof ActionGuardrailContextualGroundingFilter]
  | (string & {});

export const actionGuardrailContextualGroundingFilterSchema: EnumSchema<ActionGuardrailContextualGroundingFilter> =
  s.enumOf<ActionGuardrailContextualGroundingFilter>(ActionGuardrailContextualGroundingFilter);
