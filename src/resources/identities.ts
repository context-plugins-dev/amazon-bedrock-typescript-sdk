import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  bedrockAgentcoreControlValidationExceptionSchema,
  type BedrockAgentcoreControlValidationException,
} from "../models/bedrock-agentcore-control-validation-exception.js";
import {
  bedrockAgentcoreValidationExceptionSchema,
  type BedrockAgentcoreValidationException,
} from "../models/bedrock-agentcore-validation-exception.js";
import {
  concurrentModificationExceptionSchema,
  type ConcurrentModificationException,
} from "../models/concurrent-modification-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createApiKeyCredentialProviderResponseSchema,
  type CreateApiKeyCredentialProviderResponse,
} from "../models/create-api-key-credential-provider-response.js";
import {
  createConsentPortalResponseSchema,
  type CreateConsentPortalResponse,
} from "../models/create-consent-portal-response.js";
import {
  createOauth2CredentialProviderResponseSchema,
  type CreateOauth2CredentialProviderResponse,
} from "../models/create-oauth2-credential-provider-response.js";
import {
  createPaymentCredentialProviderResponseSchema,
  type CreatePaymentCredentialProviderResponse,
} from "../models/create-payment-credential-provider-response.js";
import {
  createWorkloadIdentityResponseSchema,
  type CreateWorkloadIdentityResponse,
} from "../models/create-workload-identity-response.js";
import { decryptionFailureSchema, type DecryptionFailure } from "../models/decryption-failure.js";
import {
  getApiKeyCredentialProviderResponseSchema,
  type GetApiKeyCredentialProviderResponse,
} from "../models/get-api-key-credential-provider-response.js";
import {
  getConsentPortalResponseSchema,
  type GetConsentPortalResponse,
} from "../models/get-consent-portal-response.js";
import {
  getOauth2CredentialProviderResponseSchema,
  type GetOauth2CredentialProviderResponse,
} from "../models/get-oauth2-credential-provider-response.js";
import {
  getPaymentCredentialProviderResponseSchema,
  type GetPaymentCredentialProviderResponse,
} from "../models/get-payment-credential-provider-response.js";
import {
  getResourceApiKeyResponseSchema,
  type GetResourceApiKeyResponse,
} from "../models/get-resource-api-key-response.js";
import {
  getResourceOauth2TokenResponseSchema,
  type GetResourceOauth2TokenResponse,
} from "../models/get-resource-oauth2-token-response.js";
import {
  getResourcePaymentTokenResponseSchema,
  type GetResourcePaymentTokenResponse,
} from "../models/get-resource-payment-token-response.js";
import {
  getTokenVaultResponseSchema,
  type GetTokenVaultResponse,
} from "../models/get-token-vault-response.js";
import {
  getWorkloadAccessTokenForJwtResponseSchema,
  type GetWorkloadAccessTokenForJwtResponse,
} from "../models/get-workload-access-token-for-jwt-response.js";
import {
  getWorkloadAccessTokenForUserIdResponseSchema,
  type GetWorkloadAccessTokenForUserIdResponse,
} from "../models/get-workload-access-token-for-user-id-response.js";
import {
  getWorkloadAccessTokenResponseSchema,
  type GetWorkloadAccessTokenResponse,
} from "../models/get-workload-access-token-response.js";
import {
  getWorkloadIdentityResponseSchema,
  type GetWorkloadIdentityResponse,
} from "../models/get-workload-identity-response.js";
import {
  identitiesApiKeyRequestSchema,
  type IdentitiesApiKeyRequest,
} from "../models/identities-api-key-request.js";
import {
  identitiesCompleteResourceTokenAuthRequestSchema,
  type IdentitiesCompleteResourceTokenAuthRequest,
} from "../models/identities-complete-resource-token-auth-request.js";
import {
  identitiesCreateApiKeyCredentialProviderRequestSchema,
  type IdentitiesCreateApiKeyCredentialProviderRequest,
} from "../models/identities-create-api-key-credential-provider-request.js";
import {
  identitiesCreateConsentPortalRequestSchema,
  type IdentitiesCreateConsentPortalRequest,
} from "../models/identities-create-consent-portal-request.js";
import {
  identitiesCreateOauth2CredentialProviderRequestSchema,
  type IdentitiesCreateOauth2CredentialProviderRequest,
} from "../models/identities-create-oauth2-credential-provider-request.js";
import {
  identitiesCreatePaymentCredentialProviderRequestSchema,
  type IdentitiesCreatePaymentCredentialProviderRequest,
} from "../models/identities-create-payment-credential-provider-request.js";
import {
  identitiesCreateWorkloadIdentityRequestSchema,
  type IdentitiesCreateWorkloadIdentityRequest,
} from "../models/identities-create-workload-identity-request.js";
import {
  identitiesDeleteApiKeyCredentialProviderRequestSchema,
  type IdentitiesDeleteApiKeyCredentialProviderRequest,
} from "../models/identities-delete-api-key-credential-provider-request.js";
import {
  identitiesDeleteConsentPortalRequestSchema,
  type IdentitiesDeleteConsentPortalRequest,
} from "../models/identities-delete-consent-portal-request.js";
import {
  identitiesDeleteOauth2CredentialProviderRequestSchema,
  type IdentitiesDeleteOauth2CredentialProviderRequest,
} from "../models/identities-delete-oauth2-credential-provider-request.js";
import {
  identitiesDeletePaymentCredentialProviderRequestSchema,
  type IdentitiesDeletePaymentCredentialProviderRequest,
} from "../models/identities-delete-payment-credential-provider-request.js";
import {
  identitiesDeleteWorkloadIdentityRequestSchema,
  type IdentitiesDeleteWorkloadIdentityRequest,
} from "../models/identities-delete-workload-identity-request.js";
import {
  identitiesGetApiKeyCredentialProviderRequestSchema,
  type IdentitiesGetApiKeyCredentialProviderRequest,
} from "../models/identities-get-api-key-credential-provider-request.js";
import {
  identitiesGetConsentPortalRequestSchema,
  type IdentitiesGetConsentPortalRequest,
} from "../models/identities-get-consent-portal-request.js";
import {
  identitiesGetOauth2CredentialProviderRequestSchema,
  type IdentitiesGetOauth2CredentialProviderRequest,
} from "../models/identities-get-oauth2-credential-provider-request.js";
import {
  identitiesGetPaymentCredentialProviderRequestSchema,
  type IdentitiesGetPaymentCredentialProviderRequest,
} from "../models/identities-get-payment-credential-provider-request.js";
import {
  identitiesGetTokenVaultRequestSchema,
  type IdentitiesGetTokenVaultRequest,
} from "../models/identities-get-token-vault-request.js";
import {
  identitiesGetWorkloadAccessTokenForJwtRequestSchema,
  type IdentitiesGetWorkloadAccessTokenForJwtRequest,
} from "../models/identities-get-workload-access-token-for-jwt-request.js";
import {
  identitiesGetWorkloadAccessTokenForUserIdRequestSchema,
  type IdentitiesGetWorkloadAccessTokenForUserIdRequest,
} from "../models/identities-get-workload-access-token-for-user-id-request.js";
import {
  identitiesGetWorkloadAccessTokenRequestSchema,
  type IdentitiesGetWorkloadAccessTokenRequest,
} from "../models/identities-get-workload-access-token-request.js";
import {
  identitiesGetWorkloadIdentityRequestSchema,
  type IdentitiesGetWorkloadIdentityRequest,
} from "../models/identities-get-workload-identity-request.js";
import {
  identitiesListApiKeyCredentialProvidersRequestSchema,
  type IdentitiesListApiKeyCredentialProvidersRequest,
} from "../models/identities-list-api-key-credential-providers-request.js";
import {
  identitiesListConsentPortalsRequestSchema,
  type IdentitiesListConsentPortalsRequest,
} from "../models/identities-list-consent-portals-request.js";
import {
  identitiesListOauth2CredentialProvidersRequestSchema,
  type IdentitiesListOauth2CredentialProvidersRequest,
} from "../models/identities-list-oauth2-credential-providers-request.js";
import {
  identitiesListPaymentCredentialProvidersRequestSchema,
  type IdentitiesListPaymentCredentialProvidersRequest,
} from "../models/identities-list-payment-credential-providers-request.js";
import {
  identitiesListWorkloadIdentitiesRequestSchema,
  type IdentitiesListWorkloadIdentitiesRequest,
} from "../models/identities-list-workload-identities-request.js";
import {
  identitiesOauth2TokenRequestSchema,
  type IdentitiesOauth2TokenRequest,
} from "../models/identities-oauth2-token-request.js";
import {
  identitiesPaymentTokenRequestSchema,
  type IdentitiesPaymentTokenRequest,
} from "../models/identities-payment-token-request.js";
import {
  identitiesResetTokenVaultKeyMaterialRequestSchema,
  type IdentitiesResetTokenVaultKeyMaterialRequest,
} from "../models/identities-reset-token-vault-key-material-request.js";
import {
  identitiesSetTokenVaultCmkRequestSchema,
  type IdentitiesSetTokenVaultCmkRequest,
} from "../models/identities-set-token-vault-cmk-request.js";
import {
  identitiesUpdateApiKeyCredentialProviderRequestSchema,
  type IdentitiesUpdateApiKeyCredentialProviderRequest,
} from "../models/identities-update-api-key-credential-provider-request.js";
import {
  identitiesUpdateConsentPortalRequestSchema,
  type IdentitiesUpdateConsentPortalRequest,
} from "../models/identities-update-consent-portal-request.js";
import {
  identitiesUpdateOauth2CredentialProviderRequestSchema,
  type IdentitiesUpdateOauth2CredentialProviderRequest,
} from "../models/identities-update-oauth2-credential-provider-request.js";
import {
  identitiesUpdatePaymentCredentialProviderRequestSchema,
  type IdentitiesUpdatePaymentCredentialProviderRequest,
} from "../models/identities-update-payment-credential-provider-request.js";
import {
  identitiesUpdateWorkloadIdentityRequestSchema,
  type IdentitiesUpdateWorkloadIdentityRequest,
} from "../models/identities-update-workload-identity-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listApiKeyCredentialProvidersResponseSchema,
  type ListApiKeyCredentialProvidersResponse,
} from "../models/list-api-key-credential-providers-response.js";
import {
  listConsentPortalsResponseSchema,
  type ListConsentPortalsResponse,
} from "../models/list-consent-portals-response.js";
import {
  listOauth2CredentialProvidersResponseSchema,
  type ListOauth2CredentialProvidersResponse,
} from "../models/list-oauth2-credential-providers-response.js";
import {
  listPaymentCredentialProvidersResponseSchema,
  type ListPaymentCredentialProvidersResponse,
} from "../models/list-payment-credential-providers-response.js";
import {
  listWorkloadIdentitiesResponseSchema,
  type ListWorkloadIdentitiesResponse,
} from "../models/list-workload-identities-response.js";
import {
  resetTokenVaultKeyMaterialResponseSchema,
  type ResetTokenVaultKeyMaterialResponse,
} from "../models/reset-token-vault-key-material-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  setTokenVaultCmkResponseSchema,
  type SetTokenVaultCmkResponse,
} from "../models/set-token-vault-cmk-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  updateApiKeyCredentialProviderResponseSchema,
  type UpdateApiKeyCredentialProviderResponse,
} from "../models/update-api-key-credential-provider-response.js";
import {
  updateConsentPortalResponseSchema,
  type UpdateConsentPortalResponse,
} from "../models/update-consent-portal-response.js";
import {
  updateOauth2CredentialProviderResponseSchema,
  type UpdateOauth2CredentialProviderResponse,
} from "../models/update-oauth2-credential-provider-response.js";
import {
  updatePaymentCredentialProviderResponseSchema,
  type UpdatePaymentCredentialProviderResponse,
} from "../models/update-payment-credential-provider-response.js";
import {
  updateWorkloadIdentityResponseSchema,
  type UpdateWorkloadIdentityResponse,
} from "../models/update-workload-identity-response.js";
import type { Servers } from "../servers.js";

export class Identities {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Complete Resource Token Auth
   *
   * @remarks
   * Confirms the user authentication session for obtaining OAuth2.0 tokens for a resource.
   *
   * @returns Success
   *
   * @throws {@link Identities.CompleteResourceTokenAuthError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  completeResourceTokenAuth(
    request: Identities.CompleteResourceTokenAuthRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Identities.CompleteResourceTokenAuthError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/identities/CompleteResourceTokenAuth"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesCompleteResourceTokenAuthRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Identities.CompleteResourceTokenAuthError,
      },
      options,
    );
  }

  /**
   * Create Api Key Credential Provider
   *
   * @remarks
   * Creates a new API key credential provider.
   *
   * @returns Success
   *
   * @throws {@link Identities.CreateApiKeyCredentialProviderError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createApiKeyCredentialProvider(
    request: Identities.CreateApiKeyCredentialProviderRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateApiKeyCredentialProviderResponse, Identities.CreateApiKeyCredentialProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/identities/CreateApiKeyCredentialProvider",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesCreateApiKeyCredentialProviderRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createApiKeyCredentialProviderResponseSchema },
        errorFactory: Identities.CreateApiKeyCredentialProviderError,
      },
      options,
    );
  }

  /**
   * Create Consent Portal
   *
   * @remarks
   * Creates a new consent portal.
   *
   * @returns Success
   *
   * @throws {@link Identities.CreateConsentPortalError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createConsentPortal(
    request: Identities.CreateConsentPortalRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateConsentPortalResponse, Identities.CreateConsentPortalError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/identities/CreateConsentPortal"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesCreateConsentPortalRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createConsentPortalResponseSchema },
        errorFactory: Identities.CreateConsentPortalError,
      },
      options,
    );
  }

  /**
   * Create Oauth2Credential Provider
   *
   * @remarks
   * Creates a new OAuth2 credential provider.
   *
   * @returns Success
   *
   * @throws {@link Identities.CreateOauth2CredentialProviderError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createOauth2CredentialProvider(
    request: Identities.CreateOauth2CredentialProviderRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateOauth2CredentialProviderResponse, Identities.CreateOauth2CredentialProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/identities/CreateOauth2CredentialProvider",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesCreateOauth2CredentialProviderRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createOauth2CredentialProviderResponseSchema },
        errorFactory: Identities.CreateOauth2CredentialProviderError,
      },
      options,
    );
  }

  /**
   * Create Payment Credential Provider
   *
   * @remarks
   * Creates a new payment credential provider for storing authentication credentials used by
   * payment connectors to communicate with external payment providers.
   *
   * @returns Success
   *
   * @throws {@link Identities.CreatePaymentCredentialProviderError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPaymentCredentialProvider(
    request: Identities.CreatePaymentCredentialProviderRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreatePaymentCredentialProviderResponse, Identities.CreatePaymentCredentialProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/identities/CreatePaymentCredentialProvider",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesCreatePaymentCredentialProviderRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPaymentCredentialProviderResponseSchema },
        errorFactory: Identities.CreatePaymentCredentialProviderError,
      },
      options,
    );
  }

  /**
   * Create Workload Identity
   *
   * @remarks
   * Creates a new workload identity.
   *
   * @returns Success
   *
   * @throws {@link Identities.CreateWorkloadIdentityError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createWorkloadIdentity(
    request: Identities.CreateWorkloadIdentityRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateWorkloadIdentityResponse, Identities.CreateWorkloadIdentityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/identities/CreateWorkloadIdentity",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesCreateWorkloadIdentityRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createWorkloadIdentityResponseSchema },
        errorFactory: Identities.CreateWorkloadIdentityError,
      },
      options,
    );
  }

  /**
   * Delete Api Key Credential Provider
   *
   * @remarks
   * Deletes an API key credential provider.
   *
   * @returns Success
   *
   * @throws {@link Identities.DeleteApiKeyCredentialProviderError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteApiKeyCredentialProvider(
    request: Identities.DeleteApiKeyCredentialProviderRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Identities.DeleteApiKeyCredentialProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/identities/DeleteApiKeyCredentialProvider",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesDeleteApiKeyCredentialProviderRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Identities.DeleteApiKeyCredentialProviderError,
      },
      options,
    );
  }

  /**
   * Delete Consent Portal
   *
   * @remarks
   * Deletes a consent portal.
   *
   * @returns Success
   *
   * @throws {@link Identities.DeleteConsentPortalError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteConsentPortal(
    request: Identities.DeleteConsentPortalRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Identities.DeleteConsentPortalError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/identities/DeleteConsentPortal"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesDeleteConsentPortalRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Identities.DeleteConsentPortalError,
      },
      options,
    );
  }

  /**
   * Delete Oauth2Credential Provider
   *
   * @remarks
   * Deletes an OAuth2 credential provider.
   *
   * @returns Success
   *
   * @throws {@link Identities.DeleteOauth2CredentialProviderError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteOauth2CredentialProvider(
    request: Identities.DeleteOauth2CredentialProviderRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Identities.DeleteOauth2CredentialProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/identities/DeleteOauth2CredentialProvider",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesDeleteOauth2CredentialProviderRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Identities.DeleteOauth2CredentialProviderError,
      },
      options,
    );
  }

  /**
   * Delete Payment Credential Provider
   *
   * @remarks
   * Deletes a payment credential provider and its associated stored credentials.
   *
   * @returns Success
   *
   * @throws {@link Identities.DeletePaymentCredentialProviderError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePaymentCredentialProvider(
    request: Identities.DeletePaymentCredentialProviderRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Identities.DeletePaymentCredentialProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/identities/DeletePaymentCredentialProvider",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesDeletePaymentCredentialProviderRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Identities.DeletePaymentCredentialProviderError,
      },
      options,
    );
  }

  /**
   * Delete Workload Identity
   *
   * @remarks
   * Deletes a workload identity.
   *
   * @returns Success
   *
   * @throws {@link Identities.DeleteWorkloadIdentityError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteWorkloadIdentity(
    request: Identities.DeleteWorkloadIdentityRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Identities.DeleteWorkloadIdentityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/identities/DeleteWorkloadIdentity",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesDeleteWorkloadIdentityRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Identities.DeleteWorkloadIdentityError,
      },
      options,
    );
  }

  /**
   * Get Api Key Credential Provider
   *
   * @remarks
   * Retrieves information about an API key credential provider.
   *
   * @returns Success
   *
   * @throws {@link Identities.GetApiKeyCredentialProviderError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiKeyCredentialProvider(
    request: Identities.GetApiKeyCredentialProviderRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetApiKeyCredentialProviderResponse, Identities.GetApiKeyCredentialProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/identities/GetApiKeyCredentialProvider",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesGetApiKeyCredentialProviderRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getApiKeyCredentialProviderResponseSchema },
        errorFactory: Identities.GetApiKeyCredentialProviderError,
      },
      options,
    );
  }

  /**
   * Get Consent Portal
   *
   * @remarks
   * Retrieves information about a consent portal.
   *
   * @returns Success
   *
   * @throws {@link Identities.GetConsentPortalError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getConsentPortal(
    request: Identities.GetConsentPortalRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetConsentPortalResponse, Identities.GetConsentPortalError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/identities/GetConsentPortal"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesGetConsentPortalRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getConsentPortalResponseSchema },
        errorFactory: Identities.GetConsentPortalError,
      },
      options,
    );
  }

  /**
   * Get Oauth2Credential Provider
   *
   * @remarks
   * Retrieves information about an OAuth2 credential provider.
   *
   * @returns Success
   *
   * @throws {@link Identities.GetOauth2CredentialProviderError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOauth2CredentialProvider(
    request: Identities.GetOauth2CredentialProviderRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetOauth2CredentialProviderResponse, Identities.GetOauth2CredentialProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/identities/GetOauth2CredentialProvider",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesGetOauth2CredentialProviderRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getOauth2CredentialProviderResponseSchema },
        errorFactory: Identities.GetOauth2CredentialProviderError,
      },
      options,
    );
  }

  /**
   * Get Payment Credential Provider
   *
   * @remarks
   * Retrieves information about a specific payment credential provider.
   *
   * @returns Success
   *
   * @throws {@link Identities.GetPaymentCredentialProviderError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPaymentCredentialProvider(
    request: Identities.GetPaymentCredentialProviderRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetPaymentCredentialProviderResponse, Identities.GetPaymentCredentialProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/identities/GetPaymentCredentialProvider",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesGetPaymentCredentialProviderRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getPaymentCredentialProviderResponseSchema },
        errorFactory: Identities.GetPaymentCredentialProviderError,
      },
      options,
    );
  }

  /**
   * Get Resource Api Key
   *
   * @remarks
   * Retrieves the API key associated with an API key credential provider.
   *
   * @returns Success
   *
   * @throws {@link Identities.GetResourceApiKeyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getResourceApiKey(
    request: Identities.GetResourceApiKeyRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetResourceApiKeyResponse, Identities.GetResourceApiKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/identities/api-key"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesApiKeyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getResourceApiKeyResponseSchema },
        errorFactory: Identities.GetResourceApiKeyError,
      },
      options,
    );
  }

  /**
   * Get Resource Oauth2Token
   *
   * @remarks
   * Returns the OAuth 2.0 token of the provided resource.
   *
   * @returns Success
   *
   * @throws {@link Identities.GetResourceOauth2TokenError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getResourceOauth2Token(
    request: Identities.GetResourceOauth2TokenRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetResourceOauth2TokenResponse, Identities.GetResourceOauth2TokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/identities/oauth2/token"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesOauth2TokenRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getResourceOauth2TokenResponseSchema },
        errorFactory: Identities.GetResourceOauth2TokenError,
      },
      options,
    );
  }

  /**
   * Get Resource Payment Token
   *
   * @remarks
   * Generates authentication tokens for payment providers that use vendor-specific authentication
   * mechanisms.
   *
   * @returns Success
   *
   * @throws {@link Identities.GetResourcePaymentTokenError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getResourcePaymentToken(
    request: Identities.GetResourcePaymentTokenRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetResourcePaymentTokenResponse, Identities.GetResourcePaymentTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/identities/payment/token"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesPaymentTokenRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getResourcePaymentTokenResponseSchema },
        errorFactory: Identities.GetResourcePaymentTokenError,
      },
      options,
    );
  }

  /**
   * Get Token Vault
   *
   * @remarks
   * Retrieves information about a token vault.
   *
   * @returns Success
   *
   * @throws {@link Identities.GetTokenVaultError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTokenVault(
    request: Identities.GetTokenVaultRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetTokenVaultResponse, Identities.GetTokenVaultError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/identities/get-token-vault"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesGetTokenVaultRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getTokenVaultResponseSchema },
        errorFactory: Identities.GetTokenVaultError,
      },
      options,
    );
  }

  /**
   * Get Workload Access Token
   *
   * @remarks
   * Obtains a workload access token for agentic workloads not acting on behalf of a user.
   *
   * @returns Success
   *
   * @throws {@link Identities.GetWorkloadAccessTokenError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWorkloadAccessToken(
    request: Identities.GetWorkloadAccessTokenRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetWorkloadAccessTokenResponse, Identities.GetWorkloadAccessTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/identities/GetWorkloadAccessToken"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesGetWorkloadAccessTokenRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getWorkloadAccessTokenResponseSchema },
        errorFactory: Identities.GetWorkloadAccessTokenError,
      },
      options,
    );
  }

  /**
   * Get Workload Access Token For JWT
   *
   * @remarks
   * Obtains a workload access token for agentic workloads acting on behalf of a user, using a JWT
   * token.
   *
   * @returns Success
   *
   * @throws {@link Identities.GetWorkloadAccessTokenForJwtError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWorkloadAccessTokenForJwt(
    request: Identities.GetWorkloadAccessTokenForJwtRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetWorkloadAccessTokenForJwtResponse, Identities.GetWorkloadAccessTokenForJwtError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/identities/GetWorkloadAccessTokenForJWT"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesGetWorkloadAccessTokenForJwtRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getWorkloadAccessTokenForJwtResponseSchema },
        errorFactory: Identities.GetWorkloadAccessTokenForJwtError,
      },
      options,
    );
  }

  /**
   * Get Workload Access Token For User Id
   *
   * @remarks
   * Obtains a workload access token for agentic workloads acting on behalf of a user, using the
   * user's ID.
   *
   * @returns Success
   *
   * @throws {@link Identities.GetWorkloadAccessTokenForUserIdError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWorkloadAccessTokenForUserId(
    request: Identities.GetWorkloadAccessTokenForUserIdRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetWorkloadAccessTokenForUserIdResponse, Identities.GetWorkloadAccessTokenForUserIdError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/identities/GetWorkloadAccessTokenForUserId"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesGetWorkloadAccessTokenForUserIdRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getWorkloadAccessTokenForUserIdResponseSchema },
        errorFactory: Identities.GetWorkloadAccessTokenForUserIdError,
      },
      options,
    );
  }

  /**
   * Get Workload Identity
   *
   * @remarks
   * Retrieves information about a workload identity.
   *
   * @returns Success
   *
   * @throws {@link Identities.GetWorkloadIdentityError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWorkloadIdentity(
    request: Identities.GetWorkloadIdentityRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetWorkloadIdentityResponse, Identities.GetWorkloadIdentityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/identities/GetWorkloadIdentity"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesGetWorkloadIdentityRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getWorkloadIdentityResponseSchema },
        errorFactory: Identities.GetWorkloadIdentityError,
      },
      options,
    );
  }

  /**
   * List Api Key Credential Providers
   *
   * @remarks
   * Lists all API key credential providers in your account.
   *
   * @returns Success
   *
   * @throws {@link Identities.ListApiKeyCredentialProvidersError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listApiKeyCredentialProviders(
    request: Identities.ListApiKeyCredentialProvidersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListApiKeyCredentialProvidersResponse, Identities.ListApiKeyCredentialProvidersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/identities/ListApiKeyCredentialProviders",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesListApiKeyCredentialProvidersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listApiKeyCredentialProvidersResponseSchema },
        errorFactory: Identities.ListApiKeyCredentialProvidersError,
      },
      options,
    );
  }

  /**
   * List Consent Portals
   *
   * @remarks
   * Lists all of the consent portals in your account.
   *
   * @returns Success
   *
   * @throws {@link Identities.ListConsentPortalsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listConsentPortals(
    request: Identities.ListConsentPortalsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListConsentPortalsResponse, Identities.ListConsentPortalsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/identities/ListConsentPortals"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesListConsentPortalsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listConsentPortalsResponseSchema },
        errorFactory: Identities.ListConsentPortalsError,
      },
      options,
    );
  }

  /**
   * List Oauth2Credential Providers
   *
   * @remarks
   * Lists all OAuth2 credential providers in your account.
   *
   * @returns Success
   *
   * @throws {@link Identities.ListOauth2CredentialProvidersError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listOauth2CredentialProviders(
    request: Identities.ListOauth2CredentialProvidersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListOauth2CredentialProvidersResponse, Identities.ListOauth2CredentialProvidersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/identities/ListOauth2CredentialProviders",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesListOauth2CredentialProvidersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listOauth2CredentialProvidersResponseSchema },
        errorFactory: Identities.ListOauth2CredentialProvidersError,
      },
      options,
    );
  }

  /**
   * List Payment Credential Providers
   *
   * @remarks
   * Lists all payment credential providers in the account.
   *
   * @returns Success
   *
   * @throws {@link Identities.ListPaymentCredentialProvidersError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPaymentCredentialProviders(
    request: Identities.ListPaymentCredentialProvidersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListPaymentCredentialProvidersResponse, Identities.ListPaymentCredentialProvidersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/identities/ListPaymentCredentialProviders",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesListPaymentCredentialProvidersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listPaymentCredentialProvidersResponseSchema },
        errorFactory: Identities.ListPaymentCredentialProvidersError,
      },
      options,
    );
  }

  /**
   * List Workload Identities
   *
   * @remarks
   * Lists all workload identities in your account.
   *
   * @returns Success
   *
   * @throws {@link Identities.ListWorkloadIdentitiesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listWorkloadIdentities(
    request: Identities.ListWorkloadIdentitiesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListWorkloadIdentitiesResponse, Identities.ListWorkloadIdentitiesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/identities/ListWorkloadIdentities",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesListWorkloadIdentitiesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listWorkloadIdentitiesResponseSchema },
        errorFactory: Identities.ListWorkloadIdentitiesError,
      },
      options,
    );
  }

  /**
   * Reset Token Vault Key Material
   *
   * @remarks
   * Resets the key material for a token vault whose customer managed KMS key has been deleted, and
   * re-encrypts the token vault with an Amazon Web Services managed key so that you can use the
   * token vault again. This operation can't be undone. The reset permanently deletes the OAuth2
   * access tokens and refresh tokens stored in the token vault, including tokens obtained through
   * all supported flows. After the reset, your agents must complete these flows again to get new
   * tokens, and for user-delegated flows your users must authorize access again. The reset doesn't
   * delete your credential providers or their configuration. You can reset a token vault only if
   * its customer managed key has been deleted. If the key still exists, including when it's
   * disabled or scheduled for deletion, this operation returns a ValidationException. To use the
   * token vault again, enable the key or cancel its scheduled deletion in KMS. To switch to a
   * different key, use SetTokenVaultCMK.
   *
   * @returns Success
   *
   * @throws {@link Identities.ResetTokenVaultKeyMaterialError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resetTokenVaultKeyMaterial(
    request: Identities.ResetTokenVaultKeyMaterialRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ResetTokenVaultKeyMaterialResponse, Identities.ResetTokenVaultKeyMaterialError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/identities/reset-token-vault-key-material",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesResetTokenVaultKeyMaterialRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: resetTokenVaultKeyMaterialResponseSchema },
        errorFactory: Identities.ResetTokenVaultKeyMaterialError,
      },
      options,
    );
  }

  /**
   * Set Token Vault CMK
   *
   * @remarks
   * Sets the customer master key (CMK) for a token vault.
   *
   * @returns Success
   *
   * @throws {@link Identities.SetTokenVaultCmkError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setTokenVaultCmk(
    request: Identities.SetTokenVaultCmkRequest = {},
    options?: RequestOptions,
  ): ApiPromise<SetTokenVaultCmkResponse, Identities.SetTokenVaultCmkError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/identities/set-token-vault-cmk"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesSetTokenVaultCmkRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: setTokenVaultCmkResponseSchema },
        errorFactory: Identities.SetTokenVaultCmkError,
      },
      options,
    );
  }

  /**
   * Update Api Key Credential Provider
   *
   * @remarks
   * Updates an existing API key credential provider.
   *
   * @returns Success
   *
   * @throws {@link Identities.UpdateApiKeyCredentialProviderError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateApiKeyCredentialProvider(
    request: Identities.UpdateApiKeyCredentialProviderRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateApiKeyCredentialProviderResponse, Identities.UpdateApiKeyCredentialProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/identities/UpdateApiKeyCredentialProvider",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesUpdateApiKeyCredentialProviderRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateApiKeyCredentialProviderResponseSchema },
        errorFactory: Identities.UpdateApiKeyCredentialProviderError,
      },
      options,
    );
  }

  /**
   * Update Consent Portal
   *
   * @remarks
   * Updates an existing consent portal.
   *
   * @returns Success
   *
   * @throws {@link Identities.UpdateConsentPortalError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateConsentPortal(
    request: Identities.UpdateConsentPortalRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateConsentPortalResponse, Identities.UpdateConsentPortalError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/identities/UpdateConsentPortal"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesUpdateConsentPortalRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateConsentPortalResponseSchema },
        errorFactory: Identities.UpdateConsentPortalError,
      },
      options,
    );
  }

  /**
   * Update Oauth2Credential Provider
   *
   * @remarks
   * Updates an existing OAuth2 credential provider.
   *
   * @returns Success
   *
   * @throws {@link Identities.UpdateOauth2CredentialProviderError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateOauth2CredentialProvider(
    request: Identities.UpdateOauth2CredentialProviderRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateOauth2CredentialProviderResponse, Identities.UpdateOauth2CredentialProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/identities/UpdateOauth2CredentialProvider",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesUpdateOauth2CredentialProviderRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateOauth2CredentialProviderResponseSchema },
        errorFactory: Identities.UpdateOauth2CredentialProviderError,
      },
      options,
    );
  }

  /**
   * Update Payment Credential Provider
   *
   * @remarks
   * Updates an existing payment credential provider with new authentication credentials.
   *
   * @returns Success
   *
   * @throws {@link Identities.UpdatePaymentCredentialProviderError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updatePaymentCredentialProvider(
    request: Identities.UpdatePaymentCredentialProviderRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UpdatePaymentCredentialProviderResponse, Identities.UpdatePaymentCredentialProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/identities/UpdatePaymentCredentialProvider",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesUpdatePaymentCredentialProviderRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updatePaymentCredentialProviderResponseSchema },
        errorFactory: Identities.UpdatePaymentCredentialProviderError,
      },
      options,
    );
  }

  /**
   * Update Workload Identity
   *
   * @remarks
   * Updates an existing workload identity.
   *
   * @returns Success
   *
   * @throws {@link Identities.UpdateWorkloadIdentityError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateWorkloadIdentity(
    request: Identities.UpdateWorkloadIdentityRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateWorkloadIdentityResponse, Identities.UpdateWorkloadIdentityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/identities/UpdateWorkloadIdentity",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitiesUpdateWorkloadIdentityRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateWorkloadIdentityResponseSchema },
        errorFactory: Identities.UpdateWorkloadIdentityError,
      },
      options,
    );
  }
}

export namespace Identities {
  export type CompleteResourceTokenAuthRequest = {
    body?: IdentitiesCompleteResourceTokenAuthRequest;
  };

  export class CompleteResourceTokenAuthError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompleteResourceTokenAuthError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type CreateApiKeyCredentialProviderRequest = {
    body?: IdentitiesCreateApiKeyCredentialProviderRequest;
  };

  export class CreateApiKeyCredentialProviderError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"decryptionFailure", DecryptionFailure>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateApiKeyCredentialProviderError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 400, kind: "decryptionFailure", decode: { kind: "json", schema: decryptionFailureSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type CreateConsentPortalRequest = {
    body?: IdentitiesCreateConsentPortalRequest;
  };

  export class CreateConsentPortalError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateConsentPortalError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type CreateOauth2CredentialProviderRequest = {
    body?: IdentitiesCreateOauth2CredentialProviderRequest;
  };

  export class CreateOauth2CredentialProviderError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"decryptionFailure", DecryptionFailure>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateOauth2CredentialProviderError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 400, kind: "decryptionFailure", decode: { kind: "json", schema: decryptionFailureSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type CreatePaymentCredentialProviderRequest = {
    body?: IdentitiesCreatePaymentCredentialProviderRequest;
  };

  export class CreatePaymentCredentialProviderError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"decryptionFailure", DecryptionFailure>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePaymentCredentialProviderError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 400, kind: "decryptionFailure", decode: { kind: "json", schema: decryptionFailureSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type CreateWorkloadIdentityRequest = {
    body?: IdentitiesCreateWorkloadIdentityRequest;
  };

  export class CreateWorkloadIdentityError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateWorkloadIdentityError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type DeleteApiKeyCredentialProviderRequest = {
    body?: IdentitiesDeleteApiKeyCredentialProviderRequest;
  };

  export class DeleteApiKeyCredentialProviderError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteApiKeyCredentialProviderError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type DeleteConsentPortalRequest = {
    body?: IdentitiesDeleteConsentPortalRequest;
  };

  export class DeleteConsentPortalError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConsentPortalError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type DeleteOauth2CredentialProviderRequest = {
    body?: IdentitiesDeleteOauth2CredentialProviderRequest;
  };

  export class DeleteOauth2CredentialProviderError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteOauth2CredentialProviderError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type DeletePaymentCredentialProviderRequest = {
    body?: IdentitiesDeletePaymentCredentialProviderRequest;
  };

  export class DeletePaymentCredentialProviderError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePaymentCredentialProviderError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type DeleteWorkloadIdentityRequest = {
    body?: IdentitiesDeleteWorkloadIdentityRequest;
  };

  export class DeleteWorkloadIdentityError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteWorkloadIdentityError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type GetApiKeyCredentialProviderRequest = {
    body?: IdentitiesGetApiKeyCredentialProviderRequest;
  };

  export class GetApiKeyCredentialProviderError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"decryptionFailure", DecryptionFailure>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiKeyCredentialProviderError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "decryptionFailure", decode: { kind: "json", schema: decryptionFailureSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type GetConsentPortalRequest = {
    body?: IdentitiesGetConsentPortalRequest;
  };

  export class GetConsentPortalError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetConsentPortalError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type GetOauth2CredentialProviderRequest = {
    body?: IdentitiesGetOauth2CredentialProviderRequest;
  };

  export class GetOauth2CredentialProviderError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"decryptionFailure", DecryptionFailure>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOauth2CredentialProviderError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "decryptionFailure", decode: { kind: "json", schema: decryptionFailureSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type GetPaymentCredentialProviderRequest = {
    body?: IdentitiesGetPaymentCredentialProviderRequest;
  };

  export class GetPaymentCredentialProviderError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"decryptionFailure", DecryptionFailure>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPaymentCredentialProviderError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "decryptionFailure", decode: { kind: "json", schema: decryptionFailureSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type GetResourceApiKeyRequest = {
    body?: IdentitiesApiKeyRequest;
  };

  export class GetResourceApiKeyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetResourceApiKeyError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type GetResourceOauth2TokenRequest = {
    body?: IdentitiesOauth2TokenRequest;
  };

  export class GetResourceOauth2TokenError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetResourceOauth2TokenError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type GetResourcePaymentTokenRequest = {
    body?: IdentitiesPaymentTokenRequest;
  };

  export class GetResourcePaymentTokenError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetResourcePaymentTokenError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type GetTokenVaultRequest = {
    body?: IdentitiesGetTokenVaultRequest;
  };

  export class GetTokenVaultError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTokenVaultError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type GetWorkloadAccessTokenRequest = {
    body?: IdentitiesGetWorkloadAccessTokenRequest;
  };

  export class GetWorkloadAccessTokenError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWorkloadAccessTokenError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type GetWorkloadAccessTokenForJwtRequest = {
    body?: IdentitiesGetWorkloadAccessTokenForJwtRequest;
  };

  export class GetWorkloadAccessTokenForJwtError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWorkloadAccessTokenForJwtError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type GetWorkloadAccessTokenForUserIdRequest = {
    body?: IdentitiesGetWorkloadAccessTokenForUserIdRequest;
  };

  export class GetWorkloadAccessTokenForUserIdError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWorkloadAccessTokenForUserIdError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type GetWorkloadIdentityRequest = {
    body?: IdentitiesGetWorkloadIdentityRequest;
  };

  export class GetWorkloadIdentityError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWorkloadIdentityError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type ListApiKeyCredentialProvidersRequest = {
    body?: IdentitiesListApiKeyCredentialProvidersRequest;
  };

  export class ListApiKeyCredentialProvidersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListApiKeyCredentialProvidersError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type ListConsentPortalsRequest = {
    body?: IdentitiesListConsentPortalsRequest;
  };

  export class ListConsentPortalsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListConsentPortalsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type ListOauth2CredentialProvidersRequest = {
    body?: IdentitiesListOauth2CredentialProvidersRequest;
  };

  export class ListOauth2CredentialProvidersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListOauth2CredentialProvidersError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type ListPaymentCredentialProvidersRequest = {
    body?: IdentitiesListPaymentCredentialProvidersRequest;
  };

  export class ListPaymentCredentialProvidersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPaymentCredentialProvidersError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type ListWorkloadIdentitiesRequest = {
    body?: IdentitiesListWorkloadIdentitiesRequest;
  };

  export class ListWorkloadIdentitiesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWorkloadIdentitiesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type ResetTokenVaultKeyMaterialRequest = {
    body?: IdentitiesResetTokenVaultKeyMaterialRequest;
  };

  export class ResetTokenVaultKeyMaterialError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ResetTokenVaultKeyMaterialError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type SetTokenVaultCmkRequest = {
    body?: IdentitiesSetTokenVaultCmkRequest;
  };

  export class SetTokenVaultCmkError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"concurrentModificationException", ConcurrentModificationException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetTokenVaultCmkError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "concurrentModificationException",
        decode: { kind: "json", schema: concurrentModificationExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type UpdateApiKeyCredentialProviderRequest = {
    body?: IdentitiesUpdateApiKeyCredentialProviderRequest;
  };

  export class UpdateApiKeyCredentialProviderError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"decryptionFailure", DecryptionFailure>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateApiKeyCredentialProviderError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 400, kind: "decryptionFailure", decode: { kind: "json", schema: decryptionFailureSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type UpdateConsentPortalRequest = {
    body?: IdentitiesUpdateConsentPortalRequest;
  };

  export class UpdateConsentPortalError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateConsentPortalError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type UpdateOauth2CredentialProviderRequest = {
    body?: IdentitiesUpdateOauth2CredentialProviderRequest;
  };

  export class UpdateOauth2CredentialProviderError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"decryptionFailure", DecryptionFailure>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateOauth2CredentialProviderError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 400, kind: "decryptionFailure", decode: { kind: "json", schema: decryptionFailureSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type UpdatePaymentCredentialProviderRequest = {
    body?: IdentitiesUpdatePaymentCredentialProviderRequest;
  };

  export class UpdatePaymentCredentialProviderError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"decryptionFailure", DecryptionFailure>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePaymentCredentialProviderError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 400, kind: "decryptionFailure", decode: { kind: "json", schema: decryptionFailureSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type UpdateWorkloadIdentityRequest = {
    body?: IdentitiesUpdateWorkloadIdentityRequest;
  };

  export class UpdateWorkloadIdentityError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateWorkloadIdentityError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }
}
