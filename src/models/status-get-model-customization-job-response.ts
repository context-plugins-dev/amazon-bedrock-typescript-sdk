import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the job. A successful job transitions from in-progress to completed when the output
 * model is ready to use. If the job failed, the failure message contains information about why the
 * job failed.
 */
export const StatusGetModelCustomizationJobResponse = {
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
  Stopping: "Stopping",
  Stopped: "Stopped",
} as const;
export type StatusGetModelCustomizationJobResponse =
  | (typeof StatusGetModelCustomizationJobResponse)[keyof typeof StatusGetModelCustomizationJobResponse]
  | (string & {});

export const statusGetModelCustomizationJobResponseSchema: EnumSchema<StatusGetModelCustomizationJobResponse> =
  s.enumOf<StatusGetModelCustomizationJobResponse>(StatusGetModelCustomizationJobResponse);
