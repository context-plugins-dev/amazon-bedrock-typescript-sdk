import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionAmazonBedrockRulesApiSchema,
  type ActionAmazonBedrockRulesApi,
} from "./action-amazon-bedrock-rules-api.js";
import { conditionSchema, type Condition } from "./condition.js";

export type GatewaysRulesRequestUpdateGatewayRule = {
  /** The updated priority of the rule. */
  priority?: number;
  /** The updated conditions for the rule. */
  conditions?: Condition[];
  /** The updated actions for the rule. */
  actions?: ActionAmazonBedrockRulesApi[];
  /** The updated description of the rule. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewaysRulesRequestUpdateGatewayRuleSchema: Schema<GatewaysRulesRequestUpdateGatewayRule> =
  s.object<GatewaysRulesRequestUpdateGatewayRule>(
    {
      priority: s.optional(s.int()),
      conditions: s.optional(s.array(s.lazy(() => conditionSchema))),
      actions: s.optional(s.array(s.lazy(() => actionAmazonBedrockRulesApiSchema))),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
