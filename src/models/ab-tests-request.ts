import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { abTestEvaluationConfigSchema, type AbTestEvaluationConfig } from "./ab-test-evaluation-config.js";
import { gatewayFilterSchema, type GatewayFilter } from "./gateway-filter.js";
import { variantSchema, type Variant } from "./variant.js";

export type AbTestsRequest = {
  /** The name of the A/B test. Must be unique within your account. */
  name: string;
  /** The description of the A/B test. */
  description?: string;
  /** The Amazon Resource Name (ARN) of the gateway to use for traffic splitting. */
  gatewayArn: string;
  /**
   * The list of variants for the A/B test. Must contain exactly two variants: a control (C) and a
   * treatment (T1), each with a configuration bundle or target reference and a traffic weight.
   */
  variants: Variant[];
  gatewayFilter?: GatewayFilter;
  /** Exactly one member is set. */
  evaluationConfig: AbTestEvaluationConfig;
  /**
   * The IAM role ARN that grants permissions for the A/B test to access gateway and evaluation
   * resources.
   */
  roleArn: string;
  /**
   * Whether to enable the A/B test immediately upon creation. If true, traffic splitting begins
   * automatically.
   */
  enableOnCreate?: boolean;
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, the service ignores the request, but does not
   * return an error.
   */
  clientToken?: string;
  /** A map of tag keys and values to associate with the A/B test. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const abTestsRequestSchema: Schema<AbTestsRequest> = s.object<AbTestsRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    gatewayArn: s.string(),
    variants: s.array(s.lazy(() => variantSchema)),
    gatewayFilter: s.optional(s.lazy(() => gatewayFilterSchema)),
    evaluationConfig: abTestEvaluationConfigSchema,
    roleArn: s.string(),
    enableOnCreate: s.optional(s.boolean()),
    clientToken: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
