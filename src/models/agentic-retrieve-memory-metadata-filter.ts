import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agenticRetrieveMemoryMetadataFilterLeftSchema,
  type AgenticRetrieveMemoryMetadataFilterLeft,
} from "./agentic-retrieve-memory-metadata-filter-left.js";
import {
  agenticRetrieveMemoryMetadataFilterRightSchema,
  type AgenticRetrieveMemoryMetadataFilterRight,
} from "./agentic-retrieve-memory-metadata-filter-right.js";
import {
  operatorAmazonBedrockOperationsApiSchema,
  type OperatorAmazonBedrockOperationsApi,
} from "./operator-amazon-bedrock-operations-api.js";

export type AgenticRetrieveMemoryMetadataFilter = {
  /** Exactly one member is set. */
  left: AgenticRetrieveMemoryMetadataFilterLeft;
  /** The relationship that the metadata key and value must have for a memory record to match. */
  operator: OperatorAmazonBedrockOperationsApi;
  /** Exactly one member is set. */
  right?: AgenticRetrieveMemoryMetadataFilterRight;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveMemoryMetadataFilterSchema: Schema<AgenticRetrieveMemoryMetadataFilter> =
  s.object<AgenticRetrieveMemoryMetadataFilter>(
    {
      left: agenticRetrieveMemoryMetadataFilterLeftSchema,
      operator: operatorAmazonBedrockOperationsApiSchema,
      right: s.optional(s.lazy(() => agenticRetrieveMemoryMetadataFilterRightSchema)),
    },
    { additionalProperties: s.json() },
  );
