import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the action to take when harmful content is detected. Supported values include: BLOCK –
 * Block the content and replace it with blocked messaging. NONE – Take no action but return
 * detection information in the trace response.
 */
export const InputActionGuardrailContentFilterConfig = {
  Block: "BLOCK",
  None: "NONE",
} as const;
export type InputActionGuardrailContentFilterConfig =
  | (typeof InputActionGuardrailContentFilterConfig)[keyof typeof InputActionGuardrailContentFilterConfig]
  | (string & {});

export const inputActionGuardrailContentFilterConfigSchema: EnumSchema<InputActionGuardrailContentFilterConfig> =
  s.enumOf<InputActionGuardrailContentFilterConfig>(InputActionGuardrailContentFilterConfig);
