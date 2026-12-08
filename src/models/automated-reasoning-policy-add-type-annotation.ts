import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyDefinitionTypeValueSchema,
  type AutomatedReasoningPolicyDefinitionTypeValue,
} from "./automated-reasoning-policy-definition-type-value.js";

export type AutomatedReasoningPolicyAddTypeAnnotation = {
  /**
   * The name of the new custom type. This name will be used to reference the type in variable
   * definitions and rules.
   */
  name: string;
  /** A description of what the custom type represents and how it should be used in the policy. */
  description: string;
  /**
   * The list of possible values that variables of this type can take, each with its own description
   * and identifier.
   */
  values: AutomatedReasoningPolicyDefinitionTypeValue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyAddTypeAnnotationSchema: Schema<AutomatedReasoningPolicyAddTypeAnnotation> =
  s.object<AutomatedReasoningPolicyAddTypeAnnotation>(
    {
      name: s.string(),
      description: s.string(),
      values: s.array(s.lazy(() => automatedReasoningPolicyDefinitionTypeValueSchema)),
    },
    { additionalProperties: s.json() },
  );
