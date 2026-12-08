import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the data ingestion job. */
export const StatusAmazonBedrockIngestionjobsApi = {
  Starting: "STARTING",
  InProgress: "IN_PROGRESS",
  Complete: "COMPLETE",
  Failed: "FAILED",
  Stopping: "STOPPING",
  Stopped: "STOPPED",
} as const;
export type StatusAmazonBedrockIngestionjobsApi =
  | (typeof StatusAmazonBedrockIngestionjobsApi)[keyof typeof StatusAmazonBedrockIngestionjobsApi]
  | (string & {});

export const statusAmazonBedrockIngestionjobsApiSchema: EnumSchema<StatusAmazonBedrockIngestionjobsApi> =
  s.enumOf<StatusAmazonBedrockIngestionjobsApi>(StatusAmazonBedrockIngestionjobsApi);
