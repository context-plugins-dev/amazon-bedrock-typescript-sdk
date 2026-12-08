import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidLoopBoundaryFlowValidationDetails = {
  /** The name of the connection that violates loop boundary rules. */
  connection: string;
  /** The source node of the connection that violates DoWhile loop boundary rules. */
  source: string;
  /** The target node of the connection that violates DoWhile loop boundary rules. */
  target: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidLoopBoundaryFlowValidationDetailsSchema: Schema<InvalidLoopBoundaryFlowValidationDetails> =
  s.object<InvalidLoopBoundaryFlowValidationDetails>(
    {
      connection: s.string(),
      source: s.string(),
      target: s.string(),
    },
    { additionalProperties: s.json() },
  );
