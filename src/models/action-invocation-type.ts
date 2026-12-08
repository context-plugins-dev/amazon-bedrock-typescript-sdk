import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Contains information about the API operation to invoke. */
export const ActionInvocationType = {
  Result: "RESULT",
  UserConfirmation: "USER_CONFIRMATION",
  UserConfirmationAndResult: "USER_CONFIRMATION_AND_RESULT",
} as const;
export type ActionInvocationType =
  | (typeof ActionInvocationType)[keyof typeof ActionInvocationType]
  | (string & {});

export const actionInvocationTypeSchema: EnumSchema<ActionInvocationType> =
  s.enumOf<ActionInvocationType>(ActionInvocationType);
