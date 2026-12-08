import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusExtractionJobFilterInputSchema,
  type StatusExtractionJobFilterInput,
} from "./status-extraction-job-filter-input.js";

export type ExtractionJobFilterInput = {
  /**
   * The memory strategy identifier to filter extraction jobs by. If specified, only extraction jobs
   * with this strategy ID are returned.
   */
  strategyId?: string;
  /**
   * The unique identifier of the session. If specified, only extraction jobs with this session ID
   * are returned.
   */
  sessionId?: string;
  /**
   * The identifier of the actor. If specified, only extraction jobs with this actor ID are
   * returned.
   */
  actorId?: string;
  /**
   * The status of the extraction job. If specified, only extraction jobs with this status are
   * returned.
   */
  status?: StatusExtractionJobFilterInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extractionJobFilterInputSchema: Schema<ExtractionJobFilterInput> =
  s.object<ExtractionJobFilterInput>(
    {
      strategyId: s.optional(s.string()),
      sessionId: s.optional(s.string()),
      actorId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusExtractionJobFilterInputSchema)),
    },
    { additionalProperties: s.json() },
  );
