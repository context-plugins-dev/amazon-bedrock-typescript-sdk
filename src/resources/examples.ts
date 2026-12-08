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
  addDatasetExamplesResponseSchema,
  type AddDatasetExamplesResponse,
} from "../models/add-dataset-examples-response.js";
import {
  bedrockAgentcoreControlValidationExceptionSchema,
  type BedrockAgentcoreControlValidationException,
} from "../models/bedrock-agentcore-control-validation-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  datasetsExamplesAddRequestSchema,
  type DatasetsExamplesAddRequest,
} from "../models/datasets-examples-add-request.js";
import {
  datasetsExamplesDeleteRequestSchema,
  type DatasetsExamplesDeleteRequest,
} from "../models/datasets-examples-delete-request.js";
import {
  datasetsExamplesUpdateRequestSchema,
  type DatasetsExamplesUpdateRequest,
} from "../models/datasets-examples-update-request.js";
import {
  deleteDatasetExamplesResponseSchema,
  type DeleteDatasetExamplesResponse,
} from "../models/delete-dataset-examples-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listDatasetExamplesResponseSchema,
  type ListDatasetExamplesResponse,
} from "../models/list-dataset-examples-response.js";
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
  updateDatasetExamplesResponseSchema,
  type UpdateDatasetExamplesResponse,
} from "../models/update-dataset-examples-response.js";
import type { Servers } from "../servers.js";

export class Examples {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Dataset Examples
   *
   * @remarks
   * Adds examples to the dataset's DRAFT. All examples are validated against the dataset's schema
   * type before any writes occur. If any example fails validation, the entire batch is rejected
   * (all-or-nothing semantics).
   *
   * @returns Success
   *
   * @throws {@link Examples.AddDatasetExamplesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addDatasetExamples(
    request: Examples.AddDatasetExamplesRequest,
    options?: RequestOptions,
  ): ApiPromise<AddDatasetExamplesResponse, Examples.AddDatasetExamplesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/datasets/{datasetId}/examples/add",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "datasetId", value: request.datasetId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => datasetsExamplesAddRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: addDatasetExamplesResponseSchema },
        errorFactory: Examples.AddDatasetExamplesError,
      },
      options,
    );
  }

  /**
   * Delete Dataset Examples
   *
   * @remarks
   * Deletes specific examples by ID from DRAFT. All example IDs are validated before any deletes
   * occur. If any ID does not exist in DRAFT, the entire batch is rejected (all-or-nothing
   * semantics).
   *
   * @returns Success
   *
   * @throws {@link Examples.DeleteDatasetExamplesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDatasetExamples(
    request: Examples.DeleteDatasetExamplesRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteDatasetExamplesResponse, Examples.DeleteDatasetExamplesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/datasets/{datasetId}/examples/delete",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "datasetId", value: request.datasetId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => datasetsExamplesDeleteRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: deleteDatasetExamplesResponseSchema },
        errorFactory: Examples.DeleteDatasetExamplesError,
      },
      options,
    );
  }

  /**
   * List Dataset Examples
   *
   * @remarks
   * Returns paginated examples from the dataset. The server embeds the resolved version in the
   * pagination token. Once pagination begins, all subsequent pages are pinned to that version
   * regardless of concurrent mutations.
   *
   * @returns Success
   *
   * @throws {@link Examples.ListDatasetExamplesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDatasetExamples(
    request: Examples.ListDatasetExamplesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDatasetExamplesResponse, Examples.ListDatasetExamplesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/datasets/{datasetId}/examples"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "datasetId", value: request.datasetId, schema: s.string() }],
        query: [
          { name: "datasetVersion", value: request.datasetVersion, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDatasetExamplesResponseSchema },
        errorFactory: Examples.ListDatasetExamplesError,
      },
      options,
    );
  }

  /**
   * Update Dataset Examples
   *
   * @remarks
   * Updates multiple existing examples in-place on DRAFT. All examples are validated against the
   * dataset's schema type before any writes occur. If any example fails validation, the entire
   * batch is rejected (all-or-nothing semantics).
   *
   * @returns Success
   *
   * @throws {@link Examples.UpdateDatasetExamplesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDatasetExamples(
    request: Examples.UpdateDatasetExamplesRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateDatasetExamplesResponse, Examples.UpdateDatasetExamplesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/datasets/{datasetId}/examples/update",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "datasetId", value: request.datasetId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => datasetsExamplesUpdateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateDatasetExamplesResponseSchema },
        errorFactory: Examples.UpdateDatasetExamplesError,
      },
      options,
    );
  }
}

export namespace Examples {
  export type AddDatasetExamplesRequest = {
    /** The unique identifier of the dataset to add examples to. */
    datasetId: string;
    body?: DatasetsExamplesAddRequest;
  };

  export class AddDatasetExamplesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddDatasetExamplesError> = [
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

  export type DeleteDatasetExamplesRequest = {
    /** The unique identifier of the dataset. */
    datasetId: string;
    body?: DatasetsExamplesDeleteRequest;
  };

  export class DeleteDatasetExamplesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDatasetExamplesError> = [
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

  export type ListDatasetExamplesRequest = {
    /** The unique identifier of the dataset. */
    datasetId: string;
    /**
     * Version to paginate: "DRAFT" or a version number. Defaults to DRAFT if absent. Only used on
     * the first request; for subsequent pages, the version is extracted from the pagination token.
     */
    datasetVersion?: string;
    /** Maximum number of examples to return per page. */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
  };

  export class ListDatasetExamplesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDatasetExamplesError> = [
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

  export type UpdateDatasetExamplesRequest = {
    /** The unique identifier of the dataset. */
    datasetId: string;
    body?: DatasetsExamplesUpdateRequest;
  };

  export class UpdateDatasetExamplesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDatasetExamplesError> = [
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
