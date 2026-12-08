import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentCollaborationCollaboratorSchema,
  type AgentCollaborationCollaborator,
} from "./agent-collaboration-collaborator.js";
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
import {
  guardrailConfigurationWithArnSchema,
  type GuardrailConfigurationWithArn,
} from "./guardrail-configuration-with-arn.js";
import {
  promptOverrideConfigurationSchema,
  type PromptOverrideConfiguration,
} from "./prompt-override-configuration.js";

export type Collaborator = {
  /** The Amazon Resource Name (ARN) of the AWS KMS key that encrypts the inline collaborator. */
  customerEncryptionKeyArn?: string;
  /** The foundation model used by the inline collaborator agent. */
  foundationModel: string;
  /**
   * Instruction that tell the inline collaborator agent what it should do and how it should
   * interact with users.
   */
  instruction: string;
  /**
   * The number of seconds for which the Amazon Bedrock keeps information about the user's
   * conversation with the inline collaborator agent. A user interaction remains active for the
   * amount of time specified. If no conversation occurs during this time, the session expires and
   * Amazon Bedrock deletes any data provided before the timeout.
   */
  idleSessionTtlInSeconds?: number;
  /**
   * List of action groups with each action group defining tasks the inline collaborator agent needs
   * to carry out.
   */
  actionGroups?: BedrockAgentRuntimeAgentActionGroup[];
  /** Knowledge base associated with the inline collaborator agent. */
  knowledgeBases?: BedrockAgentRuntimeKnowledgeBase[];
  guardrailConfiguration?: GuardrailConfigurationWithArn;
  promptOverrideConfiguration?: PromptOverrideConfiguration;
  /**
   * Defines how the inline supervisor agent handles information across multiple collaborator agents
   * to coordinate a final response.
   */
  agentCollaboration?: AgentCollaborationCollaborator;
  /** Settings of the collaborator agent. */
  collaboratorConfigurations?: CollaboratorConfiguration[];
  /**
   * Name of the inline collaborator agent which must be the same name as specified for
   * collaboratorName.
   */
  agentName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collaboratorSchema: Schema<Collaborator> = s.object<Collaborator>(
  {
    customerEncryptionKeyArn: s.optional(s.string()),
    foundationModel: s.string(),
    instruction: s.string(),
    idleSessionTtlInSeconds: s.optional(s.int()),
    actionGroups: s.optional(s.array(s.lazy(() => bedrockAgentRuntimeAgentActionGroupSchema))),
    knowledgeBases: s.optional(s.array(s.lazy(() => bedrockAgentRuntimeKnowledgeBaseSchema))),
    guardrailConfiguration: s.optional(s.lazy(() => guardrailConfigurationWithArnSchema)),
    promptOverrideConfiguration: s.optional(s.lazy(() => promptOverrideConfigurationSchema)),
    agentCollaboration: s.optional(s.lazy(() => agentCollaborationCollaboratorSchema)),
    collaboratorConfigurations: s.optional(s.array(s.lazy(() => collaboratorConfigurationSchema))),
    agentName: s.optional(s.string()),
    _keysMap: {
      idleSessionTtlInSeconds: "idleSessionTTLInSeconds",
    },
  },
  { additionalProperties: s.json() },
);
