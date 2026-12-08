import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The overall result of the test run, indicating whether the policy passed or failed validation.
 */
export const TestRunResult = {
  Passed: "PASSED",
  Failed: "FAILED",
} as const;
export type TestRunResult = (typeof TestRunResult)[keyof typeof TestRunResult] | (string & {});

export const testRunResultSchema: EnumSchema<TestRunResult> = s.enumOf<TestRunResult>(TestRunResult);
