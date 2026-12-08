import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentStatusVariantBhalsfSchema,
  type AgentStatusVariantBhalsf,
} from "./agent-status-variant-bhalsf.js";
import {
  bedrockAgentGuardrailConfigurationSchema,
  type BedrockAgentGuardrailConfiguration,
} from "./bedrock-agent-guardrail-configuration.js";

export type AgentSummary = {
  /** The unique identifier of the agent. */
  agentId: string;
  /** The name of the agent. */
  agentName: string;
  /** The status of the agent. */
  agentStatus: AgentStatusVariantBhalsf;
  /** The description of the agent. */
  description?: string;
  /** The time at which the agent was last updated. */
  updatedAt: Date;
  /** The latest version of the agent. */
  latestAgentVersion?: string;
  guardrailConfiguration?: BedrockAgentGuardrailConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentSummarySchema: Schema<AgentSummary> = s.object<AgentSummary>(
  {
    agentId: s.string(),
    agentName: s.string(),
    agentStatus: agentStatusVariantBhalsfSchema,
    description: s.optional(s.string()),
    updatedAt: s.dateTime(),
    latestAgentVersion: s.optional(s.string()),
    guardrailConfiguration: s.optional(s.lazy(() => bedrockAgentGuardrailConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
