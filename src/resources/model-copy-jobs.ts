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
  createModelCopyJobResponseSchema,
  type CreateModelCopyJobResponse,
} from "../models/create-model-copy-job-response.js";
import {
  getModelCopyJobResponseSchema,
  type GetModelCopyJobResponse,
} from "../models/get-model-copy-job-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listModelCopyJobsResponseSchema,
  type ListModelCopyJobsResponse,
} from "../models/list-model-copy-jobs-response.js";
import { modelCopyJobsRequestSchema, type ModelCopyJobsRequest } from "../models/model-copy-jobs-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { sortBySchema, type SortBy } from "../models/sort-by.js";
import { sortOrderSchema, type SortOrder } from "../models/sort-order.js";
import { statusEqualsSchema, type StatusEquals } from "../models/status-equals.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { tooManyTagsExceptionSchema, type TooManyTagsException } from "../models/too-many-tags-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class ModelCopyJobs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Model Copy Job
   *
   * @remarks
   * Copies a model to another region so that it can be used there. For more information, see Copy
   * models to be used in other regions in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link ModelCopyJobs.CreateModelCopyJobError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createModelCopyJob(
    request: ModelCopyJobs.CreateModelCopyJobRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateModelCopyJobResponse, ModelCopyJobs.CreateModelCopyJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/model-copy-jobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => modelCopyJobsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createModelCopyJobResponseSchema },
        errorFactory: ModelCopyJobs.CreateModelCopyJobError,
      },
      options,
    );
  }

  /**
   * Get Model Copy Job
   *
   * @remarks
   * Retrieves information about a model copy job. For more information, see Copy models to be used
   * in other regions in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link ModelCopyJobs.GetModelCopyJobError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getModelCopyJob(
    request: ModelCopyJobs.GetModelCopyJobRequest,
    options?: RequestOptions,
  ): ApiPromise<GetModelCopyJobResponse, ModelCopyJobs.GetModelCopyJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/model-copy-jobs/{jobArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "jobArn", value: request.jobArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getModelCopyJobResponseSchema },
        errorFactory: ModelCopyJobs.GetModelCopyJobError,
      },
      options,
    );
  }

  /**
   * List Model Copy Jobs
   *
   * @remarks
   * Returns a list of model copy jobs that you have submitted. You can filter the jobs to return
   * based on one or more criteria. For more information, see Copy models to be used in other
   * regions in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link ModelCopyJobs.ListModelCopyJobsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listModelCopyJobs(
    request: ModelCopyJobs.ListModelCopyJobsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListModelCopyJobsResponse, ModelCopyJobs.ListModelCopyJobsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/model-copy-jobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "creationTimeAfter", value: request.creationTimeAfter, schema: s.optional(s.dateTime()) },
          { name: "creationTimeBefore", value: request.creationTimeBefore, schema: s.optional(s.dateTime()) },
          {
            name: "statusEquals",
            value: request.statusEquals,
            schema: s.optional(s.lazy(() => statusEqualsSchema)),
          },
          { name: "sourceAccountEquals", value: request.sourceAccountEquals, schema: s.optional(s.string()) },
          {
            name: "sourceModelArnEquals",
            value: request.sourceModelArnEquals,
            schema: s.optional(s.string()),
          },
          {
            name: "outputModelNameContains",
            value: request.outputModelNameContains,
            schema: s.optional(s.string()),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "sortBy", value: request.sortBy, schema: s.optional(s.lazy(() => sortBySchema)) },
          { name: "sortOrder", value: request.sortOrder, schema: s.optional(s.lazy(() => sortOrderSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listModelCopyJobsResponseSchema },
        errorFactory: ModelCopyJobs.ListModelCopyJobsError,
      },
      options,
    );
  }
}

export namespace ModelCopyJobs {
  export type CreateModelCopyJobRequest = {
    body?: ModelCopyJobsRequest;
  };

  export class CreateModelCopyJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"tooManyTagsException", TooManyTagsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateModelCopyJobError> = [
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
      { on: 400, kind: "tooManyTagsException", decode: { kind: "json", schema: tooManyTagsExceptionSchema } },
    ];
  }

  export type GetModelCopyJobRequest = {
    /** The Amazon Resource Name (ARN) of the model copy job. */
    jobArn: string;
  };

  export class GetModelCopyJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetModelCopyJobError> = [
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

  export type ListModelCopyJobsRequest = {
    /** Filters for model copy jobs created after the specified time. */
    creationTimeAfter?: Date;
    /** Filters for model copy jobs created before the specified time. */
    creationTimeBefore?: Date;
    /** Filters for model copy jobs whose status matches the value that you specify. */
    statusEquals?: StatusEquals;
    /**
     * Filters for model copy jobs in which the account that the source model belongs to is equal to
     * the value that you specify.
     */
    sourceAccountEquals?: string;
    /**
     * Filters for model copy jobs in which the Amazon Resource Name (ARN) of the source model to is
     * equal to the value that you specify.
     */
    sourceModelArnEquals?: string;
    /**
     * Filters for model copy jobs in which the name of the copied model contains the string that
     * you specify.
     */
    outputModelNameContains?: string;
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
    /** The field to sort by in the returned list of model copy jobs. */
    sortBy?: SortBy;
    /** Specifies whether to sort the results in ascending or descending order. */
    sortOrder?: SortOrder;
  };

  export class ListModelCopyJobsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListModelCopyJobsError> = [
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
}
