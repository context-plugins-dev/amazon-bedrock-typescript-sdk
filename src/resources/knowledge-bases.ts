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
  agentsAgentversionsKnowledgebasesKnowledgeBaseIdRequestSchema,
  type AgentsAgentversionsKnowledgebasesKnowledgeBaseIdRequest,
} from "../models/agents-agentversions-knowledgebases-knowledge-base-id-request.js";
import {
  agentsAgentversionsKnowledgebasesRequestListAgentKnowledgeBasesSchema,
  type AgentsAgentversionsKnowledgebasesRequestListAgentKnowledgeBases,
} from "../models/agents-agentversions-knowledgebases-request-list-agent-knowledge-bases.js";
import {
  agentsAgentversionsKnowledgebasesRequestSchema,
  type AgentsAgentversionsKnowledgebasesRequest,
} from "../models/agents-agentversions-knowledgebases-request.js";
import {
  associateAgentKnowledgeBaseResponseSchema,
  type AssociateAgentKnowledgeBaseResponse,
} from "../models/associate-agent-knowledge-base-response.js";
import {
  bedrockAgentValidationExceptionSchema,
  type BedrockAgentValidationException,
} from "../models/bedrock-agent-validation-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createKnowledgeBaseResponseSchema,
  type CreateKnowledgeBaseResponse,
} from "../models/create-knowledge-base-response.js";
import {
  deleteKnowledgeBaseResponseSchema,
  type DeleteKnowledgeBaseResponse,
} from "../models/delete-knowledge-base-response.js";
import {
  getAgentKnowledgeBaseResponseSchema,
  type GetAgentKnowledgeBaseResponse,
} from "../models/get-agent-knowledge-base-response.js";
import {
  getKnowledgeBaseResponseSchema,
  type GetKnowledgeBaseResponse,
} from "../models/get-knowledge-base-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  knowledgebasesRequestListKnowledgeBasesSchema,
  type KnowledgebasesRequestListKnowledgeBases,
} from "../models/knowledgebases-request-list-knowledge-bases.js";
import {
  knowledgebasesRequestUpdateKnowledgeBaseSchema,
  type KnowledgebasesRequestUpdateKnowledgeBase,
} from "../models/knowledgebases-request-update-knowledge-base.js";
import { knowledgebasesRequestSchema, type KnowledgebasesRequest } from "../models/knowledgebases-request.js";
import {
  listAgentKnowledgeBasesResponseSchema,
  type ListAgentKnowledgeBasesResponse,
} from "../models/list-agent-knowledge-bases-response.js";
import {
  listKnowledgeBasesResponseSchema,
  type ListKnowledgeBasesResponse,
} from "../models/list-knowledge-bases-response.js";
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
  updateAgentKnowledgeBaseResponseSchema,
  type UpdateAgentKnowledgeBaseResponse,
} from "../models/update-agent-knowledge-base-response.js";
import {
  updateKnowledgeBaseResponseSchema,
  type UpdateKnowledgeBaseResponse,
} from "../models/update-knowledge-base-response.js";
import type { Servers } from "../servers.js";

export class KnowledgeBases {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Agent Knowledge Base
   *
   * @remarks
   * Associates a knowledge base with an agent. If a knowledge base is associated and its indexState
   * is set to Enabled, the agent queries the knowledge base for information to augment its response
   * to the user.
   *
   * @returns Success
   *
   * @throws {@link KnowledgeBases.AssociateAgentKnowledgeBaseError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateAgentKnowledgeBase(
    request: KnowledgeBases.AssociateAgentKnowledgeBaseRequest,
    options?: RequestOptions,
  ): ApiPromise<AssociateAgentKnowledgeBaseResponse, KnowledgeBases.AssociateAgentKnowledgeBaseError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/agents/{agentId}/agentversions/{agentVersion}/knowledgebases/",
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
          schema: s.optional(s.lazy(() => agentsAgentversionsKnowledgebasesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: associateAgentKnowledgeBaseResponseSchema },
        errorFactory: KnowledgeBases.AssociateAgentKnowledgeBaseError,
      },
      options,
    );
  }

  /**
   * Create Knowledge Base
   *
   * @remarks
   * Creates a knowledge base. A knowledge base contains your data sources so that Large Language
   * Models (LLMs) can use your data. To create a knowledge base, you must first set up your data
   * sources and configure a supported vector store. For more information, see Set up a knowledge
   * base. To create a managed knowledge base, provide a managedKnowledgeBaseConfiguration during
   * creation. For more information, see Build a managed knowledge base. Provide the name and an
   * optional description. Provide the Amazon Resource Name (ARN) with permissions to create a
   * knowledge base in the roleArn field. For managed knowledge bases, set embeddingModelType to
   * MANAGED to use the service-managed embedding model, or CUSTOM with an embeddingModelArn to use
   * your own. To use your own KMS key for encryption, provide the ARN in
   * serverSideEncryptionConfiguration. No vector store configuration is required for managed
   * knowledge bases. For self-managed knowledge bases, provide the embedding model to use in the
   * embeddingModelArn field in the knowledgeBaseConfiguration object. For self-managed knowledge
   * bases, provide the configuration for your vector store in the storageConfiguration object. For
   * an Amazon OpenSearch
   *
   * @returns Success
   *
   * @throws {@link KnowledgeBases.CreateKnowledgeBaseError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createKnowledgeBase(
    request: KnowledgeBases.CreateKnowledgeBaseRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateKnowledgeBaseResponse, KnowledgeBases.CreateKnowledgeBaseError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/knowledgebases/"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => knowledgebasesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createKnowledgeBaseResponseSchema },
        errorFactory: KnowledgeBases.CreateKnowledgeBaseError,
      },
      options,
    );
  }

  /**
   * Delete Knowledge Base
   *
   * @remarks
   * Deletes a knowledge base. Before deleting a knowledge base, you should disassociate the
   * knowledge base from any agents that it is associated with by making a
   * DisassociateAgentKnowledgeBase request.
   *
   * @returns Success
   *
   * @throws {@link KnowledgeBases.DeleteKnowledgeBaseError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteKnowledgeBase(
    request: KnowledgeBases.DeleteKnowledgeBaseRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteKnowledgeBaseResponse, KnowledgeBases.DeleteKnowledgeBaseError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/knowledgebases/{knowledgeBaseId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "knowledgeBaseId", value: request.knowledgeBaseId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteKnowledgeBaseResponseSchema },
        errorFactory: KnowledgeBases.DeleteKnowledgeBaseError,
      },
      options,
    );
  }

  /**
   * Disassociate Agent Knowledge Base
   *
   * @remarks
   * Disassociates a knowledge base from an agent.
   *
   * @returns Success
   *
   * @throws {@link KnowledgeBases.DisassociateAgentKnowledgeBaseError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateAgentKnowledgeBase(
    request: KnowledgeBases.DisassociateAgentKnowledgeBaseRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, KnowledgeBases.DisassociateAgentKnowledgeBaseError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/agents/{agentId}/agentversions/{agentVersion}/knowledgebases/{knowledgeBaseId}/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "agentId", value: request.agentId, schema: s.string() },
          { name: "agentVersion", value: request.agentVersion, schema: s.string() },
          { name: "knowledgeBaseId", value: request.knowledgeBaseId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: KnowledgeBases.DisassociateAgentKnowledgeBaseError,
      },
      options,
    );
  }

  /**
   * Get Agent Knowledge Base
   *
   * @remarks
   * Gets information about a knowledge base associated with an agent.
   *
   * @returns Success
   *
   * @throws {@link KnowledgeBases.GetAgentKnowledgeBaseError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAgentKnowledgeBase(
    request: KnowledgeBases.GetAgentKnowledgeBaseRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAgentKnowledgeBaseResponse, KnowledgeBases.GetAgentKnowledgeBaseError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/agents/{agentId}/agentversions/{agentVersion}/knowledgebases/{knowledgeBaseId}/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "agentId", value: request.agentId, schema: s.string() },
          { name: "agentVersion", value: request.agentVersion, schema: s.string() },
          { name: "knowledgeBaseId", value: request.knowledgeBaseId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAgentKnowledgeBaseResponseSchema },
        errorFactory: KnowledgeBases.GetAgentKnowledgeBaseError,
      },
      options,
    );
  }

  /**
   * Get Knowledge Base
   *
   * @remarks
   * Gets information about a knowledge base.
   *
   * @returns Success
   *
   * @throws {@link KnowledgeBases.GetKnowledgeBaseError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getKnowledgeBase(
    request: KnowledgeBases.GetKnowledgeBaseRequest,
    options?: RequestOptions,
  ): ApiPromise<GetKnowledgeBaseResponse, KnowledgeBases.GetKnowledgeBaseError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/knowledgebases/{knowledgeBaseId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "knowledgeBaseId", value: request.knowledgeBaseId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getKnowledgeBaseResponseSchema },
        errorFactory: KnowledgeBases.GetKnowledgeBaseError,
      },
      options,
    );
  }

  /**
   * List Agent Knowledge Bases
   *
   * @remarks
   * Lists knowledge bases associated with an agent and information about each one.
   *
   * @returns Success
   *
   * @throws {@link KnowledgeBases.ListAgentKnowledgeBasesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAgentKnowledgeBases(
    request: KnowledgeBases.ListAgentKnowledgeBasesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAgentKnowledgeBasesResponse, KnowledgeBases.ListAgentKnowledgeBasesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/agents/{agentId}/agentversions/{agentVersion}/knowledgebases/",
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
            s.lazy(() => agentsAgentversionsKnowledgebasesRequestListAgentKnowledgeBasesSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: listAgentKnowledgeBasesResponseSchema },
        errorFactory: KnowledgeBases.ListAgentKnowledgeBasesError,
      },
      options,
    );
  }

  /**
   * List Knowledge Bases
   *
   * @remarks
   * Lists the knowledge bases in an account. The list also includesinformation about each knowledge
   * base.
   *
   * @returns Success
   *
   * @throws {@link KnowledgeBases.ListKnowledgeBasesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listKnowledgeBases(
    request: KnowledgeBases.ListKnowledgeBasesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListKnowledgeBasesResponse, KnowledgeBases.ListKnowledgeBasesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/knowledgebases/"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => knowledgebasesRequestListKnowledgeBasesSchema)),
        },
      },
      {
        success: { kind: "json", schema: listKnowledgeBasesResponseSchema },
        errorFactory: KnowledgeBases.ListKnowledgeBasesError,
      },
      options,
    );
  }

  /**
   * Update Agent Knowledge Base
   *
   * @remarks
   * Updates the configuration for a knowledge base that has been associated with an agent.
   *
   * @returns Success
   *
   * @throws {@link KnowledgeBases.UpdateAgentKnowledgeBaseError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAgentKnowledgeBase(
    request: KnowledgeBases.UpdateAgentKnowledgeBaseRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateAgentKnowledgeBaseResponse, KnowledgeBases.UpdateAgentKnowledgeBaseError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/agents/{agentId}/agentversions/{agentVersion}/knowledgebases/{knowledgeBaseId}/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "agentId", value: request.agentId, schema: s.string() },
          { name: "agentVersion", value: request.agentVersion, schema: s.string() },
          { name: "knowledgeBaseId", value: request.knowledgeBaseId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => agentsAgentversionsKnowledgebasesKnowledgeBaseIdRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAgentKnowledgeBaseResponseSchema },
        errorFactory: KnowledgeBases.UpdateAgentKnowledgeBaseError,
      },
      options,
    );
  }

  /**
   * Update Knowledge Base
   *
   * @remarks
   * Updates the configuration of a knowledge base with the fields that you specify. Because all
   * fields will be overwritten, you must include the same values for fields that you want to keep
   * the same. You can change the following fields: name description roleArn You can't change the
   * knowledgeBaseConfiguration or storageConfiguration fields, so you must specify the same
   * configurations as when you created the knowledge base. You can send a GetKnowledgeBase request
   * and copy the same configurations.
   *
   * @returns Success
   *
   * @throws {@link KnowledgeBases.UpdateKnowledgeBaseError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateKnowledgeBase(
    request: KnowledgeBases.UpdateKnowledgeBaseRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateKnowledgeBaseResponse, KnowledgeBases.UpdateKnowledgeBaseError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/knowledgebases/{knowledgeBaseId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "knowledgeBaseId", value: request.knowledgeBaseId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => knowledgebasesRequestUpdateKnowledgeBaseSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateKnowledgeBaseResponseSchema },
        errorFactory: KnowledgeBases.UpdateKnowledgeBaseError,
      },
      options,
    );
  }
}

export namespace KnowledgeBases {
  export type AssociateAgentKnowledgeBaseRequest = {
    /** The unique identifier of the agent with which you want to associate the knowledge base. */
    agentId: string;
    /** The version of the agent with which you want to associate the knowledge base. */
    agentVersion: string;
    body?: AgentsAgentversionsKnowledgebasesRequest;
  };

  export class AssociateAgentKnowledgeBaseError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateAgentKnowledgeBaseError> = [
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

  export type CreateKnowledgeBaseRequest = {
    body?: KnowledgebasesRequest;
  };

  export class CreateKnowledgeBaseError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateKnowledgeBaseError> = [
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
        kind: "bedrockAgentValidationException",
        decode: { kind: "json", schema: bedrockAgentValidationExceptionSchema },
      },
    ];
  }

  export type DeleteKnowledgeBaseRequest = {
    /** The unique identifier of the knowledge base to delete. */
    knowledgeBaseId: string;
  };

  export class DeleteKnowledgeBaseError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteKnowledgeBaseError> = [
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

  export type DisassociateAgentKnowledgeBaseRequest = {
    /** The unique identifier of the agent from which to disassociate the knowledge base. */
    agentId: string;
    /** The version of the agent from which to disassociate the knowledge base. */
    agentVersion: string;
    /** The unique identifier of the knowledge base to disassociate. */
    knowledgeBaseId: string;
  };

  export class DisassociateAgentKnowledgeBaseError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateAgentKnowledgeBaseError> = [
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

  export type GetAgentKnowledgeBaseRequest = {
    /** The unique identifier of the agent with which the knowledge base is associated. */
    agentId: string;
    /** The version of the agent with which the knowledge base is associated. */
    agentVersion: string;
    /** The unique identifier of the knowledge base associated with the agent. */
    knowledgeBaseId: string;
  };

  export class GetAgentKnowledgeBaseError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAgentKnowledgeBaseError> = [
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

  export type GetKnowledgeBaseRequest = {
    /** The unique identifier of the knowledge base you want to get information on. */
    knowledgeBaseId: string;
  };

  export class GetKnowledgeBaseError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetKnowledgeBaseError> = [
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

  export type ListAgentKnowledgeBasesRequest = {
    /**
     * The unique identifier of the agent for which to return information about knowledge bases
     * associated with it.
     */
    agentId: string;
    /**
     * The version of the agent for which to return information about knowledge bases associated
     * with it.
     */
    agentVersion: string;
    body?: AgentsAgentversionsKnowledgebasesRequestListAgentKnowledgeBases;
  };

  export class ListAgentKnowledgeBasesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAgentKnowledgeBasesError> = [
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

  export type ListKnowledgeBasesRequest = {
    body?: KnowledgebasesRequestListKnowledgeBases;
  };

  export class ListKnowledgeBasesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListKnowledgeBasesError> = [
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
        kind: "bedrockAgentValidationException",
        decode: { kind: "json", schema: bedrockAgentValidationExceptionSchema },
      },
    ];
  }

  export type UpdateAgentKnowledgeBaseRequest = {
    /**
     * The unique identifier of the agent associated with the knowledge base that you want to
     * update.
     */
    agentId: string;
    /** The version of the agent associated with the knowledge base that you want to update. */
    agentVersion: string;
    /** The unique identifier of the knowledge base that has been associated with an agent. */
    knowledgeBaseId: string;
    body?: AgentsAgentversionsKnowledgebasesKnowledgeBaseIdRequest;
  };

  export class UpdateAgentKnowledgeBaseError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAgentKnowledgeBaseError> = [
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

  export type UpdateKnowledgeBaseRequest = {
    /** The unique identifier of the knowledge base to update. */
    knowledgeBaseId: string;
    body?: KnowledgebasesRequestUpdateKnowledgeBase;
  };

  export class UpdateKnowledgeBaseError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateKnowledgeBaseError> = [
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
}
