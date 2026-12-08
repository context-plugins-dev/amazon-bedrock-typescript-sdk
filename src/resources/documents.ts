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
  bedrockAgentValidationExceptionSchema,
  type BedrockAgentValidationException,
} from "../models/bedrock-agent-validation-exception.js";
import {
  deleteKnowledgeBaseDocumentsResponseSchema,
  type DeleteKnowledgeBaseDocumentsResponse,
} from "../models/delete-knowledge-base-documents-response.js";
import {
  getKnowledgeBaseDocumentsResponseSchema,
  type GetKnowledgeBaseDocumentsResponse,
} from "../models/get-knowledge-base-documents-response.js";
import {
  ingestKnowledgeBaseDocumentsResponseSchema,
  type IngestKnowledgeBaseDocumentsResponse,
} from "../models/ingest-knowledge-base-documents-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  knowledgebasesDatasourcesDocumentsDeleteDocumentsRequestSchema,
  type KnowledgebasesDatasourcesDocumentsDeleteDocumentsRequest,
} from "../models/knowledgebases-datasources-documents-delete-documents-request.js";
import {
  knowledgebasesDatasourcesDocumentsGetDocumentsRequestSchema,
  type KnowledgebasesDatasourcesDocumentsGetDocumentsRequest,
} from "../models/knowledgebases-datasources-documents-get-documents-request.js";
import {
  knowledgebasesDatasourcesDocumentsRequestListKnowledgeBaseDocumentsSchema,
  type KnowledgebasesDatasourcesDocumentsRequestListKnowledgeBaseDocuments,
} from "../models/knowledgebases-datasources-documents-request-list-knowledge-base-documents.js";
import {
  knowledgebasesDatasourcesDocumentsRequestSchema,
  type KnowledgebasesDatasourcesDocumentsRequest,
} from "../models/knowledgebases-datasources-documents-request.js";
import {
  listKnowledgeBaseDocumentsResponseSchema,
  type ListKnowledgeBaseDocumentsResponse,
} from "../models/list-knowledge-base-documents-response.js";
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

export class Documents {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Knowledge Base Documents
   *
   * @remarks
   * Deletes documents from a data source and syncs the changes to the knowledge base that is
   * connected to it. For more information, see Ingest changes directly into a knowledge base in the
   * Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link Documents.DeleteKnowledgeBaseDocumentsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteKnowledgeBaseDocuments(
    request: Documents.DeleteKnowledgeBaseDocumentsRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteKnowledgeBaseDocumentsResponse, Documents.DeleteKnowledgeBaseDocumentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/knowledgebases/{knowledgeBaseId}/datasources/{dataSourceId}/documents/deleteDocuments",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "knowledgeBaseId", value: request.knowledgeBaseId, schema: s.string() },
          { name: "dataSourceId", value: request.dataSourceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => knowledgebasesDatasourcesDocumentsDeleteDocumentsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: deleteKnowledgeBaseDocumentsResponseSchema },
        errorFactory: Documents.DeleteKnowledgeBaseDocumentsError,
      },
      options,
    );
  }

  /**
   * Get Knowledge Base Documents
   *
   * @remarks
   * Retrieves specific documents from a data source that is connected to a knowledge base. For more
   * information, see Ingest changes directly into a knowledge base in the Amazon Bedrock User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Documents.GetKnowledgeBaseDocumentsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getKnowledgeBaseDocuments(
    request: Documents.GetKnowledgeBaseDocumentsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetKnowledgeBaseDocumentsResponse, Documents.GetKnowledgeBaseDocumentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/knowledgebases/{knowledgeBaseId}/datasources/{dataSourceId}/documents/getDocuments",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "knowledgeBaseId", value: request.knowledgeBaseId, schema: s.string() },
          { name: "dataSourceId", value: request.dataSourceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => knowledgebasesDatasourcesDocumentsGetDocumentsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getKnowledgeBaseDocumentsResponseSchema },
        errorFactory: Documents.GetKnowledgeBaseDocumentsError,
      },
      options,
    );
  }

  /**
   * Ingest Knowledge Base Documents
   *
   * @remarks
   * Ingests documents directly into the knowledge base that is connected to the data source. The
   * dataSourceType specified in the content for each document must match the type of the data
   * source that you specify in the header. For more information, see Ingest changes directly into a
   * knowledge base in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link Documents.IngestKnowledgeBaseDocumentsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  ingestKnowledgeBaseDocuments(
    request: Documents.IngestKnowledgeBaseDocumentsRequest,
    options?: RequestOptions,
  ): ApiPromise<IngestKnowledgeBaseDocumentsResponse, Documents.IngestKnowledgeBaseDocumentsError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/knowledgebases/{knowledgeBaseId}/datasources/{dataSourceId}/documents",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "knowledgeBaseId", value: request.knowledgeBaseId, schema: s.string() },
          { name: "dataSourceId", value: request.dataSourceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => knowledgebasesDatasourcesDocumentsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: ingestKnowledgeBaseDocumentsResponseSchema },
        errorFactory: Documents.IngestKnowledgeBaseDocumentsError,
      },
      options,
    );
  }

  /**
   * List Knowledge Base Documents
   *
   * @remarks
   * Retrieves all the documents contained in a data source that is connected to a knowledge base.
   * For more information, see Ingest changes directly into a knowledge base in the Amazon Bedrock
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link Documents.ListKnowledgeBaseDocumentsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listKnowledgeBaseDocuments(
    request: Documents.ListKnowledgeBaseDocumentsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListKnowledgeBaseDocumentsResponse, Documents.ListKnowledgeBaseDocumentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/knowledgebases/{knowledgeBaseId}/datasources/{dataSourceId}/documents",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "knowledgeBaseId", value: request.knowledgeBaseId, schema: s.string() },
          { name: "dataSourceId", value: request.dataSourceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => knowledgebasesDatasourcesDocumentsRequestListKnowledgeBaseDocumentsSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: listKnowledgeBaseDocumentsResponseSchema },
        errorFactory: Documents.ListKnowledgeBaseDocumentsError,
      },
      options,
    );
  }
}

export namespace Documents {
  export type DeleteKnowledgeBaseDocumentsRequest = {
    /** The unique identifier of the knowledge base that is connected to the data source. */
    knowledgeBaseId: string;
    /** The unique identifier of the data source that contains the documents. */
    dataSourceId: string;
    body?: KnowledgebasesDatasourcesDocumentsDeleteDocumentsRequest;
  };

  export class DeleteKnowledgeBaseDocumentsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteKnowledgeBaseDocumentsError> = [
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

  export type GetKnowledgeBaseDocumentsRequest = {
    /** The unique identifier of the knowledge base that is connected to the data source. */
    knowledgeBaseId: string;
    /** The unique identifier of the data source that contains the documents. */
    dataSourceId: string;
    body?: KnowledgebasesDatasourcesDocumentsGetDocumentsRequest;
  };

  export class GetKnowledgeBaseDocumentsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetKnowledgeBaseDocumentsError> = [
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

  export type IngestKnowledgeBaseDocumentsRequest = {
    /** The unique identifier of the knowledge base to ingest the documents into. */
    knowledgeBaseId: string;
    /**
     * The unique identifier of the data source connected to the knowledge base that you're adding
     * documents to.
     */
    dataSourceId: string;
    body?: KnowledgebasesDatasourcesDocumentsRequest;
  };

  export class IngestKnowledgeBaseDocumentsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<IngestKnowledgeBaseDocumentsError> = [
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

  export type ListKnowledgeBaseDocumentsRequest = {
    /** The unique identifier of the knowledge base that is connected to the data source. */
    knowledgeBaseId: string;
    /** The unique identifier of the data source that contains the documents. */
    dataSourceId: string;
    body?: KnowledgebasesDatasourcesDocumentsRequestListKnowledgeBaseDocuments;
  };

  export class ListKnowledgeBaseDocumentsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListKnowledgeBaseDocumentsError> = [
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
