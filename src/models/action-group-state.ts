import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the action group is available for the agent to invoke or not when sending an
 * InvokeAgent request.
 */
export const ActionGroupState = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type ActionGroupState = (typeof ActionGroupState)[keyof typeof ActionGroupState] | (string & {});

export const actionGroupStateSchema: EnumSchema<ActionGroupState> =
  s.enumOf<ActionGroupState>(ActionGroupState);
