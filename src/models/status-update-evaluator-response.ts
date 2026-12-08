import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the evaluator update operation. */
export const StatusUpdateEvaluatorResponse = {
  Active: "ACTIVE",
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Deleting: "DELETING",
} as const;
export type StatusUpdateEvaluatorResponse =
  | (typeof StatusUpdateEvaluatorResponse)[keyof typeof StatusUpdateEvaluatorResponse]
  | (string & {});

export const statusUpdateEvaluatorResponseSchema: EnumSchema<StatusUpdateEvaluatorResponse> =
  s.enumOf<StatusUpdateEvaluatorResponse>(StatusUpdateEvaluatorResponse);
