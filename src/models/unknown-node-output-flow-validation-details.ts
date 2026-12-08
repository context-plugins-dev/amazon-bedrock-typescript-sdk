import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnknownNodeOutputFlowValidationDetails = {
  /** The name of the node with the unknown output. */
  node: string;
  /** The name of the unknown output. */
  output: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unknownNodeOutputFlowValidationDetailsSchema: Schema<UnknownNodeOutputFlowValidationDetails> =
  s.object<UnknownNodeOutputFlowValidationDetails>(
    {
      node: s.string(),
      output: s.string(),
    },
    { additionalProperties: s.json() },
  );
