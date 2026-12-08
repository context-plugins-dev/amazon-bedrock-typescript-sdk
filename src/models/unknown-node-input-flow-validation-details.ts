import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnknownNodeInputFlowValidationDetails = {
  /** The name of the unknown input. */
  node: string;
  /** The name of the node with the unknown input. */
  input: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unknownNodeInputFlowValidationDetailsSchema: Schema<UnknownNodeInputFlowValidationDetails> =
  s.object<UnknownNodeInputFlowValidationDetails>(
    {
      node: s.string(),
      input: s.string(),
    },
    { additionalProperties: s.json() },
  );
