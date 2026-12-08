import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ingestionJobStatisticsSchema, type IngestionJobStatistics } from "./ingestion-job-statistics.js";
import {
  statusAmazonBedrockIngestionjobsApiSchema,
  type StatusAmazonBedrockIngestionjobsApi,
} from "./status-amazon-bedrock-ingestionjobs-api.js";

export type IngestionJob = {
  /** The unique identifier of the knowledge for the data ingestion job. */
  knowledgeBaseId: string;
  /** The unique identifier of the data source for the data ingestion job. */
  dataSourceId: string;
  /** The unique identifier of the data ingestion job. */
  ingestionJobId: string;
  /** The description of the data ingestion job. */
  description?: string;
  /** The status of the data ingestion job. */
  status: StatusAmazonBedrockIngestionjobsApi;
  statistics?: IngestionJobStatistics;
  /** A list of reasons that the data ingestion job failed. */
  failureReasons?: string[];
  /**
   * The time the data ingestion job started. If you stop a data ingestion job, the startedAt time
   * is the time the job was started before the job was stopped.
   */
  startedAt: Date;
  /**
   * The time the data ingestion job was last updated. If you stop a data ingestion job, the
   * updatedAt time is the time the job was stopped.
   */
  updatedAt: Date;
  /**
   * The time at which all text content in the data ingestion job finished extraction and became
   * available to query. This time isn't returned until text extraction is complete for all the
   * documents in the job.
   */
  textReadyAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ingestionJobSchema: Schema<IngestionJob> = s.object<IngestionJob>(
  {
    knowledgeBaseId: s.string(),
    dataSourceId: s.string(),
    ingestionJobId: s.string(),
    description: s.optional(s.string()),
    status: statusAmazonBedrockIngestionjobsApiSchema,
    statistics: s.optional(s.lazy(() => ingestionJobStatisticsSchema)),
    failureReasons: s.optional(s.array(s.string())),
    startedAt: s.dateTime(),
    updatedAt: s.dateTime(),
    textReadyAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
