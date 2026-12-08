import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Always UPDATING on this response. Poll GetRetrievalInstruction until this member is neither
 * CREATING nor UPDATING, then read the outcome from it.
 */
export const LastTransitionStatusUpdateRetrievalInstructionResponse = {
  Creating: "CREATING",
  Updating: "UPDATING",
  CreateSuccessful: "CREATE_SUCCESSFUL",
  CreateFailed: "CREATE_FAILED",
  UpdateSuccessful: "UPDATE_SUCCESSFUL",
  UpdateFailed: "UPDATE_FAILED",
} as const;
export type LastTransitionStatusUpdateRetrievalInstructionResponse =
  | (typeof LastTransitionStatusUpdateRetrievalInstructionResponse)[keyof typeof LastTransitionStatusUpdateRetrievalInstructionResponse]
  | (string & {});

export const lastTransitionStatusUpdateRetrievalInstructionResponseSchema: EnumSchema<LastTransitionStatusUpdateRetrievalInstructionResponse> =
  s.enumOf<LastTransitionStatusUpdateRetrievalInstructionResponse>(
    LastTransitionStatusUpdateRetrievalInstructionResponse,
  );
