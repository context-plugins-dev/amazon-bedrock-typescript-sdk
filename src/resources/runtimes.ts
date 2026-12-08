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
  createAgentRuntimeResponseSchema,
  type CreateAgentRuntimeResponse,
} from "../models/create-agent-runtime-response.js";
import {
  deleteAgentRuntimeResponseSchema,
  type DeleteAgentRuntimeResponse,
} from "../models/delete-agent-runtime-response.js";
import {
  getAgentRuntimeResponseSchema,
  type GetAgentRuntimeResponse,
} from "../models/get-agent-runtime-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAgentRuntimesResponseSchema,
  type ListAgentRuntimesResponse,
} from "../models/list-agent-runtimes-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  runtimesRequestUpdateAgentRuntimeSchema,
  type RuntimesRequestUpdateAgentRuntime,
} from "../models/runtimes-request-update-agent-runtime.js";
import { runtimesRequestSchema, type RuntimesRequest } from "../models/runtimes-request.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateAgentRuntimeResponseSchema,
  type UpdateAgentRuntimeResponse,
} from "../models/update-agent-runtime-response.js";
import type { Servers } from "../servers.js";

export class Runtimes {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Agent Runtime
   *
   * @remarks
   * Creates an Amazon Bedrock AgentCore Runtime.
   *
   * @returns Success
   *
   * @throws {@link Runtimes.CreateAgentRuntimeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAgentRuntime(
    request: Runtimes.CreateAgentRuntimeRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateAgentRuntimeResponse, Runtimes.CreateAgentRuntimeError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/runtimes/"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => runtimesRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createAgentRuntimeResponseSchema },
        errorFactory: Runtimes.CreateAgentRuntimeError,
      },
      options,
    );
  }

  /**
   * Delete Agent Runtime
   *
   * @remarks
   * Deletes an Amazon Bedrock AgentCore Runtime, or a single version of an AgentCore Runtime when
   * you provide the version qualifier.
   *
   * @returns Success
   *
   * @throws {@link Runtimes.DeleteAgentRuntimeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAgentRuntime(
    request: Runtimes.DeleteAgentRuntimeRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteAgentRuntimeResponse, Runtimes.DeleteAgentRuntimeError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/runtimes/{agentRuntimeId}/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "agentRuntimeId", value: request.agentRuntimeId, schema: s.string() }],
        query: [
          { name: "version", value: request.version, schema: s.optional(s.string()) },
          { name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteAgentRuntimeResponseSchema },
        errorFactory: Runtimes.DeleteAgentRuntimeError,
      },
      options,
    );
  }

  /**
   * Get Agent Runtime
   *
   * @remarks
   * Gets an Amazon Bedrock AgentCore Runtime.
   *
   * @returns Success
   *
   * @throws {@link Runtimes.GetAgentRuntimeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAgentRuntime(
    request: Runtimes.GetAgentRuntimeRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAgentRuntimeResponse, Runtimes.GetAgentRuntimeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/runtimes/{agentRuntimeId}/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "agentRuntimeId", value: request.agentRuntimeId, schema: s.string() }],
        query: [{ name: "version", value: request.version, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAgentRuntimeResponseSchema },
        errorFactory: Runtimes.GetAgentRuntimeError,
      },
      options,
    );
  }

  /**
   * List Agent Runtimes
   *
   * @remarks
   * Lists all Amazon Secure Agents in your account.
   *
   * @returns Success
   *
   * @throws {@link Runtimes.ListAgentRuntimesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAgentRuntimes(
    request: Runtimes.ListAgentRuntimesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListAgentRuntimesResponse, Runtimes.ListAgentRuntimesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/runtimes/"),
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
        success: { kind: "json", schema: listAgentRuntimesResponseSchema },
        errorFactory: Runtimes.ListAgentRuntimesError,
      },
      options,
    );
  }

  /**
   * Update Agent Runtime
   *
   * @remarks
   * Updates an existing Amazon Secure Agent.
   *
   * @returns Success
   *
   * @throws {@link Runtimes.UpdateAgentRuntimeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAgentRuntime(
    request: Runtimes.UpdateAgentRuntimeRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateAgentRuntimeResponse, Runtimes.UpdateAgentRuntimeError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/runtimes/{agentRuntimeId}/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "agentRuntimeId", value: request.agentRuntimeId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => runtimesRequestUpdateAgentRuntimeSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAgentRuntimeResponseSchema },
        errorFactory: Runtimes.UpdateAgentRuntimeError,
      },
      options,
    );
  }
}

export namespace Runtimes {
  export type CreateAgentRuntimeRequest = {
    body?: RuntimesRequest;
  };

  export class CreateAgentRuntimeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAgentRuntimeError> = [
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

  export type DeleteAgentRuntimeRequest = {
    /** The unique identifier of the AgentCore Runtime to delete. */
    agentRuntimeId: string;
    /**
     * The version of the AgentCore Runtime to delete. When you provide this value, only that
     * version is deleted. When you omit it, the entire AgentCore Runtime and all of its versions
     * are deleted.
     */
    version?: string;
    /**
     * A unique, case-sensitive identifier to ensure that the operation completes no more than one
     * time. If this token matches a previous request, the service ignores the request but does not
     * return an error.
     */
    clientToken?: string;
  };

  export class DeleteAgentRuntimeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAgentRuntimeError> = [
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

  export type GetAgentRuntimeRequest = {
    /** The unique identifier of the AgentCore Runtime to retrieve. */
    agentRuntimeId: string;
    /** The version of the AgentCore Runtime to retrieve. */
    version?: string;
  };

  export class GetAgentRuntimeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAgentRuntimeError> = [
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

  export type ListAgentRuntimesRequest = {
    /** The maximum number of results to return in the response. */
    maxResults?: number;
    /** A token to retrieve the next page of results. */
    nextToken?: string;
  };

  export class ListAgentRuntimesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAgentRuntimesError> = [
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

  export type UpdateAgentRuntimeRequest = {
    /** The unique identifier of the AgentCore Runtime to update. */
    agentRuntimeId: string;
    body?: RuntimesRequestUpdateAgentRuntime;
  };

  export class UpdateAgentRuntimeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAgentRuntimeError> = [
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
