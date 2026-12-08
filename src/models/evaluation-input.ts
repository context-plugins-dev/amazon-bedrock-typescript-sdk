import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type EvaluationInput = {
  /**
   * The collection of spans representing agent execution traces within a session. Each span
   * contains detailed information about tool calls, model interactions, and other agent activities
   * that can be evaluated for quality and performance.
   */
  sessionSpans?: Record<string, unknown>[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationInputSchema: Schema<EvaluationInput> = s.object<EvaluationInput>(
  {
    sessionSpans: s.optional(s.array(s.record(s.string(), s.unknown()))),
  },
  { additionalProperties: s.json() },
);
