import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type EvaluatorReference = {
  /**
   * The unique identifier of the evaluator. Can reference builtin evaluators (e.g.,
   * Builtin.Helpfulness) or custom evaluators.
   */
  evaluatorId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluatorReferenceSchema: Schema<EvaluatorReference> = s.object<EvaluatorReference>(
  {
    evaluatorId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
