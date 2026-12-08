import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentCollaborationSchema, type AgentCollaboration } from "./agent-collaboration.js";
import { agentStatusSchema, type AgentStatus } from "./agent-status.js";
import {
  bedrockAgentGuardrailConfigurationSchema,
  type BedrockAgentGuardrailConfiguration,
} from "./bedrock-agent-guardrail-configuration.js";
import { customOrchestrationSchema, type CustomOrchestration } from "./custom-orchestration.js";
import { memoryConfigurationSchema, type MemoryConfiguration } from "./memory-configuration.js";
import { orchestrationTypeSchema, type OrchestrationType } from "./orchestration-type.js";
import {
  promptOverrideConfigurationSchema,
  type PromptOverrideConfiguration,
} from "./prompt-override-configuration.js";

export type Agent = {
  /** The unique identifier of the agent. */
  agentId: string;
  /** The name of the agent. */
  agentName: string;
  /** The Amazon Resource Name (ARN) of the agent. */
  agentArn: string;
  /** The version of the agent. */
  agentVersion: string;
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** Instructions that tell the agent what it should do and how it should interact with users. */
  instruction?: string;
  /**
   * The status of the agent and whether it is ready for use. The following statuses are possible:
   * CREATING – The agent is being created. PREPARING – The agent is being prepared. PREPARED – The
   * agent is prepared and ready to be invoked. NOT_PREPARED – The agent has been created but not
   * yet prepared. FAILED – The agent API operation failed. UPDATING – The agent is being updated.
   * DELETING – The agent is being deleted.
   */
  agentStatus: AgentStatus;
  /** The foundation model used for orchestration by the agent. */
  foundationModel?: string;
  /** The description of the agent. */
  description?: string;
  /** Specifies the orchestration strategy for the agent. */
  orchestrationType?: OrchestrationType;
  customOrchestration?: CustomOrchestration;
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
  /** The time at which the agent was created. */
  createdAt: Date;
  /** The time at which the agent was last updated. */
  updatedAt: Date;
  /** The time at which the agent was last prepared. */
  preparedAt?: Date;
  /** Contains reasons that the agent-related API that you invoked failed. */
  failureReasons?: string[];
  /** Contains recommended actions to take for the agent-related API that you invoked to succeed. */
  recommendedActions?: string[];
  promptOverrideConfiguration?: PromptOverrideConfiguration;
  guardrailConfiguration?: BedrockAgentGuardrailConfiguration;
  memoryConfiguration?: MemoryConfiguration;
  /** The agent's collaboration settings. */
  agentCollaboration?: AgentCollaboration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentSchema: Schema<Agent> = s.object<Agent>(
  {
    agentId: s.string(),
    agentName: s.string(),
    agentArn: s.string(),
    agentVersion: s.string(),
    clientToken: s.optional(s.string()),
    instruction: s.optional(s.string()),
    agentStatus: agentStatusSchema,
    foundationModel: s.optional(s.string()),
    description: s.optional(s.string()),
    orchestrationType: s.optional(s.lazy(() => orchestrationTypeSchema)),
    customOrchestration: s.optional(s.lazy(() => customOrchestrationSchema)),
    idleSessionTtlInSeconds: s.int(),
    agentResourceRoleArn: s.string(),
    customerEncryptionKeyArn: s.optional(s.string()),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    preparedAt: s.optional(s.dateTime()),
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
