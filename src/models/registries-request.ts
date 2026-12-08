import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { approvalConfigurationSchema, type ApprovalConfiguration } from "./approval-configuration.js";
import { authorizerConfigurationSchema, type AuthorizerConfiguration } from "./authorizer-configuration.js";
import {
  authorizerTypeRegistriesRequestSchema,
  type AuthorizerTypeRegistriesRequest,
} from "./authorizer-type-registries-request.js";

export type RegistriesRequest = {
  /**
   * The name of the registry. The name must be unique within your account and can contain
   * alphanumeric characters and underscores.
   */
  name: string;
  /** A description of the registry. */
  description?: string;
  /**
   * The type of authorizer to use for the registry. This controls the authorization method for the
   * Search and Invoke APIs used by consumers, and does not affect the standard CRUDL APIs for
   * registry and registry record management used by administrators. CUSTOM_JWT - Authorize with a
   * bearer token. AWS_IAM - Authorize with your Amazon Web Services IAM credentials.
   */
  authorizerType?: AuthorizerTypeRegistriesRequest;
  /** Exactly one member is set. */
  authorizerConfiguration?: AuthorizerConfiguration;
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If you don't specify this field, a value is randomly generated for you. If this token
   * matches a previous request, the service ignores the request, but doesn't return an error. For
   * more information, see Ensuring idempotency.
   */
  clientToken?: string;
  approvalConfiguration?: ApprovalConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registriesRequestSchema: Schema<RegistriesRequest> = s.object<RegistriesRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    authorizerType: s.optional(s.lazy(() => authorizerTypeRegistriesRequestSchema)),
    authorizerConfiguration: s.optional(s.lazy(() => authorizerConfigurationSchema)),
    clientToken: s.optional(s.string()),
    approvalConfiguration: s.optional(s.lazy(() => approvalConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
