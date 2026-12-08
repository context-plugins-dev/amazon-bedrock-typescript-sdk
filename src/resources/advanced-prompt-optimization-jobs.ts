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
  advancedPromptOptimizationJobBatchDeleteRequestSchema,
  type AdvancedPromptOptimizationJobBatchDeleteRequest,
} from "../models/advanced-prompt-optimization-job-batch-delete-request.js";
import {
  advancedPromptOptimizationJobsRequestSchema,
  type AdvancedPromptOptimizationJobsRequest,
} from "../models/advanced-prompt-optimization-jobs-request.js";
import {
  batchDeleteAdvancedPromptOptimizationJobResponseSchema,
  type BatchDeleteAdvancedPromptOptimizationJobResponse,
} from "../models/batch-delete-advanced-prompt-optimization-job-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createAdvancedPromptOptimizationJobResponseSchema,
  type CreateAdvancedPromptOptimizationJobResponse,
} from "../models/create-advanced-prompt-optimization-job-response.js";
import {
  getAdvancedPromptOptimizationJobResponseSchema,
  type GetAdvancedPromptOptimizationJobResponse,
} from "../models/get-advanced-prompt-optimization-job-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAdvancedPromptOptimizationJobsResponseSchema,
  type ListAdvancedPromptOptimizationJobsResponse,
} from "../models/list-advanced-prompt-optimization-jobs-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { sortBySchema, type SortBy } from "../models/sort-by.js";
import { sortOrderSchema, type SortOrder } from "../models/sort-order.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class AdvancedPromptOptimizationJobs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Delete Advanced Prompt Optimization Job
   *
   * @remarks
   * Deletes one or more advanced prompt optimization jobs.
   *
   * @returns Success
   *
   * @throws {@link AdvancedPromptOptimizationJobs.BatchDeleteAdvancedPromptOptimizationJobApiError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchDeleteAdvancedPromptOptimizationJob(
    request: AdvancedPromptOptimizationJobs.BatchDeleteAdvancedPromptOptimizationJobRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    BatchDeleteAdvancedPromptOptimizationJobResponse,
    AdvancedPromptOptimizationJobs.BatchDeleteAdvancedPromptOptimizationJobApiError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/advanced-prompt-optimization-job/batch-delete",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => advancedPromptOptimizationJobBatchDeleteRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchDeleteAdvancedPromptOptimizationJobResponseSchema },
        errorFactory: AdvancedPromptOptimizationJobs.BatchDeleteAdvancedPromptOptimizationJobApiError,
      },
      options,
    );
  }

  /**
   * Create Advanced Prompt Optimization Job
   *
   * @remarks
   * Creates an advanced prompt optimization job. The job optimizes your prompt templates for
   * specific models using your evaluation dataset and criteria.
   *
   * @returns Success
   *
   * @throws {@link AdvancedPromptOptimizationJobs.CreateAdvancedPromptOptimizationJobError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAdvancedPromptOptimizationJob(
    request: AdvancedPromptOptimizationJobs.CreateAdvancedPromptOptimizationJobRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    CreateAdvancedPromptOptimizationJobResponse,
    AdvancedPromptOptimizationJobs.CreateAdvancedPromptOptimizationJobError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/advanced-prompt-optimization-jobs",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => advancedPromptOptimizationJobsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createAdvancedPromptOptimizationJobResponseSchema },
        errorFactory: AdvancedPromptOptimizationJobs.CreateAdvancedPromptOptimizationJobError,
      },
      options,
    );
  }

  /**
   * Get Advanced Prompt Optimization Job
   *
   * @remarks
   * Gets information about an advanced prompt optimization job.
   *
   * @returns Success
   *
   * @throws {@link AdvancedPromptOptimizationJobs.GetAdvancedPromptOptimizationJobError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAdvancedPromptOptimizationJob(
    request: AdvancedPromptOptimizationJobs.GetAdvancedPromptOptimizationJobRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetAdvancedPromptOptimizationJobResponse,
    AdvancedPromptOptimizationJobs.GetAdvancedPromptOptimizationJobError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/advanced-prompt-optimization-jobs/{jobIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "jobIdentifier", value: request.jobIdentifier, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAdvancedPromptOptimizationJobResponseSchema },
        errorFactory: AdvancedPromptOptimizationJobs.GetAdvancedPromptOptimizationJobError,
      },
      options,
    );
  }

  /**
   * List Advanced Prompt Optimization Jobs
   *
   * @remarks
   * Lists the advanced prompt optimization jobs in your account.
   *
   * @returns Success
   *
   * @throws {@link AdvancedPromptOptimizationJobs.ListAdvancedPromptOptimizationJobsError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAdvancedPromptOptimizationJobs(
    request: AdvancedPromptOptimizationJobs.ListAdvancedPromptOptimizationJobsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListAdvancedPromptOptimizationJobsResponse,
    AdvancedPromptOptimizationJobs.ListAdvancedPromptOptimizationJobsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/advanced-prompt-optimization-jobs",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "sortBy", value: request.sortBy, schema: s.optional(s.lazy(() => sortBySchema)) },
          { name: "sortOrder", value: request.sortOrder, schema: s.optional(s.lazy(() => sortOrderSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAdvancedPromptOptimizationJobsResponseSchema },
        errorFactory: AdvancedPromptOptimizationJobs.ListAdvancedPromptOptimizationJobsError,
      },
      options,
    );
  }
}

export namespace AdvancedPromptOptimizationJobs {
  export type BatchDeleteAdvancedPromptOptimizationJobRequest = {
    body?: AdvancedPromptOptimizationJobBatchDeleteRequest;
  };

  export class BatchDeleteAdvancedPromptOptimizationJobApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchDeleteAdvancedPromptOptimizationJobApiError> = [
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

  export type CreateAdvancedPromptOptimizationJobRequest = {
    body?: AdvancedPromptOptimizationJobsRequest;
  };

  export class CreateAdvancedPromptOptimizationJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAdvancedPromptOptimizationJobError> = [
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

  export type GetAdvancedPromptOptimizationJobRequest = {
    /** The ARN or ID of the advanced prompt optimization job. */
    jobIdentifier: string;
  };

  export class GetAdvancedPromptOptimizationJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAdvancedPromptOptimizationJobError> = [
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

  export type ListAdvancedPromptOptimizationJobsRequest = {
    /** The maximum number of results to return in the response. */
    maxResults?: number;
    /**
     * If the total number of results is greater than the maxResults value provided in the request,
     * use this token in a subsequent request to get the next set of results.
     */
    nextToken?: string;
    /** The field to sort the results by. */
    sortBy?: SortBy;
    /** The sort order for the results. */
    sortOrder?: SortOrder;
  };

  export class ListAdvancedPromptOptimizationJobsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAdvancedPromptOptimizationJobsError> = [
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
