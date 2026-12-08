import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnknownConnectionConditionFlowValidationDetails = {
  /** The name of the connection with the unknown condition. */
  connection: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unknownConnectionConditionFlowValidationDetailsSchema: Schema<UnknownConnectionConditionFlowValidationDetails> =
  s.object<UnknownConnectionConditionFlowValidationDetails>(
    {
      connection: s.string(),
    },
    { additionalProperties: s.json() },
  );
