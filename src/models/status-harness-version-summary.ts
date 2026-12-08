import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of this harness version. */
export const StatusHarnessVersionSummary = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Ready: "READY",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusHarnessVersionSummary =
  | (typeof StatusHarnessVersionSummary)[keyof typeof StatusHarnessVersionSummary]
  | (string & {});

export const statusHarnessVersionSummarySchema: EnumSchema<StatusHarnessVersionSummary> =
  s.enumOf<StatusHarnessVersionSummary>(StatusHarnessVersionSummary);
