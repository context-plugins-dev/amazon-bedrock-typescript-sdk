import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentCollaborationAgentsRequestInvokeInlineAgentSchema,
  type AgentCollaborationAgentsRequestInvokeInlineAgent,
} from "./agent-collaboration-agents-request-invoke-inline-agent.js";
import {
  bedrockAgentRuntimeAgentActionGroupSchema,
  type BedrockAgentRuntimeAgentActionGroup,
} from "./bedrock-agent-runtime-agent-action-group.js";
import {
  bedrockAgentRuntimeKnowledgeBaseSchema,
  type BedrockAgentRuntimeKnowledgeBase,
} from "./bedrock-agent-runtime-knowledge-base.js";
import {
  collaboratorConfigurationSchema,
  type CollaboratorConfiguration,
} from "./collaborator-configuration.js";
import { collaboratorSchema, type Collaborator } from "./collaborator.js";
import { customOrchestrationSchema, type CustomOrchestration } from "./custom-orchestration.js";
import {
  guardrailConfigurationWithArnSchema,
  type GuardrailConfigurationWithArn,
} from "./guardrail-configuration-with-arn.js";
import {
  inlineBedrockModelConfigurationsSchema,
  type InlineBedrockModelConfigurations,
} from "./inline-bedrock-model-configurations.js";
import { inlineSessionStateSchema, type InlineSessionState } from "./inline-session-state.js";
import {
  orchestrationTypeAgentsRequestSchema,
  type OrchestrationTypeAgentsRequest,
} from "./orchestration-type-agents-request.js";
import {
  promptCreationConfigurationsSchema,
  type PromptCreationConfigurations,
} from "./prompt-creation-configurations.js";
import {
  promptOverrideConfigurationSchema,
  type PromptOverrideConfiguration,
} from "./prompt-override-configuration.js";
import { streamingConfigurationsSchema, type StreamingConfigurations } from "./streaming-configurations.js";

export type AgentsRequestInvokeInlineAgent = {
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services KMS key to use to encrypt your inline
   * agent.
   */
  customerEncryptionKeyArn?: string;
  /**
   * The model identifier (ID) of the model to use for orchestration by the inline agent. For
   * example, meta.llama3-1-70b-instruct-v1:0.
   */
  foundationModel: string;
  /**
   * The instructions that tell the inline agent what it should do and how it should interact with
   * users.
   */
  instruction: string;
  /**
   * The number of seconds for which the inline agent should maintain session information. After
   * this time expires, the subsequent InvokeInlineAgent request begins a new session. A user
   * interaction remains active for the amount of time specified. If no conversation occurs during
   * this time, the session expires and the data provided before the timeout is deleted.
   */
  idleSessionTtlInSeconds?: number;
  /**
   * A list of action groups with each action group defining the action the inline agent needs to
   * carry out.
   */
  actionGroups?: BedrockAgentRuntimeAgentActionGroup[];
  /** Contains information of the knowledge bases to associate with. */
  knowledgeBases?: BedrockAgentRuntimeKnowledgeBase[];
  guardrailConfiguration?: GuardrailConfigurationWithArn;
  promptOverrideConfiguration?: PromptOverrideConfiguration;
  /**
   * Defines how the inline collaborator agent handles information across multiple collaborator
   * agents to coordinate a final response. The inline collaborator agent can also be the
   * supervisor.
   */
  agentCollaboration?: AgentCollaborationAgentsRequestInvokeInlineAgent;
  /** Settings for an inline agent collaborator called with InvokeInlineAgent. */
  collaboratorConfigurations?: CollaboratorConfiguration[];
  /** The name for the agent. */
  agentName?: string;
  /** Specifies whether to end the session with the inline agent or not. */
  endSession?: boolean;
  /**
   * Specifies whether to turn on the trace or not to track the agent's reasoning process. For more
   * information, see Using trace.
   */
  enableTrace?: boolean;
  /**
   * The prompt text to send to the agent. If you include returnControlInvocationResults in the
   * sessionState field, the inputText field will be ignored.
   */
  inputText?: string;
  streamingConfigurations?: StreamingConfigurations;
  promptCreationConfigurations?: PromptCreationConfigurations;
  inlineSessionState?: InlineSessionState;
  /** List of collaborator inline agents. */
  collaborators?: Collaborator[];
  bedrockModelConfigurations?: InlineBedrockModelConfigurations;
  /**
   * Specifies the type of orchestration strategy for the agent. This is set to DEFAULT
   * orchestration type, by default.
   */
  orchestrationType?: OrchestrationTypeAgentsRequest;
  customOrchestration?: CustomOrchestration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentsRequestInvokeInlineAgentSchema: Schema<AgentsRequestInvokeInlineAgent> =
  s.object<AgentsRequestInvokeInlineAgent>(
    {
      customerEncryptionKeyArn: s.optional(s.string()),
      foundationModel: s.string(),
      instruction: s.string(),
      idleSessionTtlInSeconds: s.optional(s.int()),
      actionGroups: s.optional(s.array(s.lazy(() => bedrockAgentRuntimeAgentActionGroupSchema))),
      knowledgeBases: s.optional(s.array(s.lazy(() => bedrockAgentRuntimeKnowledgeBaseSchema))),
      guardrailConfiguration: s.optional(s.lazy(() => guardrailConfigurationWithArnSchema)),
      promptOverrideConfiguration: s.optional(s.lazy(() => promptOverrideConfigurationSchema)),
      agentCollaboration: s.optional(s.lazy(() => agentCollaborationAgentsRequestInvokeInlineAgentSchema)),
      collaboratorConfigurations: s.optional(s.array(s.lazy(() => collaboratorConfigurationSchema))),
      agentName: s.optional(s.string()),
      endSession: s.optional(s.boolean()),
      enableTrace: s.optional(s.boolean()),
      inputText: s.optional(s.string()),
      streamingConfigurations: s.optional(s.lazy(() => streamingConfigurationsSchema)),
      promptCreationConfigurations: s.optional(s.lazy(() => promptCreationConfigurationsSchema)),
      inlineSessionState: s.optional(s.lazy(() => inlineSessionStateSchema)),
      collaborators: s.optional(s.array(s.lazy(() => collaboratorSchema))),
      bedrockModelConfigurations: s.optional(s.lazy(() => inlineBedrockModelConfigurationsSchema)),
      orchestrationType: s.optional(s.lazy(() => orchestrationTypeAgentsRequestSchema)),
      customOrchestration: s.optional(s.lazy(() => customOrchestrationSchema)),
      _keysMap: {
        idleSessionTtlInSeconds: "idleSessionTTLInSeconds",
      },
    },
    { additionalProperties: s.json() },
  );
