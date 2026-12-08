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
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createAgentRuntimeEndpointResponseSchema,
  type CreateAgentRuntimeEndpointResponse,
} from "../models/create-agent-runtime-endpoint-response.js";
import {
  deleteAgentRuntimeEndpointResponseSchema,
  type DeleteAgentRuntimeEndpointResponse,
} from "../models/delete-agent-runtime-endpoint-response.js";
import {
  getAgentRuntimeEndpointResponseSchema,
  type GetAgentRuntimeEndpointResponse,
} from "../models/get-agent-runtime-endpoint-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAgentRuntimeEndpointsResponseSchema,
  type ListAgentRuntimeEndpointsResponse,
} from "../models/list-agent-runtime-endpoints-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  runtimesRuntimeEndpointsRequestUpdateAgentRuntimeEndpointSchema,
  type RuntimesRuntimeEndpointsRequestUpdateAgentRuntimeEndpoint,
} from "../models/runtimes-runtime-endpoints-request-update-agent-runtime-endpoint.js";
import {
  runtimesRuntimeEndpointsRequestSchema,
  type RuntimesRuntimeEndpointsRequest,
} from "../models/runtimes-runtime-endpoints-request.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateAgentRuntimeEndpointResponseSchema,
  type UpdateAgentRuntimeEndpointResponse,
} from "../models/update-agent-runtime-endpoint-response.js";
import type { Servers } from "../servers.js";

export class RuntimeEndpoints {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Agent Runtime Endpoint
   *
   * @remarks
   * Creates an AgentCore Runtime endpoint.
   *
   * @returns Success
   *
   * @throws {@link RuntimeEndpoints.CreateAgentRuntimeEndpointError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAgentRuntimeEndpoint(
    request: RuntimeEndpoints.CreateAgentRuntimeEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateAgentRuntimeEndpointResponse, RuntimeEndpoints.CreateAgentRuntimeEndpointError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/runtimes/{agentRuntimeId}/runtime-endpoints/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "agentRuntimeId", value: request.agentRuntimeId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => runtimesRuntimeEndpointsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createAgentRuntimeEndpointResponseSchema },
        errorFactory: RuntimeEndpoints.CreateAgentRuntimeEndpointError,
      },
      options,
    );
  }

  /**
   * Delete Agent Runtime Endpoint
   *
   * @remarks
   * Deletes an AgentCore Runtime endpoint.
   *
   * @returns Success
   *
   * @throws {@link RuntimeEndpoints.DeleteAgentRuntimeEndpointError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAgentRuntimeEndpoint(
    request: RuntimeEndpoints.DeleteAgentRuntimeEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteAgentRuntimeEndpointResponse, RuntimeEndpoints.DeleteAgentRuntimeEndpointError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/runtimes/{agentRuntimeId}/runtime-endpoints/{endpointName}/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "agentRuntimeId", value: request.agentRuntimeId, schema: s.string() },
          { name: "endpointName", value: request.endpointName, schema: s.string() },
        ],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteAgentRuntimeEndpointResponseSchema },
        errorFactory: RuntimeEndpoints.DeleteAgentRuntimeEndpointError,
      },
      options,
    );
  }

  /**
   * Get Agent Runtime Endpoint
   *
   * @remarks
   * Gets information about an Amazon Secure AgentEndpoint.
   *
   * @returns Success
   *
   * @throws {@link RuntimeEndpoints.GetAgentRuntimeEndpointError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAgentRuntimeEndpoint(
    request: RuntimeEndpoints.GetAgentRuntimeEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAgentRuntimeEndpointResponse, RuntimeEndpoints.GetAgentRuntimeEndpointError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/runtimes/{agentRuntimeId}/runtime-endpoints/{endpointName}/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "agentRuntimeId", value: request.agentRuntimeId, schema: s.string() },
          { name: "endpointName", value: request.endpointName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAgentRuntimeEndpointResponseSchema },
        errorFactory: RuntimeEndpoints.GetAgentRuntimeEndpointError,
      },
      options,
    );
  }

  /**
   * List Agent Runtime Endpoints
   *
   * @remarks
   * Lists all endpoints for a specific Amazon Secure Agent.
   *
   * @returns Success
   *
   * @throws {@link RuntimeEndpoints.ListAgentRuntimeEndpointsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAgentRuntimeEndpoints(
    request: RuntimeEndpoints.ListAgentRuntimeEndpointsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAgentRuntimeEndpointsResponse, RuntimeEndpoints.ListAgentRuntimeEndpointsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/runtimes/{agentRuntimeId}/runtime-endpoints/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "agentRuntimeId", value: request.agentRuntimeId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAgentRuntimeEndpointsResponseSchema },
        errorFactory: RuntimeEndpoints.ListAgentRuntimeEndpointsError,
      },
      options,
    );
  }

  /**
   * Update Agent Runtime Endpoint
   *
   * @remarks
   * Updates an existing Amazon Bedrock AgentCore Runtime endpoint.
   *
   * @returns Success
   *
   * @throws {@link RuntimeEndpoints.UpdateAgentRuntimeEndpointError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAgentRuntimeEndpoint(
    request: RuntimeEndpoints.UpdateAgentRuntimeEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateAgentRuntimeEndpointResponse, RuntimeEndpoints.UpdateAgentRuntimeEndpointError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/runtimes/{agentRuntimeId}/runtime-endpoints/{endpointName}/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "agentRuntimeId", value: request.agentRuntimeId, schema: s.string() },
          { name: "endpointName", value: request.endpointName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => runtimesRuntimeEndpointsRequestUpdateAgentRuntimeEndpointSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAgentRuntimeEndpointResponseSchema },
        errorFactory: RuntimeEndpoints.UpdateAgentRuntimeEndpointError,
      },
      options,
    );
  }
}

export namespace RuntimeEndpoints {
  export type CreateAgentRuntimeEndpointRequest = {
    /** The unique identifier of the AgentCore Runtime to create an endpoint for. */
    agentRuntimeId: string;
    body?: RuntimesRuntimeEndpointsRequest;
  };

  export class CreateAgentRuntimeEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAgentRuntimeEndpointError> = [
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

  export type DeleteAgentRuntimeEndpointRequest = {
    /** The unique identifier of the AgentCore Runtime associated with the endpoint. */
    agentRuntimeId: string;
    /** The name of the AgentCore Runtime endpoint to delete. */
    endpointName: string;
    /** A unique, case-sensitive identifier to ensure idempotency of the request. */
    clientToken?: string;
  };

  export class DeleteAgentRuntimeEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAgentRuntimeEndpointError> = [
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
    ];
  }

  export type GetAgentRuntimeEndpointRequest = {
    /** The unique identifier of the AgentCore Runtime associated with the endpoint. */
    agentRuntimeId: string;
    /** The name of the AgentCore Runtime endpoint to retrieve. */
    endpointName: string;
  };

  export class GetAgentRuntimeEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAgentRuntimeEndpointError> = [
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

  export type ListAgentRuntimeEndpointsRequest = {
    /** The unique identifier of the AgentCore Runtime to list endpoints for. */
    agentRuntimeId: string;
    /** The maximum number of results to return in the response. */
    maxResults?: number;
    /** A token to retrieve the next page of results. */
    nextToken?: string;
  };

  export class ListAgentRuntimeEndpointsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAgentRuntimeEndpointsError> = [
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

  export type UpdateAgentRuntimeEndpointRequest = {
    /** The unique identifier of the AgentCore Runtime associated with the endpoint. */
    agentRuntimeId: string;
    /** The name of the AgentCore Runtime endpoint to update. */
    endpointName: string;
    body?: RuntimesRuntimeEndpointsRequestUpdateAgentRuntimeEndpoint;
  };

  export class UpdateAgentRuntimeEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAgentRuntimeEndpointError> = [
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
