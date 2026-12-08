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
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createDataSourceResponseSchema,
  type CreateDataSourceResponse,
} from "../models/create-data-source-response.js";
import {
  deleteDataSourceResponseSchema,
  type DeleteDataSourceResponse,
} from "../models/delete-data-source-response.js";
import {
  getDataSourceResponseSchema,
  type GetDataSourceResponse,
} from "../models/get-data-source-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  knowledgebasesDatasourcesRequestListDataSourcesSchema,
  type KnowledgebasesDatasourcesRequestListDataSources,
} from "../models/knowledgebases-datasources-request-list-data-sources.js";
import {
  knowledgebasesDatasourcesRequestUpdateDataSourceSchema,
  type KnowledgebasesDatasourcesRequestUpdateDataSource,
} from "../models/knowledgebases-datasources-request-update-data-source.js";
import {
  knowledgebasesDatasourcesRequestSchema,
  type KnowledgebasesDatasourcesRequest,
} from "../models/knowledgebases-datasources-request.js";
import {
  listDataSourcesResponseSchema,
  type ListDataSourcesResponse,
} from "../models/list-data-sources-response.js";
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
  updateDataSourceResponseSchema,
  type UpdateDataSourceResponse,
} from "../models/update-data-source-response.js";
import type { Servers } from "../servers.js";

export class DataSources {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Data Source
   *
   * @remarks
   * Connects a knowledge base to a data source. You specify the configuration for the specific data
   * source service in the dataSourceConfiguration field. You can't change the chunkingConfiguration
   * after you create the data source connector.
   *
   * @returns Success
   *
   * @throws {@link DataSources.CreateDataSourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDataSource(
    request: DataSources.CreateDataSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateDataSourceResponse, DataSources.CreateDataSourceError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/knowledgebases/{knowledgeBaseId}/datasources/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "knowledgeBaseId", value: request.knowledgeBaseId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => knowledgebasesDatasourcesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDataSourceResponseSchema },
        errorFactory: DataSources.CreateDataSourceError,
      },
      options,
    );
  }

  /**
   * Delete Data Source
   *
   * @remarks
   * Deletes a data source from a knowledge base.
   *
   * @returns Success
   *
   * @throws {@link DataSources.DeleteDataSourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDataSource(
    request: DataSources.DeleteDataSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteDataSourceResponse, DataSources.DeleteDataSourceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/knowledgebases/{knowledgeBaseId}/datasources/{dataSourceId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "knowledgeBaseId", value: request.knowledgeBaseId, schema: s.string() },
          { name: "dataSourceId", value: request.dataSourceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteDataSourceResponseSchema },
        errorFactory: DataSources.DeleteDataSourceError,
      },
      options,
    );
  }

  /**
   * Get Data Source
   *
   * @remarks
   * Gets information about a data source.
   *
   * @returns Success
   *
   * @throws {@link DataSources.GetDataSourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDataSource(
    request: DataSources.GetDataSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDataSourceResponse, DataSources.GetDataSourceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/knowledgebases/{knowledgeBaseId}/datasources/{dataSourceId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "knowledgeBaseId", value: request.knowledgeBaseId, schema: s.string() },
          { name: "dataSourceId", value: request.dataSourceId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDataSourceResponseSchema },
        errorFactory: DataSources.GetDataSourceError,
      },
      options,
    );
  }

  /**
   * List Data Sources
   *
   * @remarks
   * Lists the data sources in a knowledge base and information about each one.
   *
   * @returns Success
   *
   * @throws {@link DataSources.ListDataSourcesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDataSources(
    request: DataSources.ListDataSourcesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDataSourcesResponse, DataSources.ListDataSourcesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/knowledgebases/{knowledgeBaseId}/datasources/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "knowledgeBaseId", value: request.knowledgeBaseId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => knowledgebasesDatasourcesRequestListDataSourcesSchema)),
        },
      },
      {
        success: { kind: "json", schema: listDataSourcesResponseSchema },
        errorFactory: DataSources.ListDataSourcesError,
      },
      options,
    );
  }

  /**
   * Update Data Source
   *
   * @remarks
   * Updates the configurations for a data source connector. You can't change the
   * chunkingConfiguration after you create the data source connector. Specify the existing
   * chunkingConfiguration.
   *
   * @returns Success
   *
   * @throws {@link DataSources.UpdateDataSourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDataSource(
    request: DataSources.UpdateDataSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateDataSourceResponse, DataSources.UpdateDataSourceError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/knowledgebases/{knowledgeBaseId}/datasources/{dataSourceId}",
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
          schema: s.optional(s.lazy(() => knowledgebasesDatasourcesRequestUpdateDataSourceSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateDataSourceResponseSchema },
        errorFactory: DataSources.UpdateDataSourceError,
      },
      options,
    );
  }
}

export namespace DataSources {
  export type CreateDataSourceRequest = {
    /** The unique identifier of the knowledge base to which to add the data source. */
    knowledgeBaseId: string;
    body?: KnowledgebasesDatasourcesRequest;
  };

  export class CreateDataSourceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDataSourceError> = [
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

  export type DeleteDataSourceRequest = {
    /** The unique identifier of the knowledge base from which to delete the data source. */
    knowledgeBaseId: string;
    /** The unique identifier of the data source to delete. */
    dataSourceId: string;
  };

  export class DeleteDataSourceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDataSourceError> = [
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

  export type GetDataSourceRequest = {
    /** The unique identifier of the knowledge base for the data source. */
    knowledgeBaseId: string;
    /** The unique identifier of the data source. */
    dataSourceId: string;
  };

  export class GetDataSourceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDataSourceError> = [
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

  export type ListDataSourcesRequest = {
    /** The unique identifier of the knowledge base for which to return a list of information. */
    knowledgeBaseId: string;
    body?: KnowledgebasesDatasourcesRequestListDataSources;
  };

  export class ListDataSourcesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDataSourcesError> = [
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

  export type UpdateDataSourceRequest = {
    /** The unique identifier of the knowledge base for the data source. */
    knowledgeBaseId: string;
    /** The unique identifier of the data source. */
    dataSourceId: string;
    body?: KnowledgebasesDatasourcesRequestUpdateDataSource;
  };

  export class UpdateDataSourceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDataSourceError> = [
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
