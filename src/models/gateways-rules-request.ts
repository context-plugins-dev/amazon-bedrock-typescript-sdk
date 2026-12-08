import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionAmazonBedrockRulesApiSchema,
  type ActionAmazonBedrockRulesApi,
} from "./action-amazon-bedrock-rules-api.js";
import { conditionSchema, type Condition } from "./condition.js";

export type GatewaysRulesRequest = {
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If you don't specify this field, a value is randomly generated for you. If this token
   * matches a previous request, the service ignores the request, but doesn't return an error. For
   * more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * The priority of the rule. Rules are evaluated in order of priority, with lower numbers
   * evaluated first. Must be between 1 and 1,000,000.
   */
  priority: number;
  /**
   * The conditions that must be met for the rule to apply. Conditions can match on principals (IAM
   * ARNs) or request paths.
   */
  conditions?: Condition[];
  /**
   * The actions to take when the rule conditions are met. Actions can route to a specific target or
   * apply a configuration bundle override.
   */
  actions: ActionAmazonBedrockRulesApi[];
  /** The description of the gateway rule. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewaysRulesRequestSchema: Schema<GatewaysRulesRequest> = s.object<GatewaysRulesRequest>(
  {
    clientToken: s.optional(s.string()),
    priority: s.int(),
    conditions: s.optional(s.array(s.lazy(() => conditionSchema))),
    actions: s.array(s.lazy(() => actionAmazonBedrockRulesApiSchema)),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
