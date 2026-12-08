import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agenticRetrieveConfigurationSchema,
  type AgenticRetrieveConfiguration,
} from "./agentic-retrieve-configuration.js";
import {
  agenticRetrieveInstructionConfigurationSchema,
  type AgenticRetrieveInstructionConfiguration,
} from "./agentic-retrieve-instruction-configuration.js";
import {
  agenticRetrieveMemoryConfigurationSchema,
  type AgenticRetrieveMemoryConfiguration,
} from "./agentic-retrieve-memory-configuration.js";
import { agenticRetrieveMessageSchema, type AgenticRetrieveMessage } from "./agentic-retrieve-message.js";
import {
  agenticRetrievePolicyConfigurationSchema,
  type AgenticRetrievePolicyConfiguration,
} from "./agentic-retrieve-policy-configuration.js";
import { agenticRetrieverSchema, type AgenticRetriever } from "./agentic-retriever.js";
import { userContextSchema, type UserContext } from "./user-context.js";

export type AgenticRetrieveStreamRequest = {
  /** The list of messages for the agentic retrieval conversation. */
  messages: AgenticRetrieveMessage[];
  /** The list of retrievers to use for agentic retrieval. */
  retrievers: AgenticRetriever[];
  agenticRetrieveConfiguration: AgenticRetrieveConfiguration;
  policyConfiguration?: AgenticRetrievePolicyConfiguration;
  /** Opaque continuation token for paginated results. */
  nextToken?: string;
  userContext?: UserContext;
  memoryConfiguration?: AgenticRetrieveMemoryConfiguration;
  retrievalInstructionConfiguration?: AgenticRetrieveInstructionConfiguration;
  /** Whether to generate a response based on the retrieved results. */
  generateResponse?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveStreamRequestSchema: Schema<AgenticRetrieveStreamRequest> =
  s.object<AgenticRetrieveStreamRequest>(
    {
      messages: s.array(s.lazy(() => agenticRetrieveMessageSchema)),
      retrievers: s.array(s.lazy(() => agenticRetrieverSchema)),
      agenticRetrieveConfiguration: agenticRetrieveConfigurationSchema,
      policyConfiguration: s.optional(s.lazy(() => agenticRetrievePolicyConfigurationSchema)),
      nextToken: s.optional(s.string()),
      userContext: s.optional(s.lazy(() => userContextSchema)),
      memoryConfiguration: s.optional(s.lazy(() => agenticRetrieveMemoryConfigurationSchema)),
      retrievalInstructionConfiguration: s.optional(
        s.lazy(() => agenticRetrieveInstructionConfigurationSchema),
      ),
      generateResponse: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
