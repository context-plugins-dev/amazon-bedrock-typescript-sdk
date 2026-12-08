import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AgentFlowNodeConfiguration = {
  /** The Amazon Resource Name (ARN) of the alias of the agent to invoke. */
  agentAliasArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentFlowNodeConfigurationSchema: Schema<AgentFlowNodeConfiguration> =
  s.object<AgentFlowNodeConfiguration>(
    {
      agentAliasArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
