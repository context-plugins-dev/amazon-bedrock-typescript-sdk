import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateAutomatedReasoningPolicyTestCaseResponse = {
  /** The Amazon Resource Name (ARN) of the policy for which the test was created. */
  policyArn: string;
  /** The unique identifier of the created test. */
  testCaseId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAutomatedReasoningPolicyTestCaseResponseSchema: Schema<CreateAutomatedReasoningPolicyTestCaseResponse> =
  s.object<CreateAutomatedReasoningPolicyTestCaseResponse>(
    {
      policyArn: s.string(),
      testCaseId: s.string(),
    },
    { additionalProperties: s.json() },
  );
