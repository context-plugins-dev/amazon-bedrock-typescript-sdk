import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { registryRecordSummarySchema, type RegistryRecordSummary } from "./registry-record-summary.js";

export type SearchRegistryRecordsResponse = {
  /** The list of registry records that match the search query, ordered by relevance. */
  registryRecords: RegistryRecordSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchRegistryRecordsResponseSchema: Schema<SearchRegistryRecordsResponse> =
  s.object<SearchRegistryRecordsResponse>(
    {
      registryRecords: s.array(s.lazy(() => registryRecordSummarySchema)),
    },
    { additionalProperties: s.json() },
  );
