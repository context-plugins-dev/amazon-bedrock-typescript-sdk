import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agenticRetrieveMessageContentSchema,
  type AgenticRetrieveMessageContent,
} from "./agentic-retrieve-message-content.js";
import {
  agenticRetrieveSourceRetrieverSchema,
  type AgenticRetrieveSourceRetriever,
} from "./agentic-retrieve-source-retriever.js";

export type AgenticRetrieveActionDetails = {
  inputQuery: AgenticRetrieveMessageContent;
  /** The list of source retrievers targeted by this action. */
  sourceRetrievers: AgenticRetrieveSourceRetriever[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveActionDetailsSchema: Schema<AgenticRetrieveActionDetails> =
  s.object<AgenticRetrieveActionDetails>(
    {
      inputQuery: agenticRetrieveMessageContentSchema,
      sourceRetrievers: s.array(s.lazy(() => agenticRetrieveSourceRetrieverSchema)),
    },
    { additionalProperties: s.json() },
  );
