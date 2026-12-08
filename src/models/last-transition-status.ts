import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Always CREATING on this response. Poll GetRetrievalInstruction until this member is neither
 * CREATING nor UPDATING, then read the outcome from it.
 */
export const LastTransitionStatus = {
  Creating: "CREATING",
  Updating: "UPDATING",
  CreateSuccessful: "CREATE_SUCCESSFUL",
  CreateFailed: "CREATE_FAILED",
  UpdateSuccessful: "UPDATE_SUCCESSFUL",
  UpdateFailed: "UPDATE_FAILED",
} as const;
export type LastTransitionStatus =
  | (typeof LastTransitionStatus)[keyof typeof LastTransitionStatus]
  | (string & {});

export const lastTransitionStatusSchema: EnumSchema<LastTransitionStatus> =
  s.enumOf<LastTransitionStatus>(LastTransitionStatus);
