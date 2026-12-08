import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MissingLoopControllerNodeFlowValidationDetails = {
  /** The DoWhile loop in a flow that's missing a required LoopController node. */
  loopNode: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const missingLoopControllerNodeFlowValidationDetailsSchema: Schema<MissingLoopControllerNodeFlowValidationDetails> =
  s.object<MissingLoopControllerNodeFlowValidationDetails>(
    {
      loopNode: s.string(),
    },
    { additionalProperties: s.json() },
  );
