import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentStatusAgentVersionSummarySchema,
  type AgentStatusAgentVersionSummary,
} from "./agent-status-agent-version-summary.js";
import {
  bedrockAgentGuardrailConfigurationSchema,
  type BedrockAgentGuardrailConfiguration,
} from "./bedrock-agent-guardrail-configuration.js";

export type AgentVersionSummary = {
  /** The name of the agent to which the version belongs. */
  agentName: string;
  /** The status of the agent to which the version belongs. */
  agentStatus: AgentStatusAgentVersionSummary;
  /** The version of the agent. */
  agentVersion: string;
  /** The time at which the version was created. */
  createdAt: Date;
  /** The time at which the version was last updated. */
  updatedAt: Date;
  /** The description of the version of the agent. */
  description?: string;
  guardrailConfiguration?: BedrockAgentGuardrailConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentVersionSummarySchema: Schema<AgentVersionSummary> = s.object<AgentVersionSummary>(
  {
    agentName: s.string(),
    agentStatus: agentStatusAgentVersionSummarySchema,
    agentVersion: s.string(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    description: s.optional(s.string()),
    guardrailConfiguration: s.optional(s.lazy(() => bedrockAgentGuardrailConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
