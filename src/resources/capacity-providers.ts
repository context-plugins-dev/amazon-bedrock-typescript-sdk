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
  capacityProvidersRequestUpdateCapacityProviderSchema,
  type CapacityProvidersRequestUpdateCapacityProvider,
} from "../models/capacity-providers-request-update-capacity-provider.js";
import {
  capacityProvidersRequestSchema,
  type CapacityProvidersRequest,
} from "../models/capacity-providers-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createCapacityProviderOutputSchema,
  type CreateCapacityProviderOutput,
} from "../models/create-capacity-provider-output.js";
import {
  deleteCapacityProviderOutputSchema,
  type DeleteCapacityProviderOutput,
} from "../models/delete-capacity-provider-output.js";
import {
  getCapacityProviderOutputSchema,
  type GetCapacityProviderOutput,
} from "../models/get-capacity-provider-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listCapacityProvidersOutputSchema,
  type ListCapacityProvidersOutput,
} from "../models/list-capacity-providers-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateCapacityProviderOutputSchema,
  type UpdateCapacityProviderOutput,
} from "../models/update-capacity-provider-output.js";
import type { Servers } from "../servers.js";

export class CapacityProviders {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Capacity Provider
   *
   * @remarks
   * Creates a capacity provider. A capacity provider defines the Amazon EC2 infrastructure for
   * AgentCore Runtime, including the operating system, allowed instance types, networking, and
   * storage. It also specifies the IAM permissions that AgentCore uses to manage those instances.
   * The capacity provider name must be unique within your account. After you create the capacity
   * provider, it enters a CREATING state and transitions to READY when it is available for use.
   *
   * @returns Success
   *
   * @throws {@link CapacityProviders.CreateCapacityProviderError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCapacityProvider(
    request: CapacityProviders.CreateCapacityProviderRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateCapacityProviderOutput, CapacityProviders.CreateCapacityProviderError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/capacity-providers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => capacityProvidersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createCapacityProviderOutputSchema },
        errorFactory: CapacityProviders.CreateCapacityProviderError,
      },
      options,
    );
  }

  /**
   * Delete Capacity Provider
   *
   * @remarks
   * Deletes a capacity provider. Before you delete a capacity provider, disassociate all agent
   * runtimes and runtime versions that reference it. If any references remain, the operation fails.
   *
   * @returns Success
   *
   * @throws {@link CapacityProviders.DeleteCapacityProviderError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCapacityProvider(
    request: CapacityProviders.DeleteCapacityProviderRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteCapacityProviderOutput, CapacityProviders.DeleteCapacityProviderError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/capacity-providers/{capacityProviderId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "capacityProviderId", value: request.capacityProviderId, schema: s.string() }],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteCapacityProviderOutputSchema },
        errorFactory: CapacityProviders.DeleteCapacityProviderError,
      },
      options,
    );
  }

  /**
   * Get Capacity Provider
   *
   * @remarks
   * Retrieves information about a capacity provider, including its status, permissions
   * configuration, and compute configuration.
   *
   * @returns Success
   *
   * @throws {@link CapacityProviders.GetCapacityProviderError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCapacityProvider(
    request: CapacityProviders.GetCapacityProviderRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCapacityProviderOutput, CapacityProviders.GetCapacityProviderError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/capacity-providers/{capacityProviderId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "capacityProviderId", value: request.capacityProviderId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCapacityProviderOutputSchema },
        errorFactory: CapacityProviders.GetCapacityProviderError,
      },
      options,
    );
  }

  /**
   * List Capacity Providers
   *
   * @remarks
   * Lists the capacity providers in your account and returns summary information for each one. To
   * retrieve the full configuration for a specific capacity provider, use GetCapacityProvider.
   * Results are paginated; use the nextToken parameter to retrieve additional results.
   *
   * @returns Success
   *
   * @throws {@link CapacityProviders.ListCapacityProvidersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCapacityProviders(
    request: CapacityProviders.ListCapacityProvidersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCapacityProvidersOutput, CapacityProviders.ListCapacityProvidersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/capacity-providers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCapacityProvidersOutputSchema },
        errorFactory: CapacityProviders.ListCapacityProvidersError,
      },
      options,
    );
  }

  /**
   * Update Capacity Provider
   *
   * @remarks
   * Updates a capacity provider. Only the description can be changed. To change other
   * configuration, such as instance types, networking, or storage, create a new capacity provider.
   *
   * @returns Success
   *
   * @throws {@link CapacityProviders.UpdateCapacityProviderError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCapacityProvider(
    request: CapacityProviders.UpdateCapacityProviderRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateCapacityProviderOutput, CapacityProviders.UpdateCapacityProviderError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/capacity-providers/{capacityProviderId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "capacityProviderId", value: request.capacityProviderId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => capacityProvidersRequestUpdateCapacityProviderSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateCapacityProviderOutputSchema },
        errorFactory: CapacityProviders.UpdateCapacityProviderError,
      },
      options,
    );
  }
}

export namespace CapacityProviders {
  export type CreateCapacityProviderRequest = {
    body?: CapacityProvidersRequest;
  };

  export class CreateCapacityProviderError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCapacityProviderError> = [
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
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type DeleteCapacityProviderRequest = {
    /** The unique identifier of the capacity provider to delete. */
    capacityProviderId: string;
    /**
     * A unique, case-sensitive identifier to ensure that the API request completes no more than one
     * time. If you don't specify this field, a value is randomly generated for you. If this token
     * matches a previous request, the service ignores the request, but doesn't return an error. For
     * more information, see Ensuring idempotency.
     */
    clientToken?: string;
  };

  export class DeleteCapacityProviderError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCapacityProviderError> = [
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
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type GetCapacityProviderRequest = {
    /** The unique identifier of the capacity provider. */
    capacityProviderId: string;
  };

  export class GetCapacityProviderError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCapacityProviderError> = [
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
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type ListCapacityProvidersRequest = {
    /**
     * The maximum number of results to return in the response. If the total number of results is
     * greater than this value, use the token returned in the response in the nextToken field when
     * making another request to return the next batch of results.
     */
    maxResults?: number;
    /**
     * If the total number of results is greater than the maxResults value provided in the request,
     * enter the token returned in the nextToken field in the response in this field to return the
     * next batch of results.
     */
    nextToken?: string;
  };

  export class ListCapacityProvidersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCapacityProvidersError> = [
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
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type UpdateCapacityProviderRequest = {
    /** The unique identifier of the capacity provider to update. */
    capacityProviderId: string;
    body?: CapacityProvidersRequestUpdateCapacityProvider;
  };

  export class UpdateCapacityProviderError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCapacityProviderError> = [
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
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }
}
