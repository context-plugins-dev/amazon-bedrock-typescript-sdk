import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  descriptorTypeAmazonBedrockRecordsApiSchema,
  type DescriptorTypeAmazonBedrockRecordsApi,
} from "./descriptor-type-amazon-bedrock-records-api.js";
import {
  statusAmazonBedrockRecordsApiSchema,
  type StatusAmazonBedrockRecordsApi,
} from "./status-amazon-bedrock-records-api.js";

export type BedrockAgentcoreControlRegistryRecordSummary = {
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
  /** The version of the registry record. */
  recordVersion: string;
  /**
   * The current status of the registry record. Possible values include CREATING, DRAFT, APPROVED,
   * PENDING_APPROVAL, REJECTED, DEPRECATED, UPDATING, CREATE_FAILED, and UPDATE_FAILED.
   */
  status: StatusAmazonBedrockRecordsApi;
  /** The timestamp when the registry record was created. */
  createdAt: Date;
  /** The timestamp when the registry record was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreControlRegistryRecordSummarySchema: Schema<BedrockAgentcoreControlRegistryRecordSummary> =
  s.object<BedrockAgentcoreControlRegistryRecordSummary>(
    {
      registryArn: s.string(),
      recordArn: s.string(),
      recordId: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      descriptorType: descriptorTypeAmazonBedrockRecordsApiSchema,
      recordVersion: s.string(),
      status: statusAmazonBedrockRecordsApiSchema,
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
