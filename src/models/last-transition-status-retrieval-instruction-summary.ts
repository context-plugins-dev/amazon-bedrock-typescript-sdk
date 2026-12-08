import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The outcome or in-progress state of the most recent create or update of the retrieval
 * instruction.
 */
export const LastTransitionStatusRetrievalInstructionSummary = {
  Creating: "CREATING",
  Updating: "UPDATING",
  CreateSuccessful: "CREATE_SUCCESSFUL",
  CreateFailed: "CREATE_FAILED",
  UpdateSuccessful: "UPDATE_SUCCESSFUL",
  UpdateFailed: "UPDATE_FAILED",
} as const;
export type LastTransitionStatusRetrievalInstructionSummary =
  | (typeof LastTransitionStatusRetrievalInstructionSummary)[keyof typeof LastTransitionStatusRetrievalInstructionSummary]
  | (string & {});

export const lastTransitionStatusRetrievalInstructionSummarySchema: EnumSchema<LastTransitionStatusRetrievalInstructionSummary> =
  s.enumOf<LastTransitionStatusRetrievalInstructionSummary>(LastTransitionStatusRetrievalInstructionSummary);
