import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The target status for the registry record. */
export const StatusRegistriesRecordsStatusRequest = {
  Draft: "DRAFT",
  PendingApproval: "PENDING_APPROVAL",
  Approved: "APPROVED",
  Rejected: "REJECTED",
  Deprecated: "DEPRECATED",
  Creating: "CREATING",
  Updating: "UPDATING",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
} as const;
export type StatusRegistriesRecordsStatusRequest =
  | (typeof StatusRegistriesRecordsStatusRequest)[keyof typeof StatusRegistriesRecordsStatusRequest]
  | (string & {});

export const statusRegistriesRecordsStatusRequestSchema: EnumSchema<StatusRegistriesRecordsStatusRequest> =
  s.enumOf<StatusRegistriesRecordsStatusRequest>(StatusRegistriesRecordsStatusRequest);
