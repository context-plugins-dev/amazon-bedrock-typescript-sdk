import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the browser deletion. */
export const StatusDeleteBrowserResponse = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Ready: "READY",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
  Deleted: "DELETED",
} as const;
export type StatusDeleteBrowserResponse =
  | (typeof StatusDeleteBrowserResponse)[keyof typeof StatusDeleteBrowserResponse]
  | (string & {});

export const statusDeleteBrowserResponseSchema: EnumSchema<StatusDeleteBrowserResponse> =
  s.enumOf<StatusDeleteBrowserResponse>(StatusDeleteBrowserResponse);
