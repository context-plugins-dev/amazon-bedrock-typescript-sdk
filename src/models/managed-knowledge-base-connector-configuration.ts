import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deletionProtectionConfigurationSchema,
  type DeletionProtectionConfiguration,
} from "./deletion-protection-configuration.js";
import {
  mediaExtractionConfigurationSchema,
  type MediaExtractionConfiguration,
} from "./media-extraction-configuration.js";
import { syncScheduleSchema, type SyncSchedule } from "./sync-schedule.js";

export type ManagedKnowledgeBaseConnectorConfiguration = {
  deletionProtectionConfiguration?: DeletionProtectionConfiguration;
  mediaExtractionConfiguration?: MediaExtractionConfiguration;
  /** Connector-specific parameters. For more information, see Connect a data source. */
  connectorParameters?: Record<string, unknown>;
  /** Exactly one member is set. */
  syncSchedule?: SyncSchedule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedKnowledgeBaseConnectorConfigurationSchema: Schema<ManagedKnowledgeBaseConnectorConfiguration> =
  s.object<ManagedKnowledgeBaseConnectorConfiguration>(
    {
      deletionProtectionConfiguration: s.optional(s.lazy(() => deletionProtectionConfigurationSchema)),
      mediaExtractionConfiguration: s.optional(s.lazy(() => mediaExtractionConfigurationSchema)),
      connectorParameters: s.optional(s.record(s.string(), s.unknown())),
      syncSchedule: s.optional(s.lazy(() => syncScheduleSchema)),
    },
    { additionalProperties: s.json() },
  );
