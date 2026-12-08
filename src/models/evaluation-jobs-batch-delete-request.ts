import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluationJobsBatchDeleteRequest = {
  /** A list of one or more evaluation job Amazon Resource Names (ARNs) you want to delete. */
  jobIdentifiers: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationJobsBatchDeleteRequestSchema: Schema<EvaluationJobsBatchDeleteRequest> =
  s.object<EvaluationJobsBatchDeleteRequest>(
    {
      jobIdentifiers: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
