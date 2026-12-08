import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListRegistryRecords = {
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
export type StatusListRegistryRecords =
  | (typeof StatusListRegistryRecords)[keyof typeof StatusListRegistryRecords]
  | (string & {});

export const statusListRegistryRecordsSchema: EnumSchema<StatusListRegistryRecords> =
  s.enumOf<StatusListRegistryRecords>(StatusListRegistryRecords);
