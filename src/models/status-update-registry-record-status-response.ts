import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The resulting status of the registry record. */
export const StatusUpdateRegistryRecordStatusResponse = {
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
export type StatusUpdateRegistryRecordStatusResponse =
  | (typeof StatusUpdateRegistryRecordStatusResponse)[keyof typeof StatusUpdateRegistryRecordStatusResponse]
  | (string & {});

export const statusUpdateRegistryRecordStatusResponseSchema: EnumSchema<StatusUpdateRegistryRecordStatusResponse> =
  s.enumOf<StatusUpdateRegistryRecordStatusResponse>(StatusUpdateRegistryRecordStatusResponse);
