import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MissingConnectionConfigurationFlowValidationDetails = {
  /** The name of the connection missing configuration. */
  connection: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const missingConnectionConfigurationFlowValidationDetailsSchema: Schema<MissingConnectionConfigurationFlowValidationDetails> =
  s.object<MissingConnectionConfigurationFlowValidationDetails>(
    {
      connection: s.string(),
    },
    { additionalProperties: s.json() },
  );
