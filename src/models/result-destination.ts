import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The destination where evaluation results are written. Valid values: DEDICATED_LOG_GROUP (default)
 * – Writes results to a dedicated result log group. SOURCE_LOG_GROUP – Writes results back to the
 * log group that the agent traces were read from. If you use this value, don't specify
 * logGroupName.
 */
export const ResultDestination = {
  DedicatedLogGroup: "DEDICATED_LOG_GROUP",
  SourceLogGroup: "SOURCE_LOG_GROUP",
} as const;
export type ResultDestination = (typeof ResultDestination)[keyof typeof ResultDestination] | (string & {});

export const resultDestinationSchema: EnumSchema<ResultDestination> =
  s.enumOf<ResultDestination>(ResultDestination);
