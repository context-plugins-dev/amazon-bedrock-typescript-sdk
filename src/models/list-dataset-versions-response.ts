import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datasetVersionSummarySchema, type DatasetVersionSummary } from "./dataset-version-summary.js";

export type ListDatasetVersionsResponse = {
  /** The list of published dataset versions. */
  versions: DatasetVersionSummary[];
  /** The token for the next page of results, or null if there are no more results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDatasetVersionsResponseSchema: Schema<ListDatasetVersionsResponse> =
  s.object<ListDatasetVersionsResponse>(
    {
      versions: s.array(s.lazy(() => datasetVersionSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
