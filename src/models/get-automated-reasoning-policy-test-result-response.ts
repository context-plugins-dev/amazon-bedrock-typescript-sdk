import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyTestResultSchema,
  type AutomatedReasoningPolicyTestResult,
} from "./automated-reasoning-policy-test-result.js";

export type GetAutomatedReasoningPolicyTestResultResponse = {
  testResult: AutomatedReasoningPolicyTestResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAutomatedReasoningPolicyTestResultResponseSchema: Schema<GetAutomatedReasoningPolicyTestResultResponse> =
  s.object<GetAutomatedReasoningPolicyTestResultResponse>(
    {
      testResult: automatedReasoningPolicyTestResultSchema,
    },
    { additionalProperties: s.json() },
  );
