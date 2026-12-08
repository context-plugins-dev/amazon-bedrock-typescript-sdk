import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the batch inference job. The following statuses are possible: Submitted – This job
 * has been submitted to a queue for validation. Validating – This job is being validated for the
 * requirements described in Format and upload your batch inference data. The criteria include the
 * following: Your IAM service role has access to the Amazon S3 buckets containing your files. Your
 * files are .jsonl files and each individual record is a JSON object in the correct format. Note
 * that validation doesn't check if the modelInput value matches the request body for the model.
 * Your files fulfill the req
 */
export const StatusSubmitted = {
  Submitted: "Submitted",
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
  Stopping: "Stopping",
  Stopped: "Stopped",
  PartiallyCompleted: "PartiallyCompleted",
  Expired: "Expired",
  Validating: "Validating",
  Scheduled: "Scheduled",
} as const;
export type StatusSubmitted = (typeof StatusSubmitted)[keyof typeof StatusSubmitted] | (string & {});

export const statusSubmittedSchema: EnumSchema<StatusSubmitted> = s.enumOf<StatusSubmitted>(StatusSubmitted);
