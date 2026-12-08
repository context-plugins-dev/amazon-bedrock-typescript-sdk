import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { abTestEvaluationConfigSchema, type AbTestEvaluationConfig } from "./ab-test-evaluation-config.js";
import {
  executionStatusAbTestsRequestSchema,
  type ExecutionStatusAbTestsRequest,
} from "./execution-status-ab-tests-request.js";
import { gatewayFilterSchema, type GatewayFilter } from "./gateway-filter.js";
import { variantSchema, type Variant } from "./variant.js";

export type AbTestsRequestUpdateAbTest = {
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, the service ignores the request, but does not
   * return an error.
   */
  clientToken?: string;
  /** The updated name of the A/B test. */
  name?: string;
  /** The updated description of the A/B test. */
  description?: string;
  /** The updated list of variants. */
  variants?: Variant[];
  gatewayFilter?: GatewayFilter;
  /** Exactly one member is set. */
  evaluationConfig?: AbTestEvaluationConfig;
  /** The updated IAM role ARN. */
  roleArn?: string;
  /** The updated execution status to enable or disable the A/B test. */
  executionStatus?: ExecutionStatusAbTestsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const abTestsRequestUpdateAbTestSchema: Schema<AbTestsRequestUpdateAbTest> =
  s.object<AbTestsRequestUpdateAbTest>(
    {
      clientToken: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      variants: s.optional(s.array(s.lazy(() => variantSchema))),
      gatewayFilter: s.optional(s.lazy(() => gatewayFilterSchema)),
      evaluationConfig: s.optional(s.lazy(() => abTestEvaluationConfigSchema)),
      roleArn: s.optional(s.string()),
      executionStatus: s.optional(s.lazy(() => executionStatusAbTestsRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
