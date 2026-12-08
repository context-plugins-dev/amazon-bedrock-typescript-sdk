import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MissingDefaultConditionFlowValidationDetails = {
  /** The name of the node missing the default condition. */
  node: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const missingDefaultConditionFlowValidationDetailsSchema: Schema<MissingDefaultConditionFlowValidationDetails> =
  s.object<MissingDefaultConditionFlowValidationDetails>(
    {
      node: s.string(),
    },
    { additionalProperties: s.json() },
  );
