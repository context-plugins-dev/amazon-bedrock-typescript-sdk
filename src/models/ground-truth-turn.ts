import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationContentSchema, type EvaluationContent } from "./evaluation-content.js";
import { groundTruthTurnInputSchema, type GroundTruthTurnInput } from "./ground-truth-turn-input.js";

export type GroundTruthTurn = {
  /** Exactly one member is set. */
  input?: GroundTruthTurnInput;
  /** Exactly one member is set. */
  expectedResponse?: EvaluationContent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groundTruthTurnSchema: Schema<GroundTruthTurn> = s.object<GroundTruthTurn>(
  {
    input: s.optional(s.lazy(() => groundTruthTurnInputSchema)),
    expectedResponse: s.optional(s.lazy(() => evaluationContentSchema)),
  },
  { additionalProperties: s.json() },
);
