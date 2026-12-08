import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conversationHistorySchema, type ConversationHistory } from "./conversation-history.js";
import { inputFileSchema, type InputFile } from "./input-file.js";
import { invocationResultMemberSchema, type InvocationResultMember } from "./invocation-result-member.js";

export type InlineSessionState = {
  /** Contains attributes that persist across a session and the values of those attributes. */
  sessionAttributes?: Record<string, string>;
  /** Contains attributes that persist across a session and the values of those attributes. */
  promptSessionAttributes?: Record<string, string>;
  /**
   * Contains information about the results from the action group invocation. For more information,
   * see Return control to the agent developer. If you include this field in the sessionState field,
   * the inputText field will be ignored.
   */
  returnControlInvocationResults?: InvocationResultMember[];
  /**
   * The identifier of the invocation of an action. This value must match the invocationId returned
   * in the InvokeInlineAgent response for the action whose results are provided in the
   * returnControlInvocationResults field. For more information, see Return control to the agent
   * developer.
   */
  invocationId?: string;
  /** Contains information about the files used by code interpreter. */
  files?: InputFile[];
  conversationHistory?: ConversationHistory;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inlineSessionStateSchema: Schema<InlineSessionState> = s.object<InlineSessionState>(
  {
    sessionAttributes: s.optional(s.record(s.string(), s.string())),
    promptSessionAttributes: s.optional(s.record(s.string(), s.string())),
    returnControlInvocationResults: s.optional(s.array(s.lazy(() => invocationResultMemberSchema))),
    invocationId: s.optional(s.string()),
    files: s.optional(s.array(s.lazy(() => inputFileSchema))),
    conversationHistory: s.optional(s.lazy(() => conversationHistorySchema)),
  },
  { additionalProperties: s.json() },
);
