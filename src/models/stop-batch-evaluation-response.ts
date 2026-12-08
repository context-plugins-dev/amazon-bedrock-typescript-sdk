import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusStopBatchEvaluationResponseSchema,
  type StatusStopBatchEvaluationResponse,
} from "./status-stop-batch-evaluation-response.js";

export type StopBatchEvaluationResponse = {
  /** The unique identifier of the stopped batch evaluation. */
  batchEvaluationId: string;
  /** The Amazon Resource Name (ARN) of the stopped batch evaluation. */
  batchEvaluationArn: string;
  /** The status of the batch evaluation after the stop request. */
  status: StatusStopBatchEvaluationResponse;
  /** The description of the batch evaluation. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopBatchEvaluationResponseSchema: Schema<StopBatchEvaluationResponse> =
  s.object<StopBatchEvaluationResponse>(
    {
      batchEvaluationId: s.string(),
      batchEvaluationArn: s.string(),
      status: statusStopBatchEvaluationResponseSchema,
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
