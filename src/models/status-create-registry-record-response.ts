import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the registry record. Set to CREATING while the asynchronous workflow is in
 * progress.
 */
export const StatusCreateRegistryRecordResponse = {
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
export type StatusCreateRegistryRecordResponse =
  | (typeof StatusCreateRegistryRecordResponse)[keyof typeof StatusCreateRegistryRecordResponse]
  | (string & {});

export const statusCreateRegistryRecordResponseSchema: EnumSchema<StatusCreateRegistryRecordResponse> =
  s.enumOf<StatusCreateRegistryRecordResponse>(StatusCreateRegistryRecordResponse);
