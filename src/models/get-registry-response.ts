import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { approvalConfigurationSchema, type ApprovalConfiguration } from "./approval-configuration.js";
import { authorizerConfigurationSchema, type AuthorizerConfiguration } from "./authorizer-configuration.js";
import {
  authorizerTypeAmazonBedrockRegistriesApiSchema,
  type AuthorizerTypeAmazonBedrockRegistriesApi,
} from "./authorizer-type-amazon-bedrock-registries-api.js";
import { statusVariantQjijslSchema, type StatusVariantQjijsl } from "./status-variant-qjijsl.js";

export type GetRegistryResponse = {
  /** The name of the registry. */
  name: string;
  /** The description of the registry. */
  description?: string;
  /** The unique identifier of the registry. */
  registryId: string;
  /** The Amazon Resource Name (ARN) of the registry. */
  registryArn: string;
  /**
   * The type of authorizer used by the registry. This controls the authorization method for the
   * Search and Invoke APIs used by consumers. CUSTOM_JWT - Authorize with a bearer token. AWS_IAM -
   * Authorize with your Amazon Web Services IAM credentials.
   */
  authorizerType?: AuthorizerTypeAmazonBedrockRegistriesApi;
  /** Exactly one member is set. */
  authorizerConfiguration?: AuthorizerConfiguration;
  approvalConfiguration?: ApprovalConfiguration;
  /**
   * The current status of the registry. Possible values include CREATING, READY, UPDATING,
   * CREATE_FAILED, UPDATE_FAILED, DELETING, and DELETE_FAILED.
   */
  status: StatusVariantQjijsl;
  /** The reason for the current status, typically set when the status is a failure state. */
  statusReason?: string;
  /** The timestamp when the registry was created. */
  createdAt: Date;
  /** The timestamp when the registry was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRegistryResponseSchema: Schema<GetRegistryResponse> = s.object<GetRegistryResponse>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    registryId: s.string(),
    registryArn: s.string(),
    authorizerType: s.optional(s.lazy(() => authorizerTypeAmazonBedrockRegistriesApiSchema)),
    authorizerConfiguration: s.optional(s.lazy(() => authorizerConfigurationSchema)),
    approvalConfiguration: s.optional(s.lazy(() => approvalConfigurationSchema)),
    status: statusVariantQjijslSchema,
    statusReason: s.optional(s.string()),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
