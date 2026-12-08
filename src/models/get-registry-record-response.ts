import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  descriptorTypeAmazonBedrockRecordsApiSchema,
  type DescriptorTypeAmazonBedrockRecordsApi,
} from "./descriptor-type-amazon-bedrock-records-api.js";
import { descriptorsSchema, type Descriptors } from "./descriptors.js";
import {
  statusGetRegistryRecordResponseSchema,
  type StatusGetRegistryRecordResponse,
} from "./status-get-registry-record-response.js";
import {
  synchronizationConfigurationSchema,
  type SynchronizationConfiguration,
} from "./synchronization-configuration.js";
import { synchronizationTypeSchema, type SynchronizationType } from "./synchronization-type.js";

export type GetRegistryRecordResponse = {
  /** The Amazon Resource Name (ARN) of the registry that contains the record. */
  registryArn: string;
  /** The Amazon Resource Name (ARN) of the registry record. */
  recordArn: string;
  /** The unique identifier of the registry record. */
  recordId: string;
  /** The name of the registry record. */
  name: string;
  /** The description of the registry record. */
  description?: string;
  /**
   * The descriptor type of the registry record. Possible values are MCP, A2A, CUSTOM, and
   * AGENT_SKILLS.
   */
  descriptorType: DescriptorTypeAmazonBedrockRecordsApi;
  descriptors: Descriptors;
  /** The version of the registry record. */
  recordVersion?: string;
  /**
   * The current status of the registry record. Possible values include CREATING, DRAFT, APPROVED,
   * PENDING_APPROVAL, REJECTED, DEPRECATED, UPDATING, CREATE_FAILED, and UPDATE_FAILED. A record
   * transitions from CREATING to DRAFT, then to PENDING_APPROVAL (via
   * SubmitRegistryRecordForApproval), and finally to APPROVED upon approval.
   */
  status: StatusGetRegistryRecordResponse;
  /** The timestamp when the registry record was created. */
  createdAt: Date;
  /** The timestamp when the registry record was last updated. */
  updatedAt: Date;
  /** The reason for the current status, typically set when the status is a failure state. */
  statusReason?: string;
  /** The type of synchronization used for this record. */
  synchronizationType?: SynchronizationType;
  synchronizationConfiguration?: SynchronizationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRegistryRecordResponseSchema: Schema<GetRegistryRecordResponse> =
  s.object<GetRegistryRecordResponse>(
    {
      registryArn: s.string(),
      recordArn: s.string(),
      recordId: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      descriptorType: descriptorTypeAmazonBedrockRecordsApiSchema,
      descriptors: descriptorsSchema,
      recordVersion: s.optional(s.string()),
      status: statusGetRegistryRecordResponseSchema,
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      statusReason: s.optional(s.string()),
      synchronizationType: s.optional(s.lazy(() => synchronizationTypeSchema)),
      synchronizationConfiguration: s.optional(s.lazy(() => synchronizationConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
