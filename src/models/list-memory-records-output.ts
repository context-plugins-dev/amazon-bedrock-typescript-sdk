import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memoryRecordSummarySchema, type MemoryRecordSummary } from "./memory-record-summary.js";

export type ListMemoryRecordsOutput = {
  /** The list of memory record summaries that match the specified criteria. */
  memoryRecordSummaries: MemoryRecordSummary[];
  /**
   * The token to use in a subsequent request to get the next set of results. This value is null
   * when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMemoryRecordsOutputSchema: Schema<ListMemoryRecordsOutput> =
  s.object<ListMemoryRecordsOutput>(
    {
      memoryRecordSummaries: s.array(s.lazy(() => memoryRecordSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
