import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeleteBatchEvaluationResponseSchema,
  type StatusDeleteBatchEvaluationResponse,
} from "./status-delete-batch-evaluation-response.js";

export type DeleteBatchEvaluationResponse = {
  /** The unique identifier of the deleted batch evaluation. */
  batchEvaluationId: string;
  /** The Amazon Resource Name (ARN) of the deleted batch evaluation. */
  batchEvaluationArn: string;
  /** The status of the batch evaluation deletion operation. */
  status: StatusDeleteBatchEvaluationResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteBatchEvaluationResponseSchema: Schema<DeleteBatchEvaluationResponse> =
  s.object<DeleteBatchEvaluationResponse>(
    {
      batchEvaluationId: s.string(),
      batchEvaluationArn: s.string(),
      status: statusDeleteBatchEvaluationResponseSchema,
    },
    { additionalProperties: s.json() },
  );
