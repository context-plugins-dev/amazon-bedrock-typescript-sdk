import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invocationLogsConfigSchema, type InvocationLogsConfig } from "./invocation-logs-config.js";

export type TrainingDataConfig = {
  /** The S3 URI where the training data is stored. */
  s3Uri?: string;
  invocationLogsConfig?: InvocationLogsConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trainingDataConfigSchema: Schema<TrainingDataConfig> = s.object<TrainingDataConfig>(
  {
    s3Uri: s.optional(s.string()),
    invocationLogsConfig: s.optional(s.lazy(() => invocationLogsConfigSchema)),
  },
  { additionalProperties: s.json() },
);
