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
  createModelImportJobResponseSchema,
  type CreateModelImportJobResponse,
} from "../models/create-model-import-job-response.js";
import {
  getModelImportJobResponseSchema,
  type GetModelImportJobResponse,
} from "../models/get-model-import-job-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listModelImportJobsResponseSchema,
  type ListModelImportJobsResponse,
} from "../models/list-model-import-jobs-response.js";
import {
  modelImportJobsRequestSchema,
  type ModelImportJobsRequest,
} from "../models/model-import-jobs-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { sortBySchema, type SortBy } from "../models/sort-by.js";
import { sortOrderSchema, type SortOrder } from "../models/sort-order.js";
import { statusEqualsSchema, type StatusEquals } from "../models/status-equals.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class ModelImportJobs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Model Import Job
   *
   * @remarks
   * Creates a model import job to import model that you have customized in other environments, such
   * as Amazon SageMaker. For more information, see Import a customized model
   *
   * @returns Success
   *
   * @throws {@link ModelImportJobs.CreateModelImportJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createModelImportJob(
    request: ModelImportJobs.CreateModelImportJobRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateModelImportJobResponse, ModelImportJobs.CreateModelImportJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate:
          this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/model-import-jobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => modelImportJobsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createModelImportJobResponseSchema },
        errorFactory: ModelImportJobs.CreateModelImportJobError,
      },
      options,
    );
  }

  /**
   * Get Model Import Job
   *
   * @remarks
   * Retrieves the properties associated with import model job, including the status of the job. For
   * more information, see Import a customized model in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link ModelImportJobs.GetModelImportJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getModelImportJob(
    request: ModelImportJobs.GetModelImportJobRequest,
    options?: RequestOptions,
  ): ApiPromise<GetModelImportJobResponse, ModelImportJobs.GetModelImportJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/model-import-jobs/{jobIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "jobIdentifier", value: request.jobIdentifier, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getModelImportJobResponseSchema },
        errorFactory: ModelImportJobs.GetModelImportJobError,
      },
      options,
    );
  }

  /**
   * List Model Import Jobs
   *
   * @remarks
   * Returns a list of import jobs you've submitted. You can filter the results to return based on
   * one or more criteria. For more information, see Import a customized model in the Amazon Bedrock
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link ModelImportJobs.ListModelImportJobsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listModelImportJobs(
    request: ModelImportJobs.ListModelImportJobsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListModelImportJobsResponse, ModelImportJobs.ListModelImportJobsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/model-import-jobs"),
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
        success: { kind: "json", schema: listModelImportJobsResponseSchema },
        errorFactory: ModelImportJobs.ListModelImportJobsError,
      },
      options,
    );
  }
}

export namespace ModelImportJobs {
  export type CreateModelImportJobRequest = {
    body?: ModelImportJobsRequest;
  };

  export class CreateModelImportJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateModelImportJobError> = [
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

  export type GetModelImportJobRequest = {
    /** The identifier of the import job. */
    jobIdentifier: string;
  };

  export class GetModelImportJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetModelImportJobError> = [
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

  export type ListModelImportJobsRequest = {
    /** Return import jobs that were created after the specified time. */
    creationTimeAfter?: Date;
    /** Return import jobs that were created before the specified time. */
    creationTimeBefore?: Date;
    /** Return imported jobs with the specified status. */
    statusEquals?: StatusEquals;
    /** Return imported jobs only if the job name contains these characters. */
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
    /** The field to sort by in the returned list of imported jobs. */
    sortBy?: SortBy;
    /** Specifies whether to sort the results in ascending or descending order. */
    sortOrder?: SortOrder;
  };

  export class ListModelImportJobsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListModelImportJobsError> = [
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
