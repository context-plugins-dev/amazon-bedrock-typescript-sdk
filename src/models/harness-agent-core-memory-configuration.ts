import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  harnessAgentCoreMemoryRetrievalConfigSchema,
  type HarnessAgentCoreMemoryRetrievalConfig,
} from "./harness-agent-core-memory-retrieval-config.js";

export type HarnessAgentCoreMemoryConfiguration = {
  /** The ARN of the AgentCore Memory resource. */
  arn: string;
  /** The actor ID for memory operations. */
  actorId?: string;
  /** The number of messages to retrieve from memory. */
  messagesCount?: number;
  /**
   * The retrieval configuration for long-term memory, mapping namespace path templates to retrieval
   * settings.
   */
  retrievalConfig?: Record<string, HarnessAgentCoreMemoryRetrievalConfig>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessAgentCoreMemoryConfigurationSchema: Schema<HarnessAgentCoreMemoryConfiguration> =
  s.object<HarnessAgentCoreMemoryConfiguration>(
    {
      arn: s.string(),
      actorId: s.optional(s.string()),
      messagesCount: s.optional(s.int()),
      retrievalConfig: s.optional(
        s.record(
          s.string(),
          s.lazy(() => harnessAgentCoreMemoryRetrievalConfigSchema),
        ),
      ),
    },
    { additionalProperties: s.json() },
  );
