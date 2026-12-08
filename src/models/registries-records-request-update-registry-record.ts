import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  descriptorTypeRegistriesRecordsRequestUpdateRegistryRecordSchema,
  type DescriptorTypeRegistriesRecordsRequestUpdateRegistryRecord,
} from "./descriptor-type-registries-records-request-update-registry-record.js";
import { updatedDescriptionSchema, type UpdatedDescription } from "./updated-description.js";
import { updatedDescriptorsSchema, type UpdatedDescriptors } from "./updated-descriptors.js";
import {
  updatedSynchronizationConfigurationSchema,
  type UpdatedSynchronizationConfiguration,
} from "./updated-synchronization-configuration.js";
import {
  updatedSynchronizationTypeSchema,
  type UpdatedSynchronizationType,
} from "./updated-synchronization-type.js";

export type RegistriesRecordsRequestUpdateRegistryRecord = {
  /** The updated name for the registry record. */
  name?: string;
  description?: UpdatedDescription;
  /**
   * The updated descriptor type for the registry record. Changing the descriptor type may require
   * updating the descriptors field to match the new type's schema requirements.
   */
  descriptorType?: DescriptorTypeRegistriesRecordsRequestUpdateRegistryRecord;
  descriptors?: UpdatedDescriptors;
  /**
   * The version of the registry record for optimistic locking. If provided, it must match the
   * current version of the record. The service automatically increments the version after a
   * successful update.
   */
  recordVersion?: string;
  synchronizationType?: UpdatedSynchronizationType;
  synchronizationConfiguration?: UpdatedSynchronizationConfiguration;
  /**
   * Whether to trigger synchronization using the stored or provided configuration. When set to
   * true, the service will synchronize the record metadata from the configured external source.
   */
  triggerSynchronization?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registriesRecordsRequestUpdateRegistryRecordSchema: Schema<RegistriesRecordsRequestUpdateRegistryRecord> =
  s.object<RegistriesRecordsRequestUpdateRegistryRecord>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.lazy(() => updatedDescriptionSchema)),
      descriptorType: s.optional(
        s.lazy(() => descriptorTypeRegistriesRecordsRequestUpdateRegistryRecordSchema),
      ),
      descriptors: s.optional(s.lazy(() => updatedDescriptorsSchema)),
      recordVersion: s.optional(s.string()),
      synchronizationType: s.optional(s.lazy(() => updatedSynchronizationTypeSchema)),
      synchronizationConfiguration: s.optional(s.lazy(() => updatedSynchronizationConfigurationSchema)),
      triggerSynchronization: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
