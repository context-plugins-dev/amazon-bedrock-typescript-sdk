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
import { badGatewayExceptionSchema, type BadGatewayException } from "../models/bad-gateway-exception.js";
import {
  bedrockAgentRuntimeInternalServerExceptionSchema,
  type BedrockAgentRuntimeInternalServerException,
} from "../models/bedrock-agent-runtime-internal-server-exception.js";
import {
  bedrockAgentcoreControlServiceExceptionSchema,
  type BedrockAgentcoreControlServiceException,
} from "../models/bedrock-agentcore-control-service-exception.js";
import {
  bedrockAgentcoreControlThrottledExceptionSchema,
  type BedrockAgentcoreControlThrottledException,
} from "../models/bedrock-agentcore-control-throttled-exception.js";
import {
  bedrockAgentcoreControlValidationExceptionSchema,
  type BedrockAgentcoreControlValidationException,
} from "../models/bedrock-agentcore-control-validation-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { createMemoryOutputSchema, type CreateMemoryOutput } from "../models/create-memory-output.js";
import {
  dependencyFailedExceptionSchema,
  type DependencyFailedException,
} from "../models/dependency-failed-exception.js";
import {
  getAgentMemoryResponseSchema,
  type GetAgentMemoryResponse,
} from "../models/get-agent-memory-response.js";
import { listMemoriesOutputSchema, type ListMemoriesOutput } from "../models/list-memories-output.js";
import {
  memoriesCreateRequestSchema,
  type MemoriesCreateRequest,
} from "../models/memories-create-request.js";
import { memoriesRequestSchema, type MemoriesRequest } from "../models/memories-request.js";
import { memoryTypeSchema, type MemoryType } from "../models/memory-type.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class Memories {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Memory
   *
   * @remarks
   * Creates a new Amazon Bedrock AgentCore Memory resource.
   *
   * @returns Success
   *
   * @throws {@link Memories.CreateMemoryError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createMemory(
    request: Memories.CreateMemoryRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateMemoryOutput, Memories.CreateMemoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/memories/create"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => memoriesCreateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createMemoryOutputSchema },
        errorFactory: Memories.CreateMemoryError,
      },
      options,
    );
  }

  /**
   * Delete Agent Memory
   *
   * @remarks
   * Deletes memory from the specified memory identifier.
   *
   * @returns Success
   *
   * @throws {@link Memories.DeleteAgentMemoryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAgentMemory(
    request: Memories.DeleteAgentMemoryRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Memories.DeleteAgentMemoryError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/agents/{agentId}/agentAliases/{agentAliasId}/memories"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "agentId", value: request.agentId, schema: s.string() },
          { name: "agentAliasId", value: request.agentAliasId, schema: s.string() },
        ],
        query: [
          { name: "memoryId", value: request.memoryId, schema: s.optional(s.string()) },
          { name: "sessionId", value: request.sessionId, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Memories.DeleteAgentMemoryError,
      },
      options,
    );
  }

  /**
   * Get Agent Memory
   *
   * @remarks
   * Gets the sessions stored in the memory of the agent.
   *
   * @returns Success
   *
   * @throws {@link Memories.GetAgentMemoryError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAgentMemory(
    request: Memories.GetAgentMemoryRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAgentMemoryResponse, Memories.GetAgentMemoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/agents/{agentId}/agentAliases/{agentAliasId}/memories"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "agentId", value: request.agentId, schema: s.string() },
          { name: "agentAliasId", value: request.agentAliasId, schema: s.string() },
        ],
        query: [
          { name: "memoryType", value: request.memoryType, schema: memoryTypeSchema },
          { name: "memoryId", value: request.memoryId, schema: s.string() },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxItems", value: request.maxItems, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAgentMemoryResponseSchema },
        errorFactory: Memories.GetAgentMemoryError,
      },
      options,
    );
  }

  /**
   * List Memories
   *
   * @remarks
   * Lists the available Amazon Bedrock AgentCore Memory resources in the current Amazon Web
   * Services Region.
   *
   * @returns Success
   *
   * @throws {@link Memories.ListMemoriesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listMemories(
    request: Memories.ListMemoriesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListMemoriesOutput, Memories.ListMemoriesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/memories/"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => memoriesRequestSchema)) },
      },
      {
        success: { kind: "json", schema: listMemoriesOutputSchema },
        errorFactory: Memories.ListMemoriesError,
      },
      options,
    );
  }
}

export namespace Memories {
  export type CreateMemoryRequest = {
    body?: MemoriesCreateRequest;
  };

  export class CreateMemoryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"bedrockAgentcoreControlServiceException", BedrockAgentcoreControlServiceException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"bedrockAgentcoreControlThrottledException", BedrockAgentcoreControlThrottledException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateMemoryError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 500,
        kind: "bedrockAgentcoreControlServiceException",
        decode: { kind: "json", schema: bedrockAgentcoreControlServiceExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      {
        on: 429,
        kind: "bedrockAgentcoreControlThrottledException",
        decode: { kind: "json", schema: bedrockAgentcoreControlThrottledExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type DeleteAgentMemoryRequest = {
    /** The unique identifier of the agent to which the alias belongs. */
    agentId: string;
    /** The unique identifier of an alias of an agent. */
    agentAliasId: string;
    /** The unique identifier of the memory. */
    memoryId?: string;
    /** The unique session identifier of the memory. */
    sessionId?: string;
  };

  export class DeleteAgentMemoryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"conflictException", ConflictException>
      | Declared<"dependencyFailedException", DependencyFailedException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAgentMemoryError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 502, kind: "badGatewayException", decode: { kind: "json", schema: badGatewayExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 424,
        kind: "dependencyFailedException",
        decode: { kind: "json", schema: dependencyFailedExceptionSchema },
      },
      {
        on: 500,
        kind: "bedrockAgentRuntimeInternalServerException",
        decode: { kind: "json", schema: bedrockAgentRuntimeInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetAgentMemoryRequest = {
    /** The unique identifier of the agent to which the alias belongs. */
    agentId: string;
    /** The unique identifier of an alias of an agent. */
    agentAliasId: string;
    /** The type of memory. */
    memoryType: MemoryType;
    /** The unique identifier of the memory. */
    memoryId: string;
    /**
     * If the total number of results is greater than the maxItems value provided in the request,
     * enter the token returned in the nextToken field in the response in this field to return the
     * next batch of results.
     */
    nextToken?: string;
    /**
     * The maximum number of items to return in the response. If the total number of results is
     * greater than this value, use the token returned in the response in the nextToken field when
     * making another request to return the next batch of results.
     */
    maxItems?: number;
  };

  export class GetAgentMemoryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"conflictException", ConflictException>
      | Declared<"dependencyFailedException", DependencyFailedException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAgentMemoryError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 502, kind: "badGatewayException", decode: { kind: "json", schema: badGatewayExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 424,
        kind: "dependencyFailedException",
        decode: { kind: "json", schema: dependencyFailedExceptionSchema },
      },
      {
        on: 500,
        kind: "bedrockAgentRuntimeInternalServerException",
        decode: { kind: "json", schema: bedrockAgentRuntimeInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListMemoriesRequest = {
    body?: MemoriesRequest;
  };

  export class ListMemoriesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"bedrockAgentcoreControlServiceException", BedrockAgentcoreControlServiceException>
      | Declared<"bedrockAgentcoreControlThrottledException", BedrockAgentcoreControlThrottledException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMemoriesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 500,
        kind: "bedrockAgentcoreControlServiceException",
        decode: { kind: "json", schema: bedrockAgentcoreControlServiceExceptionSchema },
      },
      {
        on: 429,
        kind: "bedrockAgentcoreControlThrottledException",
        decode: { kind: "json", schema: bedrockAgentcoreControlThrottledExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }
}
