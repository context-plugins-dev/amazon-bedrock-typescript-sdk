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
  authorizerTypeListRegistriesSchema,
  type AuthorizerTypeListRegistries,
} from "../models/authorizer-type-list-registries.js";
import {
  bedrockAgentcoreControlValidationExceptionSchema,
  type BedrockAgentcoreControlValidationException,
} from "../models/bedrock-agentcore-control-validation-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createRegistryResponseSchema,
  type CreateRegistryResponse,
} from "../models/create-registry-response.js";
import {
  deleteRegistryResponseSchema,
  type DeleteRegistryResponse,
} from "../models/delete-registry-response.js";
import { getRegistryResponseSchema, type GetRegistryResponse } from "../models/get-registry-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listRegistriesResponseSchema,
  type ListRegistriesResponse,
} from "../models/list-registries-response.js";
import {
  registriesRequestUpdateRegistrySchema,
  type RegistriesRequestUpdateRegistry,
} from "../models/registries-request-update-registry.js";
import { registriesRequestSchema, type RegistriesRequest } from "../models/registries-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { statusListRegistriesSchema, type StatusListRegistries } from "../models/status-list-registries.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateRegistryResponseSchema,
  type UpdateRegistryResponse,
} from "../models/update-registry-response.js";
import type { Servers } from "../servers.js";

export class Registries {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Registry
   *
   * @remarks
   * Creates a new registry in your Amazon Web Services account. A registry serves as a centralized
   * catalog for organizing and managing registry records, including MCP servers, A2A agents, agent
   * skills, and custom resource types. If you specify CUSTOM_JWT as the authorizerType, you must
   * provide an authorizerConfiguration.
   *
   * @returns Success
   *
   * @throws {@link Registries.CreateRegistryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRegistry(
    request: Registries.CreateRegistryRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateRegistryResponse, Registries.CreateRegistryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/registries"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => registriesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createRegistryResponseSchema },
        errorFactory: Registries.CreateRegistryError,
      },
      options,
    );
  }

  /**
   * Delete Registry
   *
   * @remarks
   * Deletes a registry. The registry must contain zero records before it can be deleted. This
   * operation initiates the deletion process asynchronously.
   *
   * @returns Success
   *
   * @throws {@link Registries.DeleteRegistryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRegistry(
    request: Registries.DeleteRegistryRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteRegistryResponse, Registries.DeleteRegistryError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/registries/{registryId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "registryId", value: request.registryId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteRegistryResponseSchema },
        errorFactory: Registries.DeleteRegistryError,
      },
      options,
    );
  }

  /**
   * Get Registry
   *
   * @remarks
   * Retrieves information about a specific registry.
   *
   * @returns Success
   *
   * @throws {@link Registries.GetRegistryError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRegistry(
    request: Registries.GetRegistryRequest,
    options?: RequestOptions,
  ): ApiPromise<GetRegistryResponse, Registries.GetRegistryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/registries/{registryId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "registryId", value: request.registryId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getRegistryResponseSchema },
        errorFactory: Registries.GetRegistryError,
      },
      options,
    );
  }

  /**
   * List Registries
   *
   * @remarks
   * Lists all registries in the account. You can optionally filter results by status using the
   * status parameter, or by authorizer type using the authorizerType parameter.
   *
   * @returns Success
   *
   * @throws {@link Registries.ListRegistriesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRegistries(
    request: Registries.ListRegistriesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListRegistriesResponse, Registries.ListRegistriesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/registries"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListRegistriesSchema)),
          },
          {
            name: "authorizerType",
            value: request.authorizerType,
            schema: s.optional(s.lazy(() => authorizerTypeListRegistriesSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listRegistriesResponseSchema },
        errorFactory: Registries.ListRegistriesError,
      },
      options,
    );
  }

  /**
   * Update Registry
   *
   * @remarks
   * Updates an existing registry. This operation uses PATCH semantics, so you only need to specify
   * the fields you want to change.
   *
   * @returns Success
   *
   * @throws {@link Registries.UpdateRegistryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateRegistry(
    request: Registries.UpdateRegistryRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateRegistryResponse, Registries.UpdateRegistryError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/registries/{registryId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "registryId", value: request.registryId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => registriesRequestUpdateRegistrySchema)),
        },
      },
      {
        success: { kind: "json", schema: updateRegistryResponseSchema },
        errorFactory: Registries.UpdateRegistryError,
      },
      options,
    );
  }
}

export namespace Registries {
  export type CreateRegistryRequest = {
    body?: RegistriesRequest;
  };

  export class CreateRegistryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRegistryError> = [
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

  export type DeleteRegistryRequest = {
    /**
     * The identifier of the registry to delete. You can specify either the Amazon Resource Name
     * (ARN) or the ID of the registry.
     */
    registryId: string;
  };

  export class DeleteRegistryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRegistryError> = [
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

  export type GetRegistryRequest = {
    /**
     * The identifier of the registry to retrieve. You can specify either the Amazon Resource Name
     * (ARN) or the ID of the registry.
     */
    registryId: string;
  };

  export class GetRegistryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRegistryError> = [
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

  export type ListRegistriesRequest = {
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
    /**
     * Filter registries by their current status. Possible values include CREATING, READY, UPDATING,
     * CREATE_FAILED, UPDATE_FAILED, DELETING, and DELETE_FAILED.
     */
    status?: StatusListRegistries;
    /**
     * Filter registries by their authorizer type. Possible values are CUSTOM_JWT and AWS_IAM. For
     * more information about authorizer types, see the RegistryAuthorizerType enum.
     */
    authorizerType?: AuthorizerTypeListRegistries;
  };

  export class ListRegistriesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRegistriesError> = [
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

  export type UpdateRegistryRequest = {
    /**
     * The identifier of the registry to update. You can specify either the Amazon Resource Name
     * (ARN) or the ID of the registry.
     */
    registryId: string;
    body?: RegistriesRequestUpdateRegistry;
  };

  export class UpdateRegistryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRegistryError> = [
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
}
