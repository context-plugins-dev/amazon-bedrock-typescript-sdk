import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  harnessAgentCoreMemoryConfigurationSchema,
  type HarnessAgentCoreMemoryConfiguration,
} from "./harness-agent-core-memory-configuration.js";
import {
  harnessManagedMemoryConfigurationSchema,
  type HarnessManagedMemoryConfiguration,
} from "./harness-managed-memory-configuration.js";

/** Exactly one member is set. */
export type HarnessMemoryConfiguration = {
  agentCoreMemoryConfiguration?: HarnessAgentCoreMemoryConfiguration;
  managedMemoryConfiguration?: HarnessManagedMemoryConfiguration;
  disabled?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessMemoryConfigurationSchema: Schema<HarnessMemoryConfiguration> =
  s.object<HarnessMemoryConfiguration>(
    {
      agentCoreMemoryConfiguration: s.optional(s.lazy(() => harnessAgentCoreMemoryConfigurationSchema)),
      managedMemoryConfiguration: s.optional(s.lazy(() => harnessManagedMemoryConfigurationSchema)),
      disabled: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
