import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationContentSchema, type EvaluationContent } from "./evaluation-content.js";
import {
  evaluationExpectedTrajectorySchema,
  type EvaluationExpectedTrajectory,
} from "./evaluation-expected-trajectory.js";
import { groundTruthTurnSchema, type GroundTruthTurn } from "./ground-truth-turn.js";

export type InlineGroundTruth = {
  /** Assertions for evaluation, reuses common model EvaluationContentList. */
  assertions?: EvaluationContent[];
  expectedTrajectory?: EvaluationExpectedTrajectory;
  /**
   * A list of per-turn ground truth data, each containing an input prompt and expected response.
   */
  turns?: GroundTruthTurn[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inlineGroundTruthSchema: Schema<InlineGroundTruth> = s.object<InlineGroundTruth>(
  {
    assertions: s.optional(s.array(s.lazy(() => evaluationContentSchema))),
    expectedTrajectory: s.optional(s.lazy(() => evaluationExpectedTrajectorySchema)),
    turns: s.optional(s.array(s.lazy(() => groundTruthTurnSchema))),
  },
  { additionalProperties: s.json() },
);
