import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnknownConnectionTargetInputFlowValidationDetails = {
  /** The name of the connection with the unknown target input. */
  connection: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unknownConnectionTargetInputFlowValidationDetailsSchema: Schema<UnknownConnectionTargetInputFlowValidationDetails> =
  s.object<UnknownConnectionTargetInputFlowValidationDetails>(
    {
      connection: s.string(),
    },
    { additionalProperties: s.json() },
  );
