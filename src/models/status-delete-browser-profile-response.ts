import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the browser profile deletion. */
export const StatusDeleteBrowserProfileResponse = {
  Ready: "READY",
  Deleting: "DELETING",
  Deleted: "DELETED",
  Saving: "SAVING",
} as const;
export type StatusDeleteBrowserProfileResponse =
  | (typeof StatusDeleteBrowserProfileResponse)[keyof typeof StatusDeleteBrowserProfileResponse]
  | (string & {});

export const statusDeleteBrowserProfileResponseSchema: EnumSchema<StatusDeleteBrowserProfileResponse> =
  s.enumOf<StatusDeleteBrowserProfileResponse>(StatusDeleteBrowserProfileResponse);
