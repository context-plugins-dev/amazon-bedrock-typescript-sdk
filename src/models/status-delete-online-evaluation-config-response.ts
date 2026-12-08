import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the online evaluation configuration deletion operation. */
export const StatusDeleteOnlineEvaluationConfigResponse = {
  Active: "ACTIVE",
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Deleting: "DELETING",
  Error: "ERROR",
} as const;
export type StatusDeleteOnlineEvaluationConfigResponse =
  | (typeof StatusDeleteOnlineEvaluationConfigResponse)[keyof typeof StatusDeleteOnlineEvaluationConfigResponse]
  | (string & {});

export const statusDeleteOnlineEvaluationConfigResponseSchema: EnumSchema<StatusDeleteOnlineEvaluationConfigResponse> =
  s.enumOf<StatusDeleteOnlineEvaluationConfigResponse>(StatusDeleteOnlineEvaluationConfigResponse);
