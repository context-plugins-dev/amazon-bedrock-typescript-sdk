import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ingestionJobStatisticsSchema, type IngestionJobStatistics } from "./ingestion-job-statistics.js";
import {
  statusAmazonBedrockIngestionjobsApiSchema,
  type StatusAmazonBedrockIngestionjobsApi,
} from "./status-amazon-bedrock-ingestionjobs-api.js";

export type IngestionJobSummary = {
  /** The unique identifier of the knowledge base for the data ingestion job. */
  knowledgeBaseId: string;
  /** The unique identifier of the data source for the data ingestion job. */
  dataSourceId: string;
  /** The unique identifier of the data ingestion job. */
  ingestionJobId: string;
  /** The description of the data ingestion job. */
  description?: string;
  /** The status of the data ingestion job. */
  status: StatusAmazonBedrockIngestionjobsApi;
  /** The time the data ingestion job started. */
  startedAt: Date;
  /** The time the data ingestion job was last updated. */
  updatedAt: Date;
  /**
   * The time at which all text content in the data ingestion job finished extraction and became
   * available to query. This time isn't returned until text extraction is complete for all the
   * documents in the job.
   */
  textReadyAt?: Date;
  statistics?: IngestionJobStatistics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ingestionJobSummarySchema: Schema<IngestionJobSummary> = s.object<IngestionJobSummary>(
  {
    knowledgeBaseId: s.string(),
    dataSourceId: s.string(),
    ingestionJobId: s.string(),
    description: s.optional(s.string()),
    status: statusAmazonBedrockIngestionjobsApiSchema,
    startedAt: s.dateTime(),
    updatedAt: s.dateTime(),
    textReadyAt: s.optional(s.dateTime()),
    statistics: s.optional(s.lazy(() => ingestionJobStatisticsSchema)),
  },
  { additionalProperties: s.json() },
);
