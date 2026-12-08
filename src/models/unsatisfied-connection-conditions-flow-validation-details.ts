import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnsatisfiedConnectionConditionsFlowValidationDetails = {
  /** The name of the connection with unsatisfied conditions. */
  connection: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unsatisfiedConnectionConditionsFlowValidationDetailsSchema: Schema<UnsatisfiedConnectionConditionsFlowValidationDetails> =
  s.object<UnsatisfiedConnectionConditionsFlowValidationDetails>(
    {
      connection: s.string(),
    },
    { additionalProperties: s.json() },
  );
