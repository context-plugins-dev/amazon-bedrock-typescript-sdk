import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the action to take when content fails the contextual grounding evaluation. Supported
 * values include: BLOCK – Block the content and replace it with blocked messaging. NONE – Take no
 * action but return detection information in the trace response.
 */
export const ActionGuardrailContextualGroundingFilterConfig = {
  Block: "BLOCK",
  None: "NONE",
} as const;
export type ActionGuardrailContextualGroundingFilterConfig =
  | (typeof ActionGuardrailContextualGroundingFilterConfig)[keyof typeof ActionGuardrailContextualGroundingFilterConfig]
  | (string & {});

export const actionGuardrailContextualGroundingFilterConfigSchema: EnumSchema<ActionGuardrailContextualGroundingFilterConfig> =
  s.enumOf<ActionGuardrailContextualGroundingFilterConfig>(ActionGuardrailContextualGroundingFilterConfig);
