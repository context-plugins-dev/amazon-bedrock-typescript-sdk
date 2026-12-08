import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the A/B test deletion operation. */
export const StatusDeleteAbTestResponse = {
  Creating: "CREATING",
  Active: "ACTIVE",
  CreateFailed: "CREATE_FAILED",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
  Failed: "FAILED",
} as const;
export type StatusDeleteAbTestResponse =
  | (typeof StatusDeleteAbTestResponse)[keyof typeof StatusDeleteAbTestResponse]
  | (string & {});

export const statusDeleteAbTestResponseSchema: EnumSchema<StatusDeleteAbTestResponse> =
  s.enumOf<StatusDeleteAbTestResponse>(StatusDeleteAbTestResponse);
