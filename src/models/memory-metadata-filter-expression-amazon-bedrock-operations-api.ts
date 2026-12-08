import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  memoryRecordLeftExpressionSchema,
  type MemoryRecordLeftExpression,
} from "./memory-record-left-expression.js";
import {
  memoryRecordRightExpressionSchema,
  type MemoryRecordRightExpression,
} from "./memory-record-right-expression.js";
import {
  operatorMemoryMetadataFilterExpressionSchema,
  type OperatorMemoryMetadataFilterExpression,
} from "./operator-memory-metadata-filter-expression.js";

export type MemoryMetadataFilterExpressionAmazonBedrockOperationsApi = {
  /** Exactly one member is set. */
  left: MemoryRecordLeftExpression;
  /**
   * The relationship between the metadata key and value to match when applying the metadata filter.
   */
  operator: OperatorMemoryMetadataFilterExpression;
  /** Exactly one member is set. */
  right?: MemoryRecordRightExpression;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoryMetadataFilterExpressionAmazonBedrockOperationsApiSchema: Schema<MemoryMetadataFilterExpressionAmazonBedrockOperationsApi> =
  s.object<MemoryMetadataFilterExpressionAmazonBedrockOperationsApi>(
    {
      left: memoryRecordLeftExpressionSchema,
      operator: operatorMemoryMetadataFilterExpressionSchema,
      right: s.optional(s.lazy(() => memoryRecordRightExpressionSchema)),
    },
    { additionalProperties: s.json() },
  );
