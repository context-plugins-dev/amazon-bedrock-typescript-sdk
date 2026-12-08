import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyGeneratedTestCaseSchema,
  type AutomatedReasoningPolicyGeneratedTestCase,
} from "./automated-reasoning-policy-generated-test-case.js";

export type AutomatedReasoningPolicyGeneratedTestCases = {
  /** Represents a collection of generated test cases. */
  generatedTestCases: AutomatedReasoningPolicyGeneratedTestCase[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyGeneratedTestCasesSchema: Schema<AutomatedReasoningPolicyGeneratedTestCases> =
  s.object<AutomatedReasoningPolicyGeneratedTestCases>(
    {
      generatedTestCases: s.array(s.lazy(() => automatedReasoningPolicyGeneratedTestCaseSchema)),
    },
    { additionalProperties: s.json() },
  );
