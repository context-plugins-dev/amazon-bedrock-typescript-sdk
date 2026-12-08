import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type EvaluationTarget = {
  /**
   * The list of specific span IDs to evaluate within the provided traces. Used to target evaluation
   * at individual tool calls or specific operations within the agent's execution flow.
   */
  spanIds?: string[];
  /**
   * The list of trace IDs to evaluate, representing complete request-response interactions. Used to
   * evaluate entire conversation turns or specific agent interactions within a session.
   */
  traceIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationTargetSchema: Schema<EvaluationTarget> = s.object<EvaluationTarget>(
  {
    spanIds: s.optional(s.array(s.string())),
    traceIds: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
