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
  createDatasetResponseSchema,
  type CreateDatasetResponse,
} from "../models/create-dataset-response.js";
import {
  datasetsRequestUpdateDatasetSchema,
  type DatasetsRequestUpdateDataset,
} from "../models/datasets-request-update-dataset.js";
import { datasetsRequestSchema, type DatasetsRequest } from "../models/datasets-request.js";
import {
  deleteDatasetResponseSchema,
  type DeleteDatasetResponse,
} from "../models/delete-dataset-response.js";
import { getDatasetResponseSchema, type GetDatasetResponse } from "../models/get-dataset-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listDatasetsResponseSchema, type ListDatasetsResponse } from "../models/list-datasets-response.js";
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
  updateDatasetResponseSchema,
  type UpdateDatasetResponse,
} from "../models/update-dataset-response.js";
import type { Servers } from "../servers.js";

export class Datasets {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Dataset
   *
   * @remarks
   * Creates a new dataset resource asynchronously. Returns immediately with status CREATING. Poll
   * GetDataset until status transitions to ACTIVE or CREATE_FAILED.
   *
   * @returns Success
   *
   * @throws {@link Datasets.CreateDatasetError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDataset(
    request: Datasets.CreateDatasetRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateDatasetResponse, Datasets.CreateDatasetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/datasets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => datasetsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createDatasetResponseSchema },
        errorFactory: Datasets.CreateDatasetError,
      },
      options,
    );
  }

  /**
   * Delete Dataset
   *
   * @remarks
   * Deletes a dataset version or an entire dataset asynchronously. If datasetVersion is absent,
   * deletes all versions and the dataset record itself. If provided, deletes only that specific
   * version.
   *
   * @returns Success
   *
   * @throws {@link Datasets.DeleteDatasetError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDataset(
    request: Datasets.DeleteDatasetRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteDatasetResponse, Datasets.DeleteDatasetError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/datasets/{datasetId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "datasetId", value: request.datasetId, schema: s.string() }],
        query: [{ name: "datasetVersion", value: request.datasetVersion, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteDatasetResponseSchema },
        errorFactory: Datasets.DeleteDatasetError,
      },
      options,
    );
  }

  /**
   * Get Dataset
   *
   * @remarks
   * Retrieves dataset metadata. Use the datasetVersion query parameter to retrieve a specific
   * version's metadata. If absent, defaults to DRAFT. For paginated example content, use
   * ListDatasetExamples.
   *
   * @returns Success
   *
   * @throws {@link Datasets.GetDatasetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDataset(
    request: Datasets.GetDatasetRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDatasetResponse, Datasets.GetDatasetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/datasets/{datasetId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "datasetId", value: request.datasetId, schema: s.string() }],
        query: [{ name: "datasetVersion", value: request.datasetVersion, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDatasetResponseSchema },
        errorFactory: Datasets.GetDatasetError,
      },
      options,
    );
  }

  /**
   * List Datasets
   *
   * @remarks
   * Lists all datasets in the caller's account, paginated.
   *
   * @returns Success
   *
   * @throws {@link Datasets.ListDatasetsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDatasets(
    request: Datasets.ListDatasetsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListDatasetsResponse, Datasets.ListDatasetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/datasets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDatasetsResponseSchema },
        errorFactory: Datasets.ListDatasetsError,
      },
      options,
    );
  }

  /**
   * Update Dataset
   *
   * @remarks
   * Updates a dataset's metadata. Synchronous operation. Only provided fields are updated; omitted
   * fields remain unchanged. To modify dataset content, use AddDatasetExamples,
   * UpdateDatasetExamples, or DeleteDatasetExamples.
   *
   * @returns Success
   *
   * @throws {@link Datasets.UpdateDatasetError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDataset(
    request: Datasets.UpdateDatasetRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateDatasetResponse, Datasets.UpdateDatasetError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/datasets/{datasetId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "datasetId", value: request.datasetId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => datasetsRequestUpdateDatasetSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateDatasetResponseSchema },
        errorFactory: Datasets.UpdateDatasetError,
      },
      options,
    );
  }
}

export namespace Datasets {
  export type CreateDatasetRequest = {
    body?: DatasetsRequest;
  };

  export class CreateDatasetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDatasetError> = [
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

  export type DeleteDatasetRequest = {
    /** The unique identifier of the dataset to delete. */
    datasetId: string;
    /**
     * Optional version to delete. If absent, deletes the entire dataset. If provided, deletes only
     * that specific version.
     */
    datasetVersion?: string;
  };

  export class DeleteDatasetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDatasetError> = [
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
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type GetDatasetRequest = {
    /** The unique identifier of the dataset to retrieve. */
    datasetId: string;
    /** Version to retrieve: "DRAFT" or a version number. Defaults to DRAFT if absent. */
    datasetVersion?: string;
  };

  export class GetDatasetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDatasetError> = [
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
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type ListDatasetsRequest = {
    /** The token for the next page of results. */
    nextToken?: string;
    /** The maximum number of datasets to return per page. */
    maxResults?: number;
  };

  export class ListDatasetsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDatasetsError> = [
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

  export type UpdateDatasetRequest = {
    /** The unique identifier of the dataset to update. */
    datasetId: string;
    body?: DatasetsRequestUpdateDataset;
  };

  export class UpdateDatasetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDatasetError> = [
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
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }
}
