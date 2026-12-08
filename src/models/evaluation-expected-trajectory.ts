import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluationExpectedTrajectory = {
  /** The list of tool names representing the expected tool call sequence. */
  toolNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationExpectedTrajectorySchema: Schema<EvaluationExpectedTrajectory> =
  s.object<EvaluationExpectedTrajectory>(
    {
      toolNames: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
