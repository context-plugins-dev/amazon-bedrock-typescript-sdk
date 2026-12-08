import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockModelConfigurationsSchema,
  type BedrockModelConfigurations,
} from "./bedrock-model-configurations.js";
import {
  promptCreationConfigurationsSchema,
  type PromptCreationConfigurations,
} from "./prompt-creation-configurations.js";
import { sessionStateSchema, type SessionState } from "./session-state.js";
import { streamingConfigurationsSchema, type StreamingConfigurations } from "./streaming-configurations.js";

export type AgentsAgentAliasesSessionsSessionIdTextRequest = {
  sessionState?: SessionState;
  /** Specifies whether to end the session with the agent or not. */
  endSession?: boolean;
  /**
   * Specifies whether to turn on the trace or not to track the agent's reasoning process. For more
   * information, see Trace enablement.
   */
  enableTrace?: boolean;
  /**
   * The prompt text to send the agent. If you include returnControlInvocationResults in the
   * sessionState field, the inputText field will be ignored.
   */
  inputText?: string;
  /** The unique identifier of the agent memory. */
  memoryId?: string;
  bedrockModelConfigurations?: BedrockModelConfigurations;
  streamingConfigurations?: StreamingConfigurations;
  promptCreationConfigurations?: PromptCreationConfigurations;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentsAgentAliasesSessionsSessionIdTextRequestSchema: Schema<AgentsAgentAliasesSessionsSessionIdTextRequest> =
  s.object<AgentsAgentAliasesSessionsSessionIdTextRequest>(
    {
      sessionState: s.optional(s.lazy(() => sessionStateSchema)),
      endSession: s.optional(s.boolean()),
      enableTrace: s.optional(s.boolean()),
      inputText: s.optional(s.string()),
      memoryId: s.optional(s.string()),
      bedrockModelConfigurations: s.optional(s.lazy(() => bedrockModelConfigurationsSchema)),
      streamingConfigurations: s.optional(s.lazy(() => streamingConfigurationsSchema)),
      promptCreationConfigurations: s.optional(s.lazy(() => promptCreationConfigurationsSchema)),
    },
    { additionalProperties: s.json() },
  );
