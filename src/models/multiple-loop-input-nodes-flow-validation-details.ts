import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MultipleLoopInputNodesFlowValidationDetails = {
  /** The DoWhile loop in a flow that contains multiple LoopInput nodes. */
  loopNode: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multipleLoopInputNodesFlowValidationDetailsSchema: Schema<MultipleLoopInputNodesFlowValidationDetails> =
  s.object<MultipleLoopInputNodesFlowValidationDetails>(
    {
      loopNode: s.string(),
    },
    { additionalProperties: s.json() },
  );
