import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MissingNodeOutputFlowValidationDetails = {
  /** The name of the node missing the required output. */
  node: string;
  /** The name of the missing output. */
  output: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const missingNodeOutputFlowValidationDetailsSchema: Schema<MissingNodeOutputFlowValidationDetails> =
  s.object<MissingNodeOutputFlowValidationDetails>(
    {
      node: s.string(),
      output: s.string(),
    },
    { additionalProperties: s.json() },
  );
