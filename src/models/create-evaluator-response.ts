import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusCreateEvaluatorResponseSchema,
  type StatusCreateEvaluatorResponse,
} from "./status-create-evaluator-response.js";

export type CreateEvaluatorResponse = {
  /** The Amazon Resource Name (ARN) of the created evaluator. */
  evaluatorArn: string;
  /** The unique identifier of the created evaluator. */
  evaluatorId: string;
  /** The timestamp when the evaluator was created. */
  createdAt: string;
  /** The status of the evaluator creation operation. */
  status: StatusCreateEvaluatorResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createEvaluatorResponseSchema: Schema<CreateEvaluatorResponse> =
  s.object<CreateEvaluatorResponse>(
    {
      evaluatorArn: s.string(),
      evaluatorId: s.string(),
      createdAt: s.string(),
      status: statusCreateEvaluatorResponseSchema,
    },
    { additionalProperties: s.json() },
  );
