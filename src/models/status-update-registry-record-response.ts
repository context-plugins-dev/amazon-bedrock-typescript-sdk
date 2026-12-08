import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the updated registry record. Possible values include CREATING, DRAFT,
 * APPROVED, PENDING_APPROVAL, REJECTED, DEPRECATED, UPDATING, CREATE_FAILED, and UPDATE_FAILED.
 */
export const StatusUpdateRegistryRecordResponse = {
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
export type StatusUpdateRegistryRecordResponse =
  | (typeof StatusUpdateRegistryRecordResponse)[keyof typeof StatusUpdateRegistryRecordResponse]
  | (string & {});

export const statusUpdateRegistryRecordResponseSchema: EnumSchema<StatusUpdateRegistryRecordResponse> =
  s.enumOf<StatusUpdateRegistryRecordResponse>(StatusUpdateRegistryRecordResponse);
