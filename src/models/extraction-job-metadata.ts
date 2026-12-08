import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { extractionJobMessagesSchema, type ExtractionJobMessages } from "./extraction-job-messages.js";
import {
  statusExtractionJobMetadataSchema,
  type StatusExtractionJobMetadata,
} from "./status-extraction-job-metadata.js";

export type ExtractionJobMetadata = {
  /** The unique identifier for the extraction job. */
  jobId: string;
  /** Exactly one member is set. */
  messages: ExtractionJobMessages;
  /** The current status of the extraction job. */
  status?: StatusExtractionJobMetadata;
  /** The cause of failure, if the job did not complete successfully. */
  failureReason?: string;
  /** The identifier of the memory strategy for this extraction job. */
  strategyId?: string;
  /** The identifier of the session for this extraction job. */
  sessionId?: string;
  /** The identifier of the actor for this extraction job. */
  actorId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extractionJobMetadataSchema: Schema<ExtractionJobMetadata> = s.object<ExtractionJobMetadata>(
  {
    jobId: s.string(),
    messages: extractionJobMessagesSchema,
    status: s.optional(s.lazy(() => statusExtractionJobMetadataSchema)),
    failureReason: s.optional(s.string()),
    strategyId: s.optional(s.string()),
    sessionId: s.optional(s.string()),
    actorId: s.optional(s.string()),
    _keysMap: {
      jobId: "jobID",
    },
  },
  { additionalProperties: s.json() },
);
