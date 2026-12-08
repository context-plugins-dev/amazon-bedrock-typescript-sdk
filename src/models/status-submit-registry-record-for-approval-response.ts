import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The resulting status of the registry record after submission. */
export const StatusSubmitRegistryRecordForApprovalResponse = {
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
export type StatusSubmitRegistryRecordForApprovalResponse =
  | (typeof StatusSubmitRegistryRecordForApprovalResponse)[keyof typeof StatusSubmitRegistryRecordForApprovalResponse]
  | (string & {});

export const statusSubmitRegistryRecordForApprovalResponseSchema: EnumSchema<StatusSubmitRegistryRecordForApprovalResponse> =
  s.enumOf<StatusSubmitRegistryRecordForApprovalResponse>(StatusSubmitRegistryRecordForApprovalResponse);
