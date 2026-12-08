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
  agentsAgentversionsRequestSchema,
  type AgentsAgentversionsRequest,
} from "../models/agents-agentversions-request.js";
import {
  bedrockAgentValidationExceptionSchema,
  type BedrockAgentValidationException,
} from "../models/bedrock-agent-validation-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  deleteAgentVersionResponseSchema,
  type DeleteAgentVersionResponse,
} from "../models/delete-agent-version-response.js";
import {
  getAgentVersionResponseSchema,
  type GetAgentVersionResponse,
} from "../models/get-agent-version-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAgentVersionsResponseSchema,
  type ListAgentVersionsResponse,
} from "../models/list-agent-versions-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class Agentversions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Agent Version
   *
   * @remarks
   * Deletes a version of an agent.
   *
   * @returns Success
   *
   * @throws {@link Agentversions.DeleteAgentVersionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAgentVersion(
    request: Agentversions.DeleteAgentVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteAgentVersionResponse, Agentversions.DeleteAgentVersionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/agents/{agentId}/agentversions/{agentVersion}/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "agentId", value: request.agentId, schema: s.string() },
          { name: "agentVersion", value: request.agentVersion, schema: s.string() },
        ],
        query: [
          {
            name: "skipResourceInUseCheck",
            value: request.skipResourceInUseCheck,
            schema: s.optional(s.boolean()),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteAgentVersionResponseSchema },
        errorFactory: Agentversions.DeleteAgentVersionError,
      },
      options,
    );
  }

  /**
   * Get Agent Version
   *
   * @remarks
   * Gets details about a version of an agent.
   *
   * @returns Success
   *
   * @throws {@link Agentversions.GetAgentVersionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAgentVersion(
    request: Agentversions.GetAgentVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAgentVersionResponse, Agentversions.GetAgentVersionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/agents/{agentId}/agentversions/{agentVersion}/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "agentId", value: request.agentId, schema: s.string() },
          { name: "agentVersion", value: request.agentVersion, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAgentVersionResponseSchema },
        errorFactory: Agentversions.GetAgentVersionError,
      },
      options,
    );
  }

  /**
   * List Agent Versions
   *
   * @remarks
   * Lists the versions of an agent and information about each version.
   *
   * @returns Success
   *
   * @throws {@link Agentversions.ListAgentVersionsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAgentVersions(
    request: Agentversions.ListAgentVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAgentVersionsResponse, Agentversions.ListAgentVersionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/agents/{agentId}/agentversions/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "agentId", value: request.agentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => agentsAgentversionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listAgentVersionsResponseSchema },
        errorFactory: Agentversions.ListAgentVersionsError,
      },
      options,
    );
  }
}

export namespace Agentversions {
  export type DeleteAgentVersionRequest = {
    /** The unique identifier of the agent that the version belongs to. */
    agentId: string;
    /** The version of the agent to delete. */
    agentVersion: string;
    /**
     * By default, this value is false and deletion is stopped if the resource is in use. If you set
     * it to true, the resource will be deleted even if the resource is in use.
     */
    skipResourceInUseCheck?: boolean;
  };

  export class DeleteAgentVersionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAgentVersionError> = [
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
        kind: "bedrockAgentValidationException",
        decode: { kind: "json", schema: bedrockAgentValidationExceptionSchema },
      },
    ];
  }

  export type GetAgentVersionRequest = {
    /** The unique identifier of the agent. */
    agentId: string;
    /** The version of the agent. */
    agentVersion: string;
  };

  export class GetAgentVersionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAgentVersionError> = [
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

  export type ListAgentVersionsRequest = {
    /** The unique identifier of the agent. */
    agentId: string;
    body?: AgentsAgentversionsRequest;
  };

  export class ListAgentVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAgentVersionsError> = [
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
}
