import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeKnowledgeBaseConfigurationSchema,
  type BedrockAgentRuntimeKnowledgeBaseConfiguration,
} from "./bedrock-agent-runtime-knowledge-base-configuration.js";
import { conversationHistorySchema, type ConversationHistory } from "./conversation-history.js";
import { inputFileSchema, type InputFile } from "./input-file.js";
import { invocationResultMemberSchema, type InvocationResultMember } from "./invocation-result-member.js";

export type SessionState = {
  /**
   * Contains attributes that persist across a session and the values of those attributes. If
   * sessionAttributes are passed to a supervisor agent in multi-agent collaboration, it will be
   * forwarded to all agent collaborators.
   */
  sessionAttributes?: Record<string, string>;
  /**
   * Contains attributes that persist across a prompt and the values of those attributes. In
   * orchestration prompt template, these attributes replace the $prompt_session_attributes$
   * placeholder variable. For more information, see Prompt template placeholder variables. In
   * multi-agent collaboration, the promptSessionAttributes will only be used by supervisor agent
   * when $prompt_session_attributes$ is present in prompt template.
   */
  promptSessionAttributes?: Record<string, string>;
  /**
   * Contains information about the results from the action group invocation. For more information,
   * see Return control to the agent developer and Control session context. If you include this
   * field, the inputText field will be ignored.
   */
  returnControlInvocationResults?: InvocationResultMember[];
  /**
   * The identifier of the invocation of an action. This value must match the invocationId returned
   * in the InvokeAgent response for the action whose results are provided in the
   * returnControlInvocationResults field. For more information, see Return control to the agent
   * developer and Control session context.
   */
  invocationId?: string;
  /** Contains information about the files used by code interpreter. */
  files?: InputFile[];
  /**
   * An array of configurations, each of which applies to a knowledge base attached to the agent.
   */
  knowledgeBaseConfigurations?: BedrockAgentRuntimeKnowledgeBaseConfiguration[];
  conversationHistory?: ConversationHistory;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionStateSchema: Schema<SessionState> = s.object<SessionState>(
  {
    sessionAttributes: s.optional(s.record(s.string(), s.string())),
    promptSessionAttributes: s.optional(s.record(s.string(), s.string())),
    returnControlInvocationResults: s.optional(s.array(s.lazy(() => invocationResultMemberSchema))),
    invocationId: s.optional(s.string()),
    files: s.optional(s.array(s.lazy(() => inputFileSchema))),
    knowledgeBaseConfigurations: s.optional(
      s.array(s.lazy(() => bedrockAgentRuntimeKnowledgeBaseConfigurationSchema)),
    ),
    conversationHistory: s.optional(s.lazy(() => conversationHistorySchema)),
  },
  { additionalProperties: s.json() },
);
