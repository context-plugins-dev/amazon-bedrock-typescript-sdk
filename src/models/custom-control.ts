import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * To return the action group invocation results directly in the InvokeAgent response, specify
 * RETURN_CONTROL.
 */
export const CustomControl = {
  ReturnControl: "RETURN_CONTROL",
} as const;
export type CustomControl = (typeof CustomControl)[keyof typeof CustomControl] | (string & {});

export const customControlSchema: EnumSchema<CustomControl> = s.enumOf<CustomControl>(CustomControl);
