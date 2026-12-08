import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyDefinitionTypeValueSchema,
  type AutomatedReasoningPolicyDefinitionTypeValue,
} from "./automated-reasoning-policy-definition-type-value.js";

export type AutomatedReasoningPolicyDefinitionType = {
  /** The name of the custom type. */
  name: string;
  /** The description of what the custom type represents. */
  description?: string;
  /** The possible values for this enum-based type, each with its own description. */
  values: AutomatedReasoningPolicyDefinitionTypeValue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyDefinitionTypeSchema: Schema<AutomatedReasoningPolicyDefinitionType> =
  s.object<AutomatedReasoningPolicyDefinitionType>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      values: s.array(s.lazy(() => automatedReasoningPolicyDefinitionTypeValueSchema)),
    },
    { additionalProperties: s.json() },
  );
