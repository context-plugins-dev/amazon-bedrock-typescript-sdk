import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSourceTypeSchema, type DataSourceType } from "./data-source-type.js";

export type DatasetsExamplesAddRequest = {
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If you don't specify this field, a value is randomly generated for you. If this token
   * matches a previous request, the service ignores the request, but doesn't return an error. For
   * more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** Exactly one member is set. */
  source: DataSourceType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasetsExamplesAddRequestSchema: Schema<DatasetsExamplesAddRequest> =
  s.object<DatasetsExamplesAddRequest>(
    {
      clientToken: s.optional(s.string()),
      source: dataSourceTypeSchema,
    },
    { additionalProperties: s.json() },
  );
