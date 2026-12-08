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
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  getImportedModelResponseSchema,
  type GetImportedModelResponse,
} from "../models/get-imported-model-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listImportedModelsResponseSchema,
  type ListImportedModelsResponse,
} from "../models/list-imported-models-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { sortBySchema, type SortBy } from "../models/sort-by.js";
import { sortOrderSchema, type SortOrder } from "../models/sort-order.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class ImportedModels {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Imported Model
   *
   * @remarks
   * Deletes a custom model that you imported earlier. For more information, see Import a customized
   * model in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link ImportedModels.DeleteImportedModelError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteImportedModel(
    request: ImportedModels.DeleteImportedModelRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ImportedModels.DeleteImportedModelError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/imported-models/{modelIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "modelIdentifier", value: request.modelIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ImportedModels.DeleteImportedModelError,
      },
      options,
    );
  }

  /**
   * Get Imported Model
   *
   * @remarks
   * Gets properties associated with a customized model you imported.
   *
   * @returns Success
   *
   * @throws {@link ImportedModels.GetImportedModelError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getImportedModel(
    request: ImportedModels.GetImportedModelRequest,
    options?: RequestOptions,
  ): ApiPromise<GetImportedModelResponse, ImportedModels.GetImportedModelError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/imported-models/{modelIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "modelIdentifier", value: request.modelIdentifier, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getImportedModelResponseSchema },
        errorFactory: ImportedModels.GetImportedModelError,
      },
      options,
    );
  }

  /**
   * List Imported Models
   *
   * @remarks
   * Returns a list of models you've imported. You can filter the results to return based on one or
   * more criteria. For more information, see Import a customized model in the Amazon Bedrock User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link ImportedModels.ListImportedModelsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listImportedModels(
    request: ImportedModels.ListImportedModelsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListImportedModelsResponse, ImportedModels.ListImportedModelsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/imported-models"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "creationTimeBefore", value: request.creationTimeBefore, schema: s.optional(s.dateTime()) },
          { name: "creationTimeAfter", value: request.creationTimeAfter, schema: s.optional(s.dateTime()) },
          { name: "nameContains", value: request.nameContains, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "sortBy", value: request.sortBy, schema: s.optional(s.lazy(() => sortBySchema)) },
          { name: "sortOrder", value: request.sortOrder, schema: s.optional(s.lazy(() => sortOrderSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listImportedModelsResponseSchema },
        errorFactory: ImportedModels.ListImportedModelsError,
      },
      options,
    );
  }
}

export namespace ImportedModels {
  export type DeleteImportedModelRequest = {
    /** Name of the imported model to delete. */
    modelIdentifier: string;
  };

  export class DeleteImportedModelError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteImportedModelError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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
    ];
  }

  export type GetImportedModelRequest = {
    /** Name or Amazon Resource Name (ARN) of the imported model. */
    modelIdentifier: string;
  };

  export class GetImportedModelError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetImportedModelError> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListImportedModelsRequest = {
    /** Return imported models that created before the specified time. */
    creationTimeBefore?: Date;
    /** Return imported models that were created after the specified time. */
    creationTimeAfter?: Date;
    /** Return imported models only if the model name contains these characters. */
    nameContains?: string;
    /**
     * The maximum number of results to return in the response. If the total number of results is
     * greater than this value, use the token returned in the response in the nextToken field when
     * making another request to return the next batch of results.
     */
    maxResults?: number;
    /**
     * If the total number of results is greater than the maxResults value provided in the request,
     * enter the token returned in the nextToken field in the response in this field to return the
     * next batch of results.
     */
    nextToken?: string;
    /** The field to sort by in the returned list of imported models. */
    sortBy?: SortBy;
    /** Specifies whetehr to sort the results in ascending or descending order. */
    sortOrder?: SortOrder;
  };

  export class ListImportedModelsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListImportedModelsError> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
