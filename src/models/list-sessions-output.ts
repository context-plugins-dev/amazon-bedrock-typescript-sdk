import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreSessionSummarySchema,
  type BedrockAgentcoreSessionSummary,
} from "./bedrock-agentcore-session-summary.js";

export type ListSessionsOutput = {
  /** The list of session summaries that match the specified criteria. */
  sessionSummaries: BedrockAgentcoreSessionSummary[];
  /**
   * The token to use in a subsequent request to get the next set of results. This value is null
   * when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSessionsOutputSchema: Schema<ListSessionsOutput> = s.object<ListSessionsOutput>(
  {
    sessionSummaries: s.array(s.lazy(() => bedrockAgentcoreSessionSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
