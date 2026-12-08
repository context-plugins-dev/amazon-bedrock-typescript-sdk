import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSourceTypeSchema, type DataSourceType } from "./data-source-type.js";
import {
  schemaTypeDatasetsRequestSchema,
  type SchemaTypeDatasetsRequest,
} from "./schema-type-datasets-request.js";

export type DatasetsRequest = {
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If you don't specify this field, a value is randomly generated for you. If this token
   * matches a previous request, the service ignores the request, but doesn't return an error. For
   * more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * Human-readable name for the dataset. Must be unique within the account. Immutable after
   * creation.
   */
  datasetName: string;
  /** A description of the dataset. */
  description?: string;
  /** Exactly one member is set. */
  source: DataSourceType;
  /** Versioned schema type governing the structure of examples. Immutable after creation. */
  schemaType: SchemaTypeDatasetsRequest;
  /** Optional KMS key ARN for server-side encryption on service Amazon S3 writes. */
  kmsKeyArn?: string;
  /** A map of tag keys and values to assign to the dataset. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasetsRequestSchema: Schema<DatasetsRequest> = s.object<DatasetsRequest>(
  {
    clientToken: s.optional(s.string()),
    datasetName: s.string(),
    description: s.optional(s.string()),
    source: dataSourceTypeSchema,
    schemaType: schemaTypeDatasetsRequestSchema,
    kmsKeyArn: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
