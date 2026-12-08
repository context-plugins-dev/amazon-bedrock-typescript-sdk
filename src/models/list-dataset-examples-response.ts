import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListDatasetExamplesResponse = {
  /** The Amazon Resource Name (ARN) of the dataset. */
  datasetArn: string;
  /** The unique identifier of the dataset. */
  datasetId: string;
  /** The version returned. */
  datasetVersion: string;
  /**
   * Paginated example content. Each element is a JSON object containing at least an exampleId field
   * plus the schema-specific content fields.
   */
  examples: Record<string, unknown>[];
  /** The token for the next page of results, or null if there are no more results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDatasetExamplesResponseSchema: Schema<ListDatasetExamplesResponse> =
  s.object<ListDatasetExamplesResponse>(
    {
      datasetArn: s.string(),
      datasetId: s.string(),
      datasetVersion: s.string(),
      examples: s.array(s.record(s.string(), s.unknown())),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
