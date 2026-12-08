import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modeSchema, type Mode } from "./mode.js";

export type GatewayPolicyEngineConfiguration = {
  /**
   * The ARN of the policy engine. The policy engine contains Cedar or Dogwood policies that define
   * fine-grained authorization rules specifying who can perform what actions on which resources as
   * agents interact through the gateway.
   */
  arn: string;
  /**
   * The enforcement mode for the policy engine. Valid values include: LOG_ONLY - The policy engine
   * evaluates each action against your policies and adds traces on whether tool calls would be
   * allowed or denied, but does not enforce the decision. Use this mode to test and validate
   * policies before enabling enforcement. ENFORCE - The policy engine evaluates actions against
   * your policies and enforces decisions by allowing or denying agent operations. Test and validate
   * policies in LOG_ONLY mode before enabling enforcement to avoid unintended denials or adversely
   * affecting production traffic.
   */
  mode: Mode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayPolicyEngineConfigurationSchema: Schema<GatewayPolicyEngineConfiguration> =
  s.object<GatewayPolicyEngineConfiguration>(
    {
      arn: s.string(),
      mode: modeSchema,
    },
    { additionalProperties: s.json() },
  );
