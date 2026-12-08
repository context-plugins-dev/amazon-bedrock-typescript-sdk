import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the code interpreter deletion. */
export const StatusDeleteCodeInterpreterResponse = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Ready: "READY",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
  Deleted: "DELETED",
} as const;
export type StatusDeleteCodeInterpreterResponse =
  | (typeof StatusDeleteCodeInterpreterResponse)[keyof typeof StatusDeleteCodeInterpreterResponse]
  | (string & {});

export const statusDeleteCodeInterpreterResponseSchema: EnumSchema<StatusDeleteCodeInterpreterResponse> =
  s.enumOf<StatusDeleteCodeInterpreterResponse>(StatusDeleteCodeInterpreterResponse);
