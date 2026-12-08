import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { enabledMemoryTypeSchema, type EnabledMemoryType } from "./enabled-memory-type.js";
import {
  sessionSummaryConfigurationSchema,
  type SessionSummaryConfiguration,
} from "./session-summary-configuration.js";

export type MemoryConfiguration = {
  /** The type of memory that is stored. */
  enabledMemoryTypes: EnabledMemoryType[];
  /** The number of days the agent is configured to retain the conversational context. */
  storageDays?: number;
  sessionSummaryConfiguration?: SessionSummaryConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoryConfigurationSchema: Schema<MemoryConfiguration> = s.object<MemoryConfiguration>(
  {
    enabledMemoryTypes: s.array(s.lazy(() => enabledMemoryTypeSchema)),
    storageDays: s.optional(s.int()),
    sessionSummaryConfiguration: s.optional(s.lazy(() => sessionSummaryConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
