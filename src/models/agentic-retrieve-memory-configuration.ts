import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agenticRetrieveMemoryRetrievalConfigSchema,
  type AgenticRetrieveMemoryRetrievalConfig,
} from "./agentic-retrieve-memory-retrieval-config.js";
import {
  agenticRetrieveMemorySessionBindingSchema,
  type AgenticRetrieveMemorySessionBinding,
} from "./agentic-retrieve-memory-session-binding.js";
import { persistenceModeSchema, type PersistenceMode } from "./persistence-mode.js";

export type AgenticRetrieveMemoryConfiguration = {
  /**
   * The identifier of the AgentCore Memory resource to use. The resource must exist in your account
   * and be in the ACTIVE state.
   */
  memoryId: string;
  sessionBinding?: AgenticRetrieveMemorySessionBinding;
  /**
   * Specifies the long-term memory configuration the agent can retrieve from. The agent decides
   * whether to retrieve and composes its own query. This field currently accepts at most one entry.
   */
  retrievalConfigs?: AgenticRetrieveMemoryRetrievalConfig[];
  /**
   * Specifies whether the agent-generated answer is written back to the given short-term memory
   * session, and applies only when sessionBinding is set. Valid values: DEFAULT (default) –
   * Specifies that the question and the agent-generated answer are persisted to the session as a
   * single event. This value requires generateResponse to be true. NONE – Specifies that the
   * session is left unchanged.
   */
  persistenceMode?: PersistenceMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveMemoryConfigurationSchema: Schema<AgenticRetrieveMemoryConfiguration> =
  s.object<AgenticRetrieveMemoryConfiguration>(
    {
      memoryId: s.string(),
      sessionBinding: s.optional(s.lazy(() => agenticRetrieveMemorySessionBindingSchema)),
      retrievalConfigs: s.optional(s.array(s.lazy(() => agenticRetrieveMemoryRetrievalConfigSchema))),
      persistenceMode: s.optional(s.lazy(() => persistenceModeSchema)),
    },
    { additionalProperties: s.json() },
  );
