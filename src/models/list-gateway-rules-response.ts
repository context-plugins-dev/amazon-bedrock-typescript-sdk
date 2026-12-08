import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gatewayRuleDetailSchema, type GatewayRuleDetail } from "./gateway-rule-detail.js";

export type ListGatewayRulesResponse = {
  /** The list of gateway rules. */
  gatewayRules: GatewayRuleDetail[];
  /** The pagination token to use in a subsequent request. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGatewayRulesResponseSchema: Schema<ListGatewayRulesResponse> =
  s.object<ListGatewayRulesResponse>(
    {
      gatewayRules: s.array(s.lazy(() => gatewayRuleDetailSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
