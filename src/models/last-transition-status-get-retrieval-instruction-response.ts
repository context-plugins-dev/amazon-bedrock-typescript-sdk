import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The outcome or in-progress state of the most recent create or update. CREATING or UPDATING means
 * the operation is still running. Independent of status. Always has a value from the create 202
 * onward. On a numbered version this is always CREATE_SUCCESSFUL: a version is created once, from
 * reviewed content, and is immutable.
 */
export const LastTransitionStatusGetRetrievalInstructionResponse = {
  Creating: "CREATING",
  Updating: "UPDATING",
  CreateSuccessful: "CREATE_SUCCESSFUL",
  CreateFailed: "CREATE_FAILED",
  UpdateSuccessful: "UPDATE_SUCCESSFUL",
  UpdateFailed: "UPDATE_FAILED",
} as const;
export type LastTransitionStatusGetRetrievalInstructionResponse =
  | (typeof LastTransitionStatusGetRetrievalInstructionResponse)[keyof typeof LastTransitionStatusGetRetrievalInstructionResponse]
  | (string & {});

export const lastTransitionStatusGetRetrievalInstructionResponseSchema: EnumSchema<LastTransitionStatusGetRetrievalInstructionResponse> =
  s.enumOf<LastTransitionStatusGetRetrievalInstructionResponse>(
    LastTransitionStatusGetRetrievalInstructionResponse,
  );
