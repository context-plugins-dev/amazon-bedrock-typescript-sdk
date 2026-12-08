import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the evaluator creation operation. */
export const StatusCreateEvaluatorResponse = {
  Active: "ACTIVE",
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Deleting: "DELETING",
} as const;
export type StatusCreateEvaluatorResponse =
  | (typeof StatusCreateEvaluatorResponse)[keyof typeof StatusCreateEvaluatorResponse]
  | (string & {});

export const statusCreateEvaluatorResponseSchema: EnumSchema<StatusCreateEvaluatorResponse> =
  s.enumOf<StatusCreateEvaluatorResponse>(StatusCreateEvaluatorResponse);
