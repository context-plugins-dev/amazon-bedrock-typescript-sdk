import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Controls the API operations or functions to invoke based on the user confirmation. */
export const ConfirmationState = {
  Confirm: "CONFIRM",
  Deny: "DENY",
} as const;
export type ConfirmationState = (typeof ConfirmationState)[keyof typeof ConfirmationState] | (string & {});

export const confirmationStateSchema: EnumSchema<ConfirmationState> =
  s.enumOf<ConfirmationState>(ConfirmationState);
