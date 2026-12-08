import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { abTestEvaluationConfigSchema, type AbTestEvaluationConfig } from "./ab-test-evaluation-config.js";
import { abTestResultsSchema, type AbTestResults } from "./ab-test-results.js";
import {
  executionStatusVariantGhrmejSchema,
  type ExecutionStatusVariantGhrmej,
} from "./execution-status-variant-ghrmej.js";
import { gatewayFilterSchema, type GatewayFilter } from "./gateway-filter.js";
import { statusSchema, type Status } from "./status.js";
import { variantSchema, type Variant } from "./variant.js";

export type GetAbTestResponse = {
  /** The unique identifier of the A/B test. */
  abTestId: string;
  /** The Amazon Resource Name (ARN) of the A/B test. */
  abTestArn: string;
  /** The name of the A/B test. */
  name: string;
  /** The description of the A/B test. */
  description?: string;
  /** The current status of the A/B test. */
  status: Status;
  /** The execution status indicating whether the A/B test is currently running. */
  executionStatus: ExecutionStatusVariantGhrmej;
  /** The Amazon Resource Name (ARN) of the gateway used for traffic splitting. */
  gatewayArn: string;
  /** The list of variants in the A/B test. */
  variants: Variant[];
  gatewayFilter?: GatewayFilter;
  /** Exactly one member is set. */
  evaluationConfig: AbTestEvaluationConfig;
  /** The IAM role ARN used by the A/B test. */
  roleArn?: string;
  /** The identifier of the current run of the A/B test. */
  currentRunId?: string;
  /** The error details if the A/B test encountered failures. */
  errorDetails?: string[];
  /** The timestamp when the A/B test was started. */
  startedAt?: string;
  /** The timestamp when the A/B test was stopped. */
  stoppedAt?: string;
  /** The timestamp when the A/B test will automatically expire. */
  maxDurationExpiresAt?: string;
  /** The timestamp when the A/B test was created. */
  createdAt: string;
  /** The timestamp when the A/B test was last updated. */
  updatedAt: string;
  results?: AbTestResults;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAbTestResponseSchema: Schema<GetAbTestResponse> = s.object<GetAbTestResponse>(
  {
    abTestId: s.string(),
    abTestArn: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    status: statusSchema,
    executionStatus: executionStatusVariantGhrmejSchema,
    gatewayArn: s.string(),
    variants: s.array(s.lazy(() => variantSchema)),
    gatewayFilter: s.optional(s.lazy(() => gatewayFilterSchema)),
    evaluationConfig: abTestEvaluationConfigSchema,
    roleArn: s.optional(s.string()),
    currentRunId: s.optional(s.string()),
    errorDetails: s.optional(s.array(s.string())),
    startedAt: s.optional(s.string()),
    stoppedAt: s.optional(s.string()),
    maxDurationExpiresAt: s.optional(s.string()),
    createdAt: s.string(),
    updatedAt: s.string(),
    results: s.optional(s.lazy(() => abTestResultsSchema)),
  },
  { additionalProperties: s.json() },
);
