import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateAutomatedReasoningPolicyTestCaseResponse = {
  /** The Amazon Resource Name (ARN) of the policy that contains the updated test. */
  policyArn: string;
  /** The unique identifier of the updated test. */
  testCaseId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAutomatedReasoningPolicyTestCaseResponseSchema: Schema<UpdateAutomatedReasoningPolicyTestCaseResponse> =
  s.object<UpdateAutomatedReasoningPolicyTestCaseResponse>(
    {
      policyArn: s.string(),
      testCaseId: s.string(),
    },
    { additionalProperties: s.json() },
  );
