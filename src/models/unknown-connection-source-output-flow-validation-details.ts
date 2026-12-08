import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnknownConnectionSourceOutputFlowValidationDetails = {
  /** The name of the connection with the unknown source output. */
  connection: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unknownConnectionSourceOutputFlowValidationDetailsSchema: Schema<UnknownConnectionSourceOutputFlowValidationDetails> =
  s.object<UnknownConnectionSourceOutputFlowValidationDetails>(
    {
      connection: s.string(),
    },
    { additionalProperties: s.json() },
  );
