import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Contains the user confirmation information about the function that was called. */
export const ConfirmationStateFunctionResult = {
  Confirm: "CONFIRM",
  Deny: "DENY",
} as const;
export type ConfirmationStateFunctionResult =
  | (typeof ConfirmationStateFunctionResult)[keyof typeof ConfirmationStateFunctionResult]
  | (string & {});

export const confirmationStateFunctionResultSchema: EnumSchema<ConfirmationStateFunctionResult> =
  s.enumOf<ConfirmationStateFunctionResult>(ConfirmationStateFunctionResult);
