import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentcoreControlVpcConfiguration = {
  /** The IDs of the subnets in which to launch instances. You must specify at least one subnet. */
  subnets: string[];
  /**
   * The IDs of the security groups to associate with the instances. You must specify at least one
   * security group.
   */
  securityGroups: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreControlVpcConfigurationSchema: Schema<BedrockAgentcoreControlVpcConfiguration> =
  s.object<BedrockAgentcoreControlVpcConfiguration>(
    {
      subnets: s.array(s.string()),
      securityGroups: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
