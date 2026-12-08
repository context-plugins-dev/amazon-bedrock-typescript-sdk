import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the browser sessions to list. Valid values include ACTIVE, STOPPING, and STOPPED.
 * If not specified, sessions with any status are returned.
 */
export const StatusBrowsersSessionsListRequest = {
  Ready: "READY",
  Terminated: "TERMINATED",
} as const;
export type StatusBrowsersSessionsListRequest =
  | (typeof StatusBrowsersSessionsListRequest)[keyof typeof StatusBrowsersSessionsListRequest]
  | (string & {});

export const statusBrowsersSessionsListRequestSchema: EnumSchema<StatusBrowsersSessionsListRequest> =
  s.enumOf<StatusBrowsersSessionsListRequest>(StatusBrowsersSessionsListRequest);
