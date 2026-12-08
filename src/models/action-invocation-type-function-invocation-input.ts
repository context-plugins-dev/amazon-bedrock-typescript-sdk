import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Contains information about the function to invoke, */
export const ActionInvocationTypeFunctionInvocationInput = {
  Result: "RESULT",
  UserConfirmation: "USER_CONFIRMATION",
  UserConfirmationAndResult: "USER_CONFIRMATION_AND_RESULT",
} as const;
export type ActionInvocationTypeFunctionInvocationInput =
  | (typeof ActionInvocationTypeFunctionInvocationInput)[keyof typeof ActionInvocationTypeFunctionInvocationInput]
  | (string & {});

export const actionInvocationTypeFunctionInvocationInputSchema: EnumSchema<ActionInvocationTypeFunctionInvocationInput> =
  s.enumOf<ActionInvocationTypeFunctionInvocationInput>(ActionInvocationTypeFunctionInvocationInput);
