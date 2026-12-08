import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnknownConnectionTargetFlowValidationDetails = {
  /** The name of the connection with the unknown target. */
  connection: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unknownConnectionTargetFlowValidationDetailsSchema: Schema<UnknownConnectionTargetFlowValidationDetails> =
  s.object<UnknownConnectionTargetFlowValidationDetails>(
    {
      connection: s.string(),
    },
    { additionalProperties: s.json() },
  );
