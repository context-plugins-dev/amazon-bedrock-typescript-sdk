import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the code interpreter sessions to list. Valid values include ACTIVE, STOPPING, and
 * STOPPED. If not specified, sessions with any status are returned.
 */
export const StatusCodeInterpretersSessionsListRequest = {
  Ready: "READY",
  Terminated: "TERMINATED",
} as const;
export type StatusCodeInterpretersSessionsListRequest =
  | (typeof StatusCodeInterpretersSessionsListRequest)[keyof typeof StatusCodeInterpretersSessionsListRequest]
  | (string & {});

export const statusCodeInterpretersSessionsListRequestSchema: EnumSchema<StatusCodeInterpretersSessionsListRequest> =
  s.enumOf<StatusCodeInterpretersSessionsListRequest>(StatusCodeInterpretersSessionsListRequest);
