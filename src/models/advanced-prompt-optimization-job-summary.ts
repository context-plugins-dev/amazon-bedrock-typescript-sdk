import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobStatusSchema, type JobStatus } from "./job-status.js";

export type AdvancedPromptOptimizationJobSummary = {
  /** The Amazon Resource Name (ARN) of the job. */
  jobArn: string;
  /** The name of the job. */
  jobName: string;
  /** The status of the job. */
  jobStatus: JobStatus;
  /** The time at which the job was created. */
  creationTime: Date;
  /** The time at which the job was last modified. */
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const advancedPromptOptimizationJobSummarySchema: Schema<AdvancedPromptOptimizationJobSummary> =
  s.object<AdvancedPromptOptimizationJobSummary>(
    {
      jobArn: s.string(),
      jobName: s.string(),
      jobStatus: jobStatusSchema,
      creationTime: s.dateTime(),
      lastModifiedTime: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
