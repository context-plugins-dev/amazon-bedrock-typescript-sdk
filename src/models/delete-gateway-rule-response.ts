import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeleteGatewayRuleResponseSchema,
  type StatusDeleteGatewayRuleResponse,
} from "./status-delete-gateway-rule-response.js";

export type DeleteGatewayRuleResponse = {
  /** The unique identifier of the deleted rule. */
  ruleId: string;
  /** The status of the rule deletion operation. */
  status: StatusDeleteGatewayRuleResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteGatewayRuleResponseSchema: Schema<DeleteGatewayRuleResponse> =
  s.object<DeleteGatewayRuleResponse>(
    {
      ruleId: s.string(),
      status: statusDeleteGatewayRuleResponseSchema,
    },
    { additionalProperties: s.json() },
  );
