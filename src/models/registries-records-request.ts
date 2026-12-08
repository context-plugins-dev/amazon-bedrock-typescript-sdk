import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  descriptorTypeRegistriesRecordsRequestSchema,
  type DescriptorTypeRegistriesRecordsRequest,
} from "./descriptor-type-registries-records-request.js";
import { descriptorsSchema, type Descriptors } from "./descriptors.js";
import {
  synchronizationConfigurationSchema,
  type SynchronizationConfiguration,
} from "./synchronization-configuration.js";
import {
  synchronizationTypeRegistriesRecordsRequestSchema,
  type SynchronizationTypeRegistriesRecordsRequest,
} from "./synchronization-type-registries-records-request.js";

export type RegistriesRecordsRequest = {
  /** The name of the registry record. */
  name: string;
  /** A description of the registry record. */
  description?: string;
  /**
   * The descriptor type of the registry record. MCP - Model Context Protocol descriptor for
   * MCP-compatible servers and tools. A2A - Agent-to-Agent protocol descriptor. CUSTOM - Custom
   * descriptor type for resources such as APIs, Lambda functions, or servers not conforming to a
   * standard protocol. AGENT_SKILLS - Agent skills descriptor for defining agent skill definitions.
   */
  descriptorType: DescriptorTypeRegistriesRecordsRequest;
  descriptors?: Descriptors;
  /**
   * The version of the registry record. Use this to track different versions of the record's
   * content.
   */
  recordVersion?: string;
  /**
   * The type of synchronization to use for keeping the record metadata up to date from an external
   * source. Possible values include FROM_URL and NONE.
   */
  synchronizationType?: SynchronizationTypeRegistriesRecordsRequest;
  synchronizationConfiguration?: SynchronizationConfiguration;
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If you don't specify this field, a value is randomly generated for you. If this token
   * matches a previous request, the service ignores the request, but doesn't return an error. For
   * more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registriesRecordsRequestSchema: Schema<RegistriesRecordsRequest> =
  s.object<RegistriesRecordsRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      descriptorType: descriptorTypeRegistriesRecordsRequestSchema,
      descriptors: s.optional(s.lazy(() => descriptorsSchema)),
      recordVersion: s.optional(s.string()),
      synchronizationType: s.optional(s.lazy(() => synchronizationTypeRegistriesRecordsRequestSchema)),
      synchronizationConfiguration: s.optional(s.lazy(() => synchronizationConfigurationSchema)),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
