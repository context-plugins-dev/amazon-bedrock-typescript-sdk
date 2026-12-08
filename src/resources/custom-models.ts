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
  createCustomModelResponseSchema,
  type CreateCustomModelResponse,
} from "../models/create-custom-model-response.js";
import {
  customModelsCreateCustomModelRequestSchema,
  type CustomModelsCreateCustomModelRequest,
} from "../models/custom-models-create-custom-model-request.js";
import {
  getCustomModelResponseSchema,
  type GetCustomModelResponse,
} from "../models/get-custom-model-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listCustomModelsResponseSchema,
  type ListCustomModelsResponse,
} from "../models/list-custom-models-response.js";
import {
  modelStatusListCustomModelsSchema,
  type ModelStatusListCustomModels,
} from "../models/model-status-list-custom-models.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { sortBySchema, type SortBy } from "../models/sort-by.js";
import { sortOrderSchema, type SortOrder } from "../models/sort-order.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class CustomModels {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Custom Model
   *
   * @remarks
   * Creates a new custom model in Amazon Bedrock. After the model is active, you can use it for
   * inference. You can provide the model data source in one of the following ways:
   * customModelDataSource — Specify a SageMaker AI model package ARN. Amazon Bedrock resolves the
   * model package to retrieve the model artifacts. This is the preferred method for new SageMaker
   * AI training outputs. modelSourceConfig — Specify an Amazon S3 URI pointing to the
   * Amazon-managed Amazon S3 bucket containing your model artifacts. To use the model for
   * inference, you must purchase Provisioned Throughput for it. You can't use On-demand inference
   * with these custom models. For more information about Provisioned Throughput, see Provisioned
   * Throughput. The model appears in ListCustomModels with a customizationType of imported. To
   * track the status of the new model, you use the GetCustomModel API operation. The model can be
   * in the following states: Creating - Initial state during validation and registration Active -
   * Model is ready for use in inference Failed - Creation process encountered an error Related APIs
   * GetCustomModel ListCustomModels DeleteCustomModel
   *
   * @returns Success
   *
   * @throws {@link CustomModels.CreateCustomModelError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCustomModel(
    request: CustomModels.CreateCustomModelRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateCustomModelResponse, CustomModels.CreateCustomModelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/custom-models/create-custom-model",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => customModelsCreateCustomModelRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createCustomModelResponseSchema },
        errorFactory: CustomModels.CreateCustomModelError,
      },
      options,
    );
  }

  /**
   * Delete Custom Model
   *
   * @remarks
   * Deletes a custom model that you created earlier. For more information, see Custom models in the
   * Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link CustomModels.DeleteCustomModelError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCustomModel(
    request: CustomModels.DeleteCustomModelRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomModels.DeleteCustomModelError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/custom-models/{modelIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "modelIdentifier", value: request.modelIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomModels.DeleteCustomModelError,
      },
      options,
    );
  }

  /**
   * Get Custom Model
   *
   * @remarks
   * Get the properties associated with a Amazon Bedrock custom model that you have created. For
   * more information, see Custom models in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link CustomModels.GetCustomModelError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCustomModel(
    request: CustomModels.GetCustomModelRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCustomModelResponse, CustomModels.GetCustomModelError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/custom-models/{modelIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "modelIdentifier", value: request.modelIdentifier, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCustomModelResponseSchema },
        errorFactory: CustomModels.GetCustomModelError,
      },
      options,
    );
  }

  /**
   * List Custom Models
   *
   * @remarks
   * Returns a list of the custom models that you have created with the CreateModelCustomizationJob
   * operation. For more information, see Custom models in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link CustomModels.ListCustomModelsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCustomModels(
    request: CustomModels.ListCustomModelsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCustomModelsResponse, CustomModels.ListCustomModelsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/custom-models"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "creationTimeBefore", value: request.creationTimeBefore, schema: s.optional(s.dateTime()) },
          { name: "creationTimeAfter", value: request.creationTimeAfter, schema: s.optional(s.dateTime()) },
          { name: "nameContains", value: request.nameContains, schema: s.optional(s.string()) },
          { name: "baseModelArnEquals", value: request.baseModelArnEquals, schema: s.optional(s.string()) },
          {
            name: "foundationModelArnEquals",
            value: request.foundationModelArnEquals,
            schema: s.optional(s.string()),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "sortBy", value: request.sortBy, schema: s.optional(s.lazy(() => sortBySchema)) },
          { name: "sortOrder", value: request.sortOrder, schema: s.optional(s.lazy(() => sortOrderSchema)) },
          { name: "isOwned", value: request.isOwned, schema: s.optional(s.boolean()) },
          {
            name: "modelStatus",
            value: request.modelStatus,
            schema: s.optional(s.lazy(() => modelStatusListCustomModelsSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCustomModelsResponseSchema },
        errorFactory: CustomModels.ListCustomModelsError,
      },
      options,
    );
  }
}

export namespace CustomModels {
  export type CreateCustomModelRequest = {
    body?: CustomModelsCreateCustomModelRequest;
  };

  export class CreateCustomModelError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCustomModelError> = [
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

  export type DeleteCustomModelRequest = {
    /** Name of the model to delete. */
    modelIdentifier: string;
  };

  export class DeleteCustomModelError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCustomModelError> = [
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

  export type GetCustomModelRequest = {
    /** Name or Amazon Resource Name (ARN) of the custom model. */
    modelIdentifier: string;
  };

  export class GetCustomModelError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCustomModelError> = [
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

  export type ListCustomModelsRequest = {
    /** Return custom models created before the specified time. */
    creationTimeBefore?: Date;
    /** Return custom models created after the specified time. */
    creationTimeAfter?: Date;
    /** Return custom models only if the job name contains these characters. */
    nameContains?: string;
    /**
     * Return custom models only if the base model Amazon Resource Name (ARN) matches this
     * parameter.
     */
    baseModelArnEquals?: string;
    /**
     * Return custom models only if the foundation model Amazon Resource Name (ARN) matches this
     * parameter.
     */
    foundationModelArnEquals?: string;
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
    /** The field to sort by in the returned list of models. */
    sortBy?: SortBy;
    /** The sort order of the results. */
    sortOrder?: SortOrder;
    /**
     * Return custom models depending on if the current account owns them (true) or if they were
     * shared with the current account (false).
     */
    isOwned?: boolean;
    /**
     * The status of them model to filter results by. Possible values include: Creating - Include
     * only models that are currently being created and validated. Active - Include only models that
     * have been successfully created and are ready for use. Failed - Include only models where the
     * creation process failed. If you don't specify a status, the API returns models in all states.
     */
    modelStatus?: ModelStatusListCustomModels;
  };

  export class ListCustomModelsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCustomModelsError> = [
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
