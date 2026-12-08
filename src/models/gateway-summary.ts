import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorizerTypeSchema, type AuthorizerType } from "./authorizer-type.js";
import {
  protocolTypeGatewaySummarySchema,
  type ProtocolTypeGatewaySummary,
} from "./protocol-type-gateway-summary.js";
import {
  statusAmazonBedrockGatewaysApiSchema,
  type StatusAmazonBedrockGatewaysApi,
} from "./status-amazon-bedrock-gateways-api.js";

export type GatewaySummary = {
  /** The unique identifier of the gateway. */
  gatewayId: string;
  /** The name of the gateway. */
  name: string;
  /** The current status of the gateway. */
  status: StatusAmazonBedrockGatewaysApi;
  /** The description of the gateway. */
  description?: string;
  /** The timestamp when the gateway was created. */
  createdAt: Date;
  /** The timestamp when the gateway was last updated. */
  updatedAt: Date;
  /** The type of authorizer used by the gateway. */
  authorizerType: AuthorizerType;
  /** The protocol type used by the gateway. */
  protocolType?: ProtocolTypeGatewaySummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewaySummarySchema: Schema<GatewaySummary> = s.object<GatewaySummary>(
  {
    gatewayId: s.string(),
    name: s.string(),
    status: statusAmazonBedrockGatewaysApiSchema,
    description: s.optional(s.string()),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    authorizerType: authorizerTypeSchema,
    protocolType: s.optional(s.lazy(() => protocolTypeGatewaySummarySchema)),
  },
  { additionalProperties: s.json() },
);
