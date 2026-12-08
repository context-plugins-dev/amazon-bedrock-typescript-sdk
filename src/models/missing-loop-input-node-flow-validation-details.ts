import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MissingLoopInputNodeFlowValidationDetails = {
  /** The DoWhile loop in a flow that's missing a required LoopInput node. */
  loopNode: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const missingLoopInputNodeFlowValidationDetailsSchema: Schema<MissingLoopInputNodeFlowValidationDetails> =
  s.object<MissingLoopInputNodeFlowValidationDetails>(
    {
      loopNode: s.string(),
    },
    { additionalProperties: s.json() },
  );
