import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateEvaluationJobResponse = {
  /** The Amazon Resource Name (ARN) of the evaluation job. */
  jobArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createEvaluationJobResponseSchema: Schema<CreateEvaluationJobResponse> =
  s.object<CreateEvaluationJobResponse>(
    {
      jobArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
