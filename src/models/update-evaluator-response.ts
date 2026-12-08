import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusUpdateEvaluatorResponseSchema,
  type StatusUpdateEvaluatorResponse,
} from "./status-update-evaluator-response.js";

export type UpdateEvaluatorResponse = {
  /** The Amazon Resource Name (ARN) of the updated evaluator. */
  evaluatorArn: string;
  /** The unique identifier of the updated evaluator. */
  evaluatorId: string;
  /** The timestamp when the evaluator was last updated. */
  updatedAt: string;
  /** The status of the evaluator update operation. */
  status: StatusUpdateEvaluatorResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEvaluatorResponseSchema: Schema<UpdateEvaluatorResponse> =
  s.object<UpdateEvaluatorResponse>(
    {
      evaluatorArn: s.string(),
      evaluatorId: s.string(),
      updatedAt: s.string(),
      status: statusUpdateEvaluatorResponseSchema,
    },
    { additionalProperties: s.json() },
  );
