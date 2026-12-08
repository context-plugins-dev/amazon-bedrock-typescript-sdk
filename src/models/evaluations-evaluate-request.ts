import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationInputSchema, type EvaluationInput } from "./evaluation-input.js";
import {
  evaluationReferenceInputSchema,
  type EvaluationReferenceInput,
} from "./evaluation-reference-input.js";
import { evaluationTargetSchema, type EvaluationTarget } from "./evaluation-target.js";

export type EvaluationsEvaluateRequest = {
  /** Exactly one member is set. */
  evaluationInput: EvaluationInput;
  /** Exactly one member is set. */
  evaluationTarget?: EvaluationTarget;
  /**
   * Ground truth data to compare against agent responses during evaluation. Allows to provide
   * expected responses, assertions, and expected tool trajectories at different evaluation levels.
   * Session-level reference inputs apply to the entire conversation, while trace-level reference
   * inputs target specific request-response interactions identified by trace ID.
   */
  evaluationReferenceInputs?: EvaluationReferenceInput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationsEvaluateRequestSchema: Schema<EvaluationsEvaluateRequest> =
  s.object<EvaluationsEvaluateRequest>(
    {
      evaluationInput: evaluationInputSchema,
      evaluationTarget: s.optional(s.lazy(() => evaluationTargetSchema)),
      evaluationReferenceInputs: s.optional(s.array(s.lazy(() => evaluationReferenceInputSchema))),
    },
    { additionalProperties: s.json() },
  );
