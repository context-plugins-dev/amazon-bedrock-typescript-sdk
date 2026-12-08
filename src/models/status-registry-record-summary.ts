import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the registry record. */
export const StatusRegistryRecordSummary = {
  Draft: "DRAFT",
  PendingApproval: "PENDING_APPROVAL",
  Approved: "APPROVED",
  Rejected: "REJECTED",
  Deprecated: "DEPRECATED",
} as const;
export type StatusRegistryRecordSummary =
  | (typeof StatusRegistryRecordSummary)[keyof typeof StatusRegistryRecordSummary]
  | (string & {});

export const statusRegistryRecordSummarySchema: EnumSchema<StatusRegistryRecordSummary> =
  s.enumOf<StatusRegistryRecordSummary>(StatusRegistryRecordSummary);
