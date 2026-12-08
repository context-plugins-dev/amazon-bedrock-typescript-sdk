import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedReasoningPolicyDefinitionTypeValuePair = {
  /** The name of the custom type that contains the referenced value. */
  typeName: string;
  /** The name of the specific value within the type. */
  valueName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyDefinitionTypeValuePairSchema: Schema<AutomatedReasoningPolicyDefinitionTypeValuePair> =
  s.object<AutomatedReasoningPolicyDefinitionTypeValuePair>(
    {
      typeName: s.string(),
      valueName: s.string(),
    },
    { additionalProperties: s.json() },
  );
