import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  descriptorTypeUpdateRegistryRecordResponseSchema,
  type DescriptorTypeUpdateRegistryRecordResponse,
} from "./descriptor-type-update-registry-record-response.js";
import { descriptorsSchema, type Descriptors } from "./descriptors.js";
import {
  statusUpdateRegistryRecordResponseSchema,
  type StatusUpdateRegistryRecordResponse,
} from "./status-update-registry-record-response.js";
import {
  synchronizationConfigurationSchema,
  type SynchronizationConfiguration,
} from "./synchronization-configuration.js";
import {
  synchronizationTypeUpdateRegistryRecordResponseSchema,
  type SynchronizationTypeUpdateRegistryRecordResponse,
} from "./synchronization-type-update-registry-record-response.js";

export type UpdateRegistryRecordResponse = {
  /** The Amazon Resource Name (ARN) of the registry that contains the updated record. */
  registryArn: string;
  /** The Amazon Resource Name (ARN) of the updated registry record. */
  recordArn: string;
  /** The unique identifier of the updated registry record. */
  recordId: string;
  /** The name of the updated registry record. */
  name: string;
  /** The description of the updated registry record. */
  description?: string;
  /**
   * The descriptor type of the updated registry record. Possible values are MCP, A2A, CUSTOM, and
   * AGENT_SKILLS.
   */
  descriptorType: DescriptorTypeUpdateRegistryRecordResponse;
  descriptors: Descriptors;
  /** The version of the updated registry record. */
  recordVersion?: string;
  /**
   * The current status of the updated registry record. Possible values include CREATING, DRAFT,
   * APPROVED, PENDING_APPROVAL, REJECTED, DEPRECATED, UPDATING, CREATE_FAILED, and UPDATE_FAILED.
   */
  status: StatusUpdateRegistryRecordResponse;
  /** The timestamp when the registry record was created. */
  createdAt: Date;
  /** The timestamp when the registry record was last updated. */
  updatedAt: Date;
  /** The reason for the current status of the updated registry record. */
  statusReason?: string;
  /** The synchronization type of the updated registry record. */
  synchronizationType?: SynchronizationTypeUpdateRegistryRecordResponse;
  synchronizationConfiguration?: SynchronizationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRegistryRecordResponseSchema: Schema<UpdateRegistryRecordResponse> =
  s.object<UpdateRegistryRecordResponse>(
    {
      registryArn: s.string(),
      recordArn: s.string(),
      recordId: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      descriptorType: descriptorTypeUpdateRegistryRecordResponseSchema,
      descriptors: descriptorsSchema,
      recordVersion: s.optional(s.string()),
      status: statusUpdateRegistryRecordResponseSchema,
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      statusReason: s.optional(s.string()),
      synchronizationType: s.optional(s.lazy(() => synchronizationTypeUpdateRegistryRecordResponseSchema)),
      synchronizationConfiguration: s.optional(s.lazy(() => synchronizationConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
