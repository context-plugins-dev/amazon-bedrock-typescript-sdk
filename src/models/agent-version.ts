import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentCollaborationSchema, type AgentCollaboration } from "./agent-collaboration.js";
import {
  agentStatusAmazonBedrockAgentversionsApiSchema,
  type AgentStatusAmazonBedrockAgentversionsApi,
} from "./agent-status-amazon-bedrock-agentversions-api.js";
import {
  bedrockAgentGuardrailConfigurationSchema,
  type BedrockAgentGuardrailConfiguration,
} from "./bedrock-agent-guardrail-configuration.js";
import { memoryConfigurationSchema, type MemoryConfiguration } from "./memory-configuration.js";
import {
  promptOverrideConfigurationSchema,
  type PromptOverrideConfiguration,
} from "./prompt-override-configuration.js";

export type AgentVersion = {
  /** The unique identifier of the agent that the version belongs to. */
  agentId: string;
  /** The name of the agent that the version belongs to. */
  agentName: string;
  /** The Amazon Resource Name (ARN) of the agent that the version belongs to. */
  agentArn: string;
  /** The version number. */
  version: string;
  /** The instructions provided to the agent. */
  instruction?: string;
  /** The status of the agent that the version belongs to. */
  agentStatus: AgentStatusAmazonBedrockAgentversionsApi;
  /** The foundation model that the version invokes. */
  foundationModel?: string;
  /** The description of the version. */
  description?: string;
  /**
   * The number of seconds for which Amazon Bedrock keeps information about a user's conversation
   * with the agent. A user interaction remains active for the amount of time specified. If no
   * conversation occurs during this time, the session expires and Amazon Bedrock deletes any data
   * provided before the timeout.
   */
  idleSessionTtlInSeconds: number;
  /**
   * The Amazon Resource Name (ARN) of the IAM role with permissions to invoke API operations on the
   * agent.
   */
  agentResourceRoleArn: string;
  /** The Amazon Resource Name (ARN) of the KMS key that encrypts the agent. */
  customerEncryptionKeyArn?: string;
  /** The time at which the version was created. */
  createdAt: Date;
  /** The time at which the version was last updated. */
  updatedAt: Date;
  /** A list of reasons that the API operation on the version failed. */
  failureReasons?: string[];
  /**
   * A list of recommended actions to take for the failed API operation on the version to succeed.
   */
  recommendedActions?: string[];
  promptOverrideConfiguration?: PromptOverrideConfiguration;
  guardrailConfiguration?: BedrockAgentGuardrailConfiguration;
  memoryConfiguration?: MemoryConfiguration;
  /** The agent's collaboration settings. */
  agentCollaboration?: AgentCollaboration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentVersionSchema: Schema<AgentVersion> = s.object<AgentVersion>(
  {
    agentId: s.string(),
    agentName: s.string(),
    agentArn: s.string(),
    version: s.string(),
    instruction: s.optional(s.string()),
    agentStatus: agentStatusAmazonBedrockAgentversionsApiSchema,
    foundationModel: s.optional(s.string()),
    description: s.optional(s.string()),
    idleSessionTtlInSeconds: s.int(),
    agentResourceRoleArn: s.string(),
    customerEncryptionKeyArn: s.optional(s.string()),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    failureReasons: s.optional(s.array(s.string())),
    recommendedActions: s.optional(s.array(s.string())),
    promptOverrideConfiguration: s.optional(s.lazy(() => promptOverrideConfigurationSchema)),
    guardrailConfiguration: s.optional(s.lazy(() => bedrockAgentGuardrailConfigurationSchema)),
    memoryConfiguration: s.optional(s.lazy(() => memoryConfigurationSchema)),
    agentCollaboration: s.optional(s.lazy(() => agentCollaborationSchema)),
    _keysMap: {
      idleSessionTtlInSeconds: "idleSessionTTLInSeconds",
    },
  },
  { additionalProperties: s.json() },
);
