import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  harnessGatewayOutboundAuthSchema,
  type HarnessGatewayOutboundAuth,
} from "./harness-gateway-outbound-auth.js";

export type HarnessAgentCoreGatewayConfig = {
  /** The ARN of the desired AgentCore Gateway. */
  gatewayArn: string;
  /** Exactly one member is set. */
  outboundAuth?: HarnessGatewayOutboundAuth;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessAgentCoreGatewayConfigSchema: Schema<HarnessAgentCoreGatewayConfig> =
  s.object<HarnessAgentCoreGatewayConfig>(
    {
      gatewayArn: s.string(),
      outboundAuth: s.optional(s.lazy(() => harnessGatewayOutboundAuthSchema)),
    },
    { additionalProperties: s.json() },
  );
