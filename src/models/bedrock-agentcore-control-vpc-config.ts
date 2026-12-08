import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentcoreControlVpcConfig = {
  /** The security groups associated with the VPC configuration. */
  securityGroups: string[];
  /** The subnets associated with the VPC configuration. */
  subnets: string[];
  /**
   * This field applies only to Agent Runtimes. It is not applicable to Browsers or Code
   * Interpreters. Controls whether a service-managed Amazon S3 gateway endpoint is provisioned in
   * the VPC network topology for the agent runtime. This gateway is used by Amazon Bedrock
   * AgentCore Runtime to download code and container images during agent startup. Starting May 5,
   * 2026, Amazon Bedrock AgentCore Runtime is gradually rolling out a change to how network
   * isolation is configured for VPC mode agents. Agent runtimes created on or after this rollout
   * will no longer include the service-managed Amazon S3 gateway
   */
  requireServiceS3Endpoint?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreControlVpcConfigSchema: Schema<BedrockAgentcoreControlVpcConfig> =
  s.object<BedrockAgentcoreControlVpcConfig>(
    {
      securityGroups: s.array(s.string()),
      subnets: s.array(s.string()),
      requireServiceS3Endpoint: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
