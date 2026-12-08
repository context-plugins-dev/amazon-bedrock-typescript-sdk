import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the registry record. Possible values include CREATING, DRAFT, APPROVED,
 * PENDING_APPROVAL, REJECTED, DEPRECATED, UPDATING, CREATE_FAILED, and UPDATE_FAILED. A record
 * transitions from CREATING to DRAFT, then to PENDING_APPROVAL (via
 * SubmitRegistryRecordForApproval), and finally to APPROVED upon approval.
 */
export const StatusGetRegistryRecordResponse = {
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
export type StatusGetRegistryRecordResponse =
  | (typeof StatusGetRegistryRecordResponse)[keyof typeof StatusGetRegistryRecordResponse]
  | (string & {});

export const statusGetRegistryRecordResponseSchema: EnumSchema<StatusGetRegistryRecordResponse> =
  s.enumOf<StatusGetRegistryRecordResponse>(StatusGetRegistryRecordResponse);
