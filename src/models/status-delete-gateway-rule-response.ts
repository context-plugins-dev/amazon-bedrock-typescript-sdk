import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the rule deletion operation. */
export const StatusDeleteGatewayRuleResponse = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
} as const;
export type StatusDeleteGatewayRuleResponse =
  | (typeof StatusDeleteGatewayRuleResponse)[keyof typeof StatusDeleteGatewayRuleResponse]
  | (string & {});

export const statusDeleteGatewayRuleResponseSchema: EnumSchema<StatusDeleteGatewayRuleResponse> =
  s.enumOf<StatusDeleteGatewayRuleResponse>(StatusDeleteGatewayRuleResponse);
