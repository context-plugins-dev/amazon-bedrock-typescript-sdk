import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agenticRetrieveMessageContentSchema,
  type AgenticRetrieveMessageContent,
} from "./agentic-retrieve-message-content.js";

export type AgenticRetrieveMemoryRetrieveDetails = {
  inputQuery: AgenticRetrieveMessageContent;
  /** The identifier of the AgentCore Memory resource retrieved from. */
  memoryId: string;
  /**
   * The namespace prefix retrieved from, as supplied in the request. This field is present when the
   * request specified namespace.
   */
  namespace?: string;
  /**
   * The parent namespace retrieved from hierarchically, as supplied in the request. This field is
   * present when the request specified namespacePath.
   */
  namespacePath?: string;
  /** The extraction strategy that restricted retrieval, if the request specified one. */
  strategyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveMemoryRetrieveDetailsSchema: Schema<AgenticRetrieveMemoryRetrieveDetails> =
  s.object<AgenticRetrieveMemoryRetrieveDetails>(
    {
      inputQuery: agenticRetrieveMessageContentSchema,
      memoryId: s.string(),
      namespace: s.optional(s.string()),
      namespacePath: s.optional(s.string()),
      strategyId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
