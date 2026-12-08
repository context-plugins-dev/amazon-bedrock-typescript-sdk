import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MissingNodeInputFlowValidationDetails = {
  /** The name of the node missing the required input. */
  node: string;
  /** The name of the missing input. */
  input: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const missingNodeInputFlowValidationDetailsSchema: Schema<MissingNodeInputFlowValidationDetails> =
  s.object<MissingNodeInputFlowValidationDetails>(
    {
      node: s.string(),
      input: s.string(),
    },
    { additionalProperties: s.json() },
  );
