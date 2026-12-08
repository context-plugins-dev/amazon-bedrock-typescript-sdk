import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contextSchema, type Context } from "./context.js";
import { evaluationContentSchema, type EvaluationContent } from "./evaluation-content.js";
import {
  evaluationExpectedTrajectorySchema,
  type EvaluationExpectedTrajectory,
} from "./evaluation-expected-trajectory.js";

export type EvaluationReferenceInput = {
  /** Exactly one member is set. */
  context: Context;
  /** Exactly one member is set. */
  expectedResponse?: EvaluationContent;
  /**
   * A list of assertion statements for session-level evaluation. Each assertion describes an
   * expected behavior or outcome the agent should demonstrate during the session.
   */
  assertions?: EvaluationContent[];
  expectedTrajectory?: EvaluationExpectedTrajectory;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationReferenceInputSchema: Schema<EvaluationReferenceInput> =
  s.object<EvaluationReferenceInput>(
    {
      context: contextSchema,
      expectedResponse: s.optional(s.lazy(() => evaluationContentSchema)),
      assertions: s.optional(s.array(s.lazy(() => evaluationContentSchema))),
      expectedTrajectory: s.optional(s.lazy(() => evaluationExpectedTrajectorySchema)),
    },
    { additionalProperties: s.json() },
  );
