import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MultipleLoopControllerNodesFlowValidationDetails = {
  /** The DoWhile loop in a flow that contains multiple LoopController nodes. */
  loopNode: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multipleLoopControllerNodesFlowValidationDetailsSchema: Schema<MultipleLoopControllerNodesFlowValidationDetails> =
  s.object<MultipleLoopControllerNodesFlowValidationDetails>(
    {
      loopNode: s.string(),
    },
    { additionalProperties: s.json() },
  );
