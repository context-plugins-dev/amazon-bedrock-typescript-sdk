import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSourceSummarySchema, type DataSourceSummary } from "./data-source-summary.js";

export type ListDataSourcesResponse = {
  /** A list of objects, each of which contains information about a data source. */
  dataSourceSummaries: DataSourceSummary[];
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDataSourcesResponseSchema: Schema<ListDataSourcesResponse> =
  s.object<ListDataSourcesResponse>(
    {
      dataSourceSummaries: s.array(s.lazy(() => dataSourceSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
