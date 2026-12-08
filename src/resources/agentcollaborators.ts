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
  agentsAgentversionsAgentcollaboratorsCollaboratorIdRequestSchema,
  type AgentsAgentversionsAgentcollaboratorsCollaboratorIdRequest,
} from "../models/agents-agentversions-agentcollaborators-collaborator-id-request.js";
import {
  agentsAgentversionsAgentcollaboratorsRequestListAgentCollaboratorsSchema,
  type AgentsAgentversionsAgentcollaboratorsRequestListAgentCollaborators,
} from "../models/agents-agentversions-agentcollaborators-request-list-agent-collaborators.js";
import {
  agentsAgentversionsAgentcollaboratorsRequestSchema,
  type AgentsAgentversionsAgentcollaboratorsRequest,
} from "../models/agents-agentversions-agentcollaborators-request.js";
import {
  associateAgentCollaboratorResponseSchema,
  type AssociateAgentCollaboratorResponse,
} from "../models/associate-agent-collaborator-response.js";
import {
  bedrockAgentValidationExceptionSchema,
  type BedrockAgentValidationException,
} from "../models/bedrock-agent-validation-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  getAgentCollaboratorResponseSchema,
  type GetAgentCollaboratorResponse,
} from "../models/get-agent-collaborator-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAgentCollaboratorsResponseSchema,
  type ListAgentCollaboratorsResponse,
} from "../models/list-agent-collaborators-response.js";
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
  updateAgentCollaboratorResponseSchema,
  type UpdateAgentCollaboratorResponse,
} from "../models/update-agent-collaborator-response.js";
import type { Servers } from "../servers.js";

export class Agentcollaborators {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Agent Collaborator
   *
   * @remarks
   * Makes an agent a collaborator for another agent.
   *
   * @returns Success
   *
   * @throws {@link Agentcollaborators.AssociateAgentCollaboratorError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateAgentCollaborator(
    request: Agentcollaborators.AssociateAgentCollaboratorRequest,
    options?: RequestOptions,
  ): ApiPromise<AssociateAgentCollaboratorResponse, Agentcollaborators.AssociateAgentCollaboratorError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/agents/{agentId}/agentversions/{agentVersion}/agentcollaborators/",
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
          schema: s.optional(s.lazy(() => agentsAgentversionsAgentcollaboratorsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: associateAgentCollaboratorResponseSchema },
        errorFactory: Agentcollaborators.AssociateAgentCollaboratorError,
      },
      options,
    );
  }

  /**
   * Disassociate Agent Collaborator
   *
   * @remarks
   * Disassociates an agent collaborator.
   *
   * @returns Success
   *
   * @throws {@link Agentcollaborators.DisassociateAgentCollaboratorError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateAgentCollaborator(
    request: Agentcollaborators.DisassociateAgentCollaboratorRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Agentcollaborators.DisassociateAgentCollaboratorError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/agents/{agentId}/agentversions/{agentVersion}/agentcollaborators/{collaboratorId}/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "agentId", value: request.agentId, schema: s.string() },
          { name: "agentVersion", value: request.agentVersion, schema: s.string() },
          { name: "collaboratorId", value: request.collaboratorId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Agentcollaborators.DisassociateAgentCollaboratorError,
      },
      options,
    );
  }

  /**
   * Get Agent Collaborator
   *
   * @remarks
   * Retrieves information about an agent's collaborator.
   *
   * @returns Success
   *
   * @throws {@link Agentcollaborators.GetAgentCollaboratorError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAgentCollaborator(
    request: Agentcollaborators.GetAgentCollaboratorRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAgentCollaboratorResponse, Agentcollaborators.GetAgentCollaboratorError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/agents/{agentId}/agentversions/{agentVersion}/agentcollaborators/{collaboratorId}/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "agentId", value: request.agentId, schema: s.string() },
          { name: "agentVersion", value: request.agentVersion, schema: s.string() },
          { name: "collaboratorId", value: request.collaboratorId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAgentCollaboratorResponseSchema },
        errorFactory: Agentcollaborators.GetAgentCollaboratorError,
      },
      options,
    );
  }

  /**
   * List Agent Collaborators
   *
   * @remarks
   * Retrieve a list of an agent's collaborators.
   *
   * @returns Success
   *
   * @throws {@link Agentcollaborators.ListAgentCollaboratorsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAgentCollaborators(
    request: Agentcollaborators.ListAgentCollaboratorsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAgentCollaboratorsResponse, Agentcollaborators.ListAgentCollaboratorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/agents/{agentId}/agentversions/{agentVersion}/agentcollaborators/",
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
          schema: s.optional(
            s.lazy(() => agentsAgentversionsAgentcollaboratorsRequestListAgentCollaboratorsSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: listAgentCollaboratorsResponseSchema },
        errorFactory: Agentcollaborators.ListAgentCollaboratorsError,
      },
      options,
    );
  }

  /**
   * Update Agent Collaborator
   *
   * @remarks
   * Updates an agent's collaborator.
   *
   * @returns Success
   *
   * @throws {@link Agentcollaborators.UpdateAgentCollaboratorError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAgentCollaborator(
    request: Agentcollaborators.UpdateAgentCollaboratorRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateAgentCollaboratorResponse, Agentcollaborators.UpdateAgentCollaboratorError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/agents/{agentId}/agentversions/{agentVersion}/agentcollaborators/{collaboratorId}/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "agentId", value: request.agentId, schema: s.string() },
          { name: "agentVersion", value: request.agentVersion, schema: s.string() },
          { name: "collaboratorId", value: request.collaboratorId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => agentsAgentversionsAgentcollaboratorsCollaboratorIdRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAgentCollaboratorResponseSchema },
        errorFactory: Agentcollaborators.UpdateAgentCollaboratorError,
      },
      options,
    );
  }
}

export namespace Agentcollaborators {
  export type AssociateAgentCollaboratorRequest = {
    /** The agent's ID. */
    agentId: string;
    /** An agent version. */
    agentVersion: string;
    body?: AgentsAgentversionsAgentcollaboratorsRequest;
  };

  export class AssociateAgentCollaboratorError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateAgentCollaboratorError> = [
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

  export type DisassociateAgentCollaboratorRequest = {
    /** An agent ID. */
    agentId: string;
    /** The agent's version. */
    agentVersion: string;
    /** The collaborator's ID. */
    collaboratorId: string;
  };

  export class DisassociateAgentCollaboratorError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateAgentCollaboratorError> = [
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

  export type GetAgentCollaboratorRequest = {
    /** The agent's ID. */
    agentId: string;
    /** The agent's version. */
    agentVersion: string;
    /** The collaborator's ID. */
    collaboratorId: string;
  };

  export class GetAgentCollaboratorError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAgentCollaboratorError> = [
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

  export type ListAgentCollaboratorsRequest = {
    /** The agent's ID. */
    agentId: string;
    /** The agent's version. */
    agentVersion: string;
    body?: AgentsAgentversionsAgentcollaboratorsRequestListAgentCollaborators;
  };

  export class ListAgentCollaboratorsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAgentCollaboratorsError> = [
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

  export type UpdateAgentCollaboratorRequest = {
    /** The agent's ID. */
    agentId: string;
    /** The agent's version. */
    agentVersion: string;
    /** The collaborator's ID. */
    collaboratorId: string;
    body?: AgentsAgentversionsAgentcollaboratorsCollaboratorIdRequest;
  };

  export class UpdateAgentCollaboratorError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAgentCollaboratorError> = [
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
