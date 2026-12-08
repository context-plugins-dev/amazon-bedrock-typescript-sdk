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
import { operatorSchema, type Operator } from "./operator.js";

export type MemoryMetadataFilterExpression = {
  /** Exactly one member is set. */
  left: MemoryRecordLeftExpression;
  /**
   * The relationship between the metadata key and value to match when applying the metadata filter.
   */
  operator: Operator;
  /** Exactly one member is set. */
  right?: MemoryRecordRightExpression;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoryMetadataFilterExpressionSchema: Schema<MemoryMetadataFilterExpression> =
  s.object<MemoryMetadataFilterExpression>(
    {
      left: memoryRecordLeftExpressionSchema,
      operator: operatorSchema,
      right: s.optional(s.lazy(() => memoryRecordRightExpressionSchema)),
    },
    { additionalProperties: s.json() },
  );
