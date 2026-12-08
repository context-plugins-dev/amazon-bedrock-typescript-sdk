import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MissingNodeConfigurationFlowValidationDetails = {
  /** The name of the node missing a required configuration. */
  node: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const missingNodeConfigurationFlowValidationDetailsSchema: Schema<MissingNodeConfigurationFlowValidationDetails> =
  s.object<MissingNodeConfigurationFlowValidationDetails>(
    {
      node: s.string(),
    },
    { additionalProperties: s.json() },
  );
