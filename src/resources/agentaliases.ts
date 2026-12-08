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
  agentsAgentaliasesRequestListAgentAliasesSchema,
  type AgentsAgentaliasesRequestListAgentAliases,
} from "../models/agents-agentaliases-request-list-agent-aliases.js";
import {
  agentsAgentaliasesRequestUpdateAgentAliasSchema,
  type AgentsAgentaliasesRequestUpdateAgentAlias,
} from "../models/agents-agentaliases-request-update-agent-alias.js";
import {
  agentsAgentaliasesRequestSchema,
  type AgentsAgentaliasesRequest,
} from "../models/agents-agentaliases-request.js";
import {
  bedrockAgentValidationExceptionSchema,
  type BedrockAgentValidationException,
} from "../models/bedrock-agent-validation-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createAgentAliasResponseSchema,
  type CreateAgentAliasResponse,
} from "../models/create-agent-alias-response.js";
import {
  deleteAgentAliasResponseSchema,
  type DeleteAgentAliasResponse,
} from "../models/delete-agent-alias-response.js";
import {
  getAgentAliasResponseSchema,
  type GetAgentAliasResponse,
} from "../models/get-agent-alias-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAgentAliasesResponseSchema,
  type ListAgentAliasesResponse,
} from "../models/list-agent-aliases-response.js";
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
  updateAgentAliasResponseSchema,
  type UpdateAgentAliasResponse,
} from "../models/update-agent-alias-response.js";
import type { Servers } from "../servers.js";

export class Agentaliases {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Agent Alias
   *
   * @remarks
   * Creates an alias of an agent that can be used to deploy the agent.
   *
   * @returns Success
   *
   * @throws {@link Agentaliases.CreateAgentAliasError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAgentAlias(
    request: Agentaliases.CreateAgentAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateAgentAliasResponse, Agentaliases.CreateAgentAliasError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/agents/{agentId}/agentaliases/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "agentId", value: request.agentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => agentsAgentaliasesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createAgentAliasResponseSchema },
        errorFactory: Agentaliases.CreateAgentAliasError,
      },
      options,
    );
  }

  /**
   * Delete Agent Alias
   *
   * @remarks
   * Deletes an alias of an agent.
   *
   * @returns Success
   *
   * @throws {@link Agentaliases.DeleteAgentAliasError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAgentAlias(
    request: Agentaliases.DeleteAgentAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteAgentAliasResponse, Agentaliases.DeleteAgentAliasError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/agents/{agentId}/agentaliases/{agentAliasId}/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "agentId", value: request.agentId, schema: s.string() },
          { name: "agentAliasId", value: request.agentAliasId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteAgentAliasResponseSchema },
        errorFactory: Agentaliases.DeleteAgentAliasError,
      },
      options,
    );
  }

  /**
   * Get Agent Alias
   *
   * @remarks
   * Gets information about an alias of an agent.
   *
   * @returns Success
   *
   * @throws {@link Agentaliases.GetAgentAliasError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAgentAlias(
    request: Agentaliases.GetAgentAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAgentAliasResponse, Agentaliases.GetAgentAliasError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/agents/{agentId}/agentaliases/{agentAliasId}/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "agentId", value: request.agentId, schema: s.string() },
          { name: "agentAliasId", value: request.agentAliasId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAgentAliasResponseSchema },
        errorFactory: Agentaliases.GetAgentAliasError,
      },
      options,
    );
  }

  /**
   * List Agent Aliases
   *
   * @remarks
   * Lists the aliases of an agent and information about each one.
   *
   * @returns Success
   *
   * @throws {@link Agentaliases.ListAgentAliasesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAgentAliases(
    request: Agentaliases.ListAgentAliasesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAgentAliasesResponse, Agentaliases.ListAgentAliasesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/agents/{agentId}/agentaliases/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "agentId", value: request.agentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => agentsAgentaliasesRequestListAgentAliasesSchema)),
        },
      },
      {
        success: { kind: "json", schema: listAgentAliasesResponseSchema },
        errorFactory: Agentaliases.ListAgentAliasesError,
      },
      options,
    );
  }

  /**
   * Update Agent Alias
   *
   * @remarks
   * Updates configurations for an alias of an agent.
   *
   * @returns Success
   *
   * @throws {@link Agentaliases.UpdateAgentAliasError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAgentAlias(
    request: Agentaliases.UpdateAgentAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateAgentAliasResponse, Agentaliases.UpdateAgentAliasError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/agents/{agentId}/agentaliases/{agentAliasId}/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "agentId", value: request.agentId, schema: s.string() },
          { name: "agentAliasId", value: request.agentAliasId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => agentsAgentaliasesRequestUpdateAgentAliasSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAgentAliasResponseSchema },
        errorFactory: Agentaliases.UpdateAgentAliasError,
      },
      options,
    );
  }
}

export namespace Agentaliases {
  export type CreateAgentAliasRequest = {
    /** The unique identifier of the agent. */
    agentId: string;
    body?: AgentsAgentaliasesRequest;
  };

  export class CreateAgentAliasError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAgentAliasError> = [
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
        kind: "bedrockAgentValidationException",
        decode: { kind: "json", schema: bedrockAgentValidationExceptionSchema },
      },
    ];
  }

  export type DeleteAgentAliasRequest = {
    /** The unique identifier of the agent that the alias belongs to. */
    agentId: string;
    /** The unique identifier of the alias to delete. */
    agentAliasId: string;
  };

  export class DeleteAgentAliasError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAgentAliasError> = [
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
        kind: "bedrockAgentValidationException",
        decode: { kind: "json", schema: bedrockAgentValidationExceptionSchema },
      },
    ];
  }

  export type GetAgentAliasRequest = {
    /** The unique identifier of the agent to which the alias to get information belongs. */
    agentId: string;
    /** The unique identifier of the alias for which to get information. */
    agentAliasId: string;
  };

  export class GetAgentAliasError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAgentAliasError> = [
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
        kind: "bedrockAgentValidationException",
        decode: { kind: "json", schema: bedrockAgentValidationExceptionSchema },
      },
    ];
  }

  export type ListAgentAliasesRequest = {
    /** The unique identifier of the agent. */
    agentId: string;
    body?: AgentsAgentaliasesRequestListAgentAliases;
  };

  export class ListAgentAliasesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAgentAliasesError> = [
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
        kind: "bedrockAgentValidationException",
        decode: { kind: "json", schema: bedrockAgentValidationExceptionSchema },
      },
    ];
  }

  export type UpdateAgentAliasRequest = {
    /** The unique identifier of the agent. */
    agentId: string;
    /** The unique identifier of the alias. */
    agentAliasId: string;
    body?: AgentsAgentaliasesRequestUpdateAgentAlias;
  };

  export class UpdateAgentAliasError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAgentAliasError> = [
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
        kind: "bedrockAgentValidationException",
        decode: { kind: "json", schema: bedrockAgentValidationExceptionSchema },
      },
    ];
  }
}
