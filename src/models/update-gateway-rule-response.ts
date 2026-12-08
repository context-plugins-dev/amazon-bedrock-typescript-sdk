import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionAmazonBedrockRulesApiSchema,
  type ActionAmazonBedrockRulesApi,
} from "./action-amazon-bedrock-rules-api.js";
import { conditionSchema, type Condition } from "./condition.js";
import {
  statusAmazonBedrockRulesApiSchema,
  type StatusAmazonBedrockRulesApi,
} from "./status-amazon-bedrock-rules-api.js";
import { systemManagedBlockSchema, type SystemManagedBlock } from "./system-managed-block.js";

export type UpdateGatewayRuleResponse = {
  /** The unique identifier of the gateway rule. */
  ruleId: string;
  /** The Amazon Resource Name (ARN) of the gateway that the rule belongs to. */
  gatewayArn: string;
  /**
   * The priority of the rule. Rules are evaluated in order of priority, with lower numbers
   * evaluated first.
   */
  priority: number;
  /** The conditions that must be met for the rule to apply. */
  conditions?: Condition[];
  /** The actions to take when the rule conditions are met. */
  actions: ActionAmazonBedrockRulesApi[];
  /** The description of the gateway rule. */
  description?: string;
  /** The timestamp when the rule was created. */
  createdAt: Date;
  /** The current status of the rule. */
  status: StatusAmazonBedrockRulesApi;
  system?: SystemManagedBlock;
  /** The timestamp when the rule was last updated. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGatewayRuleResponseSchema: Schema<UpdateGatewayRuleResponse> =
  s.object<UpdateGatewayRuleResponse>(
    {
      ruleId: s.string(),
      gatewayArn: s.string(),
      priority: s.int(),
      conditions: s.optional(s.array(s.lazy(() => conditionSchema))),
      actions: s.array(s.lazy(() => actionAmazonBedrockRulesApiSchema)),
      description: s.optional(s.string()),
      createdAt: s.dateTime(),
      status: statusAmazonBedrockRulesApiSchema,
      system: s.optional(s.lazy(() => systemManagedBlockSchema)),
      updatedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
