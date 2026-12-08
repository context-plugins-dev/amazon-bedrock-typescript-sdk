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
  agentsAgentversionsActiongroupsActionGroupIdRequestSchema,
  type AgentsAgentversionsActiongroupsActionGroupIdRequest,
} from "../models/agents-agentversions-actiongroups-action-group-id-request.js";
import {
  agentsAgentversionsActiongroupsRequestListAgentActionGroupsSchema,
  type AgentsAgentversionsActiongroupsRequestListAgentActionGroups,
} from "../models/agents-agentversions-actiongroups-request-list-agent-action-groups.js";
import {
  agentsAgentversionsActiongroupsRequestSchema,
  type AgentsAgentversionsActiongroupsRequest,
} from "../models/agents-agentversions-actiongroups-request.js";
import {
  bedrockAgentValidationExceptionSchema,
  type BedrockAgentValidationException,
} from "../models/bedrock-agent-validation-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createAgentActionGroupResponseSchema,
  type CreateAgentActionGroupResponse,
} from "../models/create-agent-action-group-response.js";
import {
  getAgentActionGroupResponseSchema,
  type GetAgentActionGroupResponse,
} from "../models/get-agent-action-group-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAgentActionGroupsResponseSchema,
  type ListAgentActionGroupsResponse,
} from "../models/list-agent-action-groups-response.js";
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
  updateAgentActionGroupResponseSchema,
  type UpdateAgentActionGroupResponse,
} from "../models/update-agent-action-group-response.js";
import type { Servers } from "../servers.js";

export class Actiongroups {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Agent Action Group
   *
   * @remarks
   * Creates an action group for an agent. An action group represents the actions that an agent can
   * carry out for the customer by defining the APIs that an agent can call and the logic for
   * calling them. To allow your agent to request the user for additional information when trying to
   * complete a task, add an action group with the parentActionGroupSignature field set to
   * AMAZON.UserInput. To allow your agent to generate, run, and troubleshoot code when trying to
   * complete a task, add an action group with the parentActionGroupSignature field set to
   * AMAZON.CodeInterpreter. You must leave the description, apiSchema, and actionGroupExecutor
   * fields blank for this action group. During orchestration, if your agent determines that it
   * needs to invoke an API in an action group, but doesn't have enough information to complete the
   * API request, it will invoke this action group instead and return an Observation reprompting the
   * user for more information.
   *
   * @returns Success
   *
   * @throws {@link Actiongroups.CreateAgentActionGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAgentActionGroup(
    request: Actiongroups.CreateAgentActionGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateAgentActionGroupResponse, Actiongroups.CreateAgentActionGroupError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/agents/{agentId}/agentversions/{agentVersion}/actiongroups/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "agentId", value: request.agentId, schema: s.string() },
          { name: "agentVersion", value: request.agentVersion, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => agentsAgentversionsActiongroupsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createAgentActionGroupResponseSchema },
        errorFactory: Actiongroups.CreateAgentActionGroupError,
      },
      options,
    );
  }

  /**
   * Delete Agent Action Group
   *
   * @remarks
   * Deletes an action group in an agent.
   *
   * @returns Success
   *
   * @throws {@link Actiongroups.DeleteAgentActionGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAgentActionGroup(
    request: Actiongroups.DeleteAgentActionGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Actiongroups.DeleteAgentActionGroupError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/agents/{agentId}/agentversions/{agentVersion}/actiongroups/{actionGroupId}/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "agentId", value: request.agentId, schema: s.string() },
          { name: "agentVersion", value: request.agentVersion, schema: s.string() },
          { name: "actionGroupId", value: request.actionGroupId, schema: s.string() },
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
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Actiongroups.DeleteAgentActionGroupError,
      },
      options,
    );
  }

  /**
   * Get Agent Action Group
   *
   * @remarks
   * Gets information about an action group for an agent.
   *
   * @returns Success
   *
   * @throws {@link Actiongroups.GetAgentActionGroupError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAgentActionGroup(
    request: Actiongroups.GetAgentActionGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAgentActionGroupResponse, Actiongroups.GetAgentActionGroupError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/agents/{agentId}/agentversions/{agentVersion}/actiongroups/{actionGroupId}/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "agentId", value: request.agentId, schema: s.string() },
          { name: "agentVersion", value: request.agentVersion, schema: s.string() },
          { name: "actionGroupId", value: request.actionGroupId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAgentActionGroupResponseSchema },
        errorFactory: Actiongroups.GetAgentActionGroupError,
      },
      options,
    );
  }

  /**
   * List Agent Action Groups
   *
   * @remarks
   * Lists the action groups for an agent and information about each one.
   *
   * @returns Success
   *
   * @throws {@link Actiongroups.ListAgentActionGroupsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAgentActionGroups(
    request: Actiongroups.ListAgentActionGroupsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAgentActionGroupsResponse, Actiongroups.ListAgentActionGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/agents/{agentId}/agentversions/{agentVersion}/actiongroups/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "agentId", value: request.agentId, schema: s.string() },
          { name: "agentVersion", value: request.agentVersion, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => agentsAgentversionsActiongroupsRequestListAgentActionGroupsSchema)),
        },
      },
      {
        success: { kind: "json", schema: listAgentActionGroupsResponseSchema },
        errorFactory: Actiongroups.ListAgentActionGroupsError,
      },
      options,
    );
  }

  /**
   * Update Agent Action Group
   *
   * @remarks
   * Updates the configuration for an action group for an agent.
   *
   * @returns Success
   *
   * @throws {@link Actiongroups.UpdateAgentActionGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAgentActionGroup(
    request: Actiongroups.UpdateAgentActionGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateAgentActionGroupResponse, Actiongroups.UpdateAgentActionGroupError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/agents/{agentId}/agentversions/{agentVersion}/actiongroups/{actionGroupId}/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "agentId", value: request.agentId, schema: s.string() },
          { name: "agentVersion", value: request.agentVersion, schema: s.string() },
          { name: "actionGroupId", value: request.actionGroupId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => agentsAgentversionsActiongroupsActionGroupIdRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAgentActionGroupResponseSchema },
        errorFactory: Actiongroups.UpdateAgentActionGroupError,
      },
      options,
    );
  }
}

export namespace Actiongroups {
  export type CreateAgentActionGroupRequest = {
    /** The unique identifier of the agent for which to create the action group. */
    agentId: string;
    /** The version of the agent for which to create the action group. */
    agentVersion: string;
    body?: AgentsAgentversionsActiongroupsRequest;
  };

  export class CreateAgentActionGroupError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAgentActionGroupError> = [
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

  export type DeleteAgentActionGroupRequest = {
    /** The unique identifier of the agent that the action group belongs to. */
    agentId: string;
    /** The version of the agent that the action group belongs to. */
    agentVersion: string;
    /** The unique identifier of the action group to delete. */
    actionGroupId: string;
    /**
     * By default, this value is false and deletion is stopped if the resource is in use. If you set
     * it to true, the resource will be deleted even if the resource is in use.
     */
    skipResourceInUseCheck?: boolean;
  };

  export class DeleteAgentActionGroupError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAgentActionGroupError> = [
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

  export type GetAgentActionGroupRequest = {
    /** The unique identifier of the agent that the action group belongs to. */
    agentId: string;
    /** The version of the agent that the action group belongs to. */
    agentVersion: string;
    /** The unique identifier of the action group for which to get information. */
    actionGroupId: string;
  };

  export class GetAgentActionGroupError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAgentActionGroupError> = [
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

  export type ListAgentActionGroupsRequest = {
    /** The unique identifier of the agent. */
    agentId: string;
    /** The version of the agent. */
    agentVersion: string;
    body?: AgentsAgentversionsActiongroupsRequestListAgentActionGroups;
  };

  export class ListAgentActionGroupsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAgentActionGroupsError> = [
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

  export type UpdateAgentActionGroupRequest = {
    /** The unique identifier of the agent for which to update the action group. */
    agentId: string;
    /** The unique identifier of the agent version for which to update the action group. */
    agentVersion: string;
    /** The unique identifier of the action group. */
    actionGroupId: string;
    body?: AgentsAgentversionsActiongroupsActionGroupIdRequest;
  };

  export class UpdateAgentActionGroupError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAgentActionGroupError> = [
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
