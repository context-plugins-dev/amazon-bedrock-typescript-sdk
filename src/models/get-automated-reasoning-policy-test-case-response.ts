import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyTestCaseSchema,
  type AutomatedReasoningPolicyTestCase,
} from "./automated-reasoning-policy-test-case.js";

export type GetAutomatedReasoningPolicyTestCaseResponse = {
  /** The Amazon Resource Name (ARN) of the policy that contains the test. */
  policyArn: string;
  testCase: AutomatedReasoningPolicyTestCase;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAutomatedReasoningPolicyTestCaseResponseSchema: Schema<GetAutomatedReasoningPolicyTestCaseResponse> =
  s.object<GetAutomatedReasoningPolicyTestCaseResponse>(
    {
      policyArn: s.string(),
      testCase: automatedReasoningPolicyTestCaseSchema,
    },
    { additionalProperties: s.json() },
  );
