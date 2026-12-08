import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Evaluator = {
  /**
   * The unique identifier of the evaluator. Can reference built-in evaluators (e.g.,
   * Builtin.Helpfulness) or custom evaluators.
   */
  evaluatorId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluatorSchema: Schema<Evaluator> = s.object<Evaluator>(
  {
    evaluatorId: s.string(),
  },
  { additionalProperties: s.json() },
);
