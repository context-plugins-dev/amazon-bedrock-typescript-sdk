import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PromptCreationConfigurations = {
  /**
   * The number of previous conversations from the ongoing agent session to include in the
   * conversation history of the agent prompt, during the current invocation. This gives you more
   * granular control over the context that the model is made aware of, and helps the model remove
   * older context which is no longer useful during the ongoing agent session.
   */
  previousConversationTurnsToInclude?: number;
  /**
   * If true, the service removes any content between &lt;thinking&gt; tags from previous
   * conversations in an agent session. The service will only remove content from already processed
   * turns. This helps you remove content which might not be useful for current and subsequent
   * invocations. This can reduce the input token count and potentially save costs. The default
   * value is false.
   */
  excludePreviousThinkingSteps?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promptCreationConfigurationsSchema: Schema<PromptCreationConfigurations> =
  s.object<PromptCreationConfigurations>(
    {
      previousConversationTurnsToInclude: s.optional(s.int()),
      excludePreviousThinkingSteps: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
