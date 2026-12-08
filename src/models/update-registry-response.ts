import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { approvalConfigurationSchema, type ApprovalConfiguration } from "./approval-configuration.js";
import { authorizerConfigurationSchema, type AuthorizerConfiguration } from "./authorizer-configuration.js";
import {
  authorizerTypeUpdateRegistryResponseSchema,
  type AuthorizerTypeUpdateRegistryResponse,
} from "./authorizer-type-update-registry-response.js";
import {
  statusUpdateRegistryResponseSchema,
  type StatusUpdateRegistryResponse,
} from "./status-update-registry-response.js";

export type UpdateRegistryResponse = {
  /** The name of the updated registry. */
  name: string;
  /** The description of the updated registry. */
  description?: string;
  /** The unique identifier of the updated registry. */
  registryId: string;
  /** The Amazon Resource Name (ARN) of the updated registry. */
  registryArn: string;
  /**
   * The type of authorizer used by the updated registry. This controls the authorization method for
   * the Search and Invoke APIs used by consumers. CUSTOM_JWT - Authorize with a bearer token.
   * AWS_IAM - Authorize with your Amazon Web Services IAM credentials.
   */
  authorizerType?: AuthorizerTypeUpdateRegistryResponse;
  /** Exactly one member is set. */
  authorizerConfiguration?: AuthorizerConfiguration;
  approvalConfiguration?: ApprovalConfiguration;
  /**
   * The current status of the updated registry. Possible values include CREATING, READY, UPDATING,
   * CREATE_FAILED, UPDATE_FAILED, DELETING, and DELETE_FAILED.
   */
  status: StatusUpdateRegistryResponse;
  /** The reason for the current status of the updated registry. */
  statusReason?: string;
  /** The timestamp when the registry was created. */
  createdAt: Date;
  /** The timestamp when the registry was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRegistryResponseSchema: Schema<UpdateRegistryResponse> = s.object<UpdateRegistryResponse>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    registryId: s.string(),
    registryArn: s.string(),
    authorizerType: s.optional(s.lazy(() => authorizerTypeUpdateRegistryResponseSchema)),
    authorizerConfiguration: s.optional(s.lazy(() => authorizerConfigurationSchema)),
    approvalConfiguration: s.optional(s.lazy(() => approvalConfigurationSchema)),
    status: statusUpdateRegistryResponseSchema,
    statusReason: s.optional(s.string()),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
