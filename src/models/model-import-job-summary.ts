import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusModelImportJobSummarySchema,
  type StatusModelImportJobSummary,
} from "./status-model-import-job-summary.js";

export type ModelImportJobSummary = {
  /** The Amazon Resource Name (ARN) of the import job. */
  jobArn: string;
  /** The name of the import job. */
  jobName: string;
  /** The status of the imported job. */
  status: StatusModelImportJobSummary;
  /** The time when the import job was last modified. */
  lastModifiedTime?: Date;
  /** The time import job was created. */
  creationTime: Date;
  /** The time when import job ended. */
  endTime?: Date;
  /** The Amazon resource Name (ARN) of the imported model. */
  importedModelArn?: string;
  /** The name of the imported model. */
  importedModelName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelImportJobSummarySchema: Schema<ModelImportJobSummary> = s.object<ModelImportJobSummary>(
  {
    jobArn: s.string(),
    jobName: s.string(),
    status: statusModelImportJobSummarySchema,
    lastModifiedTime: s.optional(s.dateTime()),
    creationTime: s.dateTime(),
    endTime: s.optional(s.dateTime()),
    importedModelArn: s.optional(s.string()),
    importedModelName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
