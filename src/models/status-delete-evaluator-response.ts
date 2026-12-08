import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the evaluator deletion operation. */
export const StatusDeleteEvaluatorResponse = {
  Active: "ACTIVE",
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Deleting: "DELETING",
} as const;
export type StatusDeleteEvaluatorResponse =
  | (typeof StatusDeleteEvaluatorResponse)[keyof typeof StatusDeleteEvaluatorResponse]
  | (string & {});

export const statusDeleteEvaluatorResponseSchema: EnumSchema<StatusDeleteEvaluatorResponse> =
  s.enumOf<StatusDeleteEvaluatorResponse>(StatusDeleteEvaluatorResponse);
