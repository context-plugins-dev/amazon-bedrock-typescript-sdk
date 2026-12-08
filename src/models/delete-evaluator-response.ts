import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeleteEvaluatorResponseSchema,
  type StatusDeleteEvaluatorResponse,
} from "./status-delete-evaluator-response.js";

export type DeleteEvaluatorResponse = {
  /** The Amazon Resource Name (ARN) of the deleted evaluator. */
  evaluatorArn: string;
  /** The unique identifier of the deleted evaluator. */
  evaluatorId: string;
  /** The status of the evaluator deletion operation. */
  status: StatusDeleteEvaluatorResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteEvaluatorResponseSchema: Schema<DeleteEvaluatorResponse> =
  s.object<DeleteEvaluatorResponse>(
    {
      evaluatorArn: s.string(),
      evaluatorId: s.string(),
      status: statusDeleteEvaluatorResponseSchema,
    },
    { additionalProperties: s.json() },
  );
