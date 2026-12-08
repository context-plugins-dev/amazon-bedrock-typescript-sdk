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
  applicationTypeEqualsSchema,
  type ApplicationTypeEquals,
} from "../models/application-type-equals.js";
import {
  batchDeleteEvaluationJobResponseSchema,
  type BatchDeleteEvaluationJobResponse,
} from "../models/batch-delete-evaluation-job-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createEvaluationJobResponseSchema,
  type CreateEvaluationJobResponse,
} from "../models/create-evaluation-job-response.js";
import {
  evaluationJobsBatchDeleteRequestSchema,
  type EvaluationJobsBatchDeleteRequest,
} from "../models/evaluation-jobs-batch-delete-request.js";
import {
  evaluationJobsRequestSchema,
  type EvaluationJobsRequest,
} from "../models/evaluation-jobs-request.js";
import {
  getEvaluationJobResponseSchema,
  type GetEvaluationJobResponse,
} from "../models/get-evaluation-job-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listEvaluationJobsResponseSchema,
  type ListEvaluationJobsResponse,
} from "../models/list-evaluation-jobs-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { sortBySchema, type SortBy } from "../models/sort-by.js";
import { sortOrderSchema, type SortOrder } from "../models/sort-order.js";
import {
  statusEqualsAmazonBedrockEvaluationJobsApiSchema,
  type StatusEqualsAmazonBedrockEvaluationJobsApi,
} from "../models/status-equals-amazon-bedrock-evaluation-jobs-api.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class EvaluationJobs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Delete Evaluation Job
   *
   * @remarks
   * Deletes a batch of evaluation jobs. An evaluation job can only be deleted if it has following
   * status FAILED, COMPLETED, and STOPPED. You can request up to 25 model evaluation jobs be
   * deleted in a single request.
   *
   * @returns Success
   *
   * @throws {@link EvaluationJobs.BatchDeleteEvaluationJobApiError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchDeleteEvaluationJob(
    request: EvaluationJobs.BatchDeleteEvaluationJobRequest = {},
    options?: RequestOptions,
  ): ApiPromise<BatchDeleteEvaluationJobResponse, EvaluationJobs.BatchDeleteEvaluationJobApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/evaluation-jobs/batch-delete",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => evaluationJobsBatchDeleteRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchDeleteEvaluationJobResponseSchema },
        errorFactory: EvaluationJobs.BatchDeleteEvaluationJobApiError,
      },
      options,
    );
  }

  /**
   * Create Evaluation Job
   *
   * @remarks
   * Creates an evaluation job.
   *
   * @returns Success
   *
   * @throws {@link EvaluationJobs.CreateEvaluationJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createEvaluationJob(
    request: EvaluationJobs.CreateEvaluationJobRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateEvaluationJobResponse, EvaluationJobs.CreateEvaluationJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/evaluation-jobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => evaluationJobsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createEvaluationJobResponseSchema },
        errorFactory: EvaluationJobs.CreateEvaluationJobError,
      },
      options,
    );
  }

  /**
   * Get Evaluation Job
   *
   * @remarks
   * Gets information about an evaluation job, such as the status of the job.
   *
   * @returns Success
   *
   * @throws {@link EvaluationJobs.GetEvaluationJobError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getEvaluationJob(
    request: EvaluationJobs.GetEvaluationJobRequest,
    options?: RequestOptions,
  ): ApiPromise<GetEvaluationJobResponse, EvaluationJobs.GetEvaluationJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/evaluation-jobs/{jobIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "jobIdentifier", value: request.jobIdentifier, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getEvaluationJobResponseSchema },
        errorFactory: EvaluationJobs.GetEvaluationJobError,
      },
      options,
    );
  }

  /**
   * List Evaluation Jobs
   *
   * @remarks
   * Lists all existing evaluation jobs.
   *
   * @returns Success
   *
   * @throws {@link EvaluationJobs.ListEvaluationJobsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEvaluationJobs(
    request: EvaluationJobs.ListEvaluationJobsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListEvaluationJobsResponse, EvaluationJobs.ListEvaluationJobsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/evaluation-jobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "creationTimeAfter", value: request.creationTimeAfter, schema: s.optional(s.dateTime()) },
          { name: "creationTimeBefore", value: request.creationTimeBefore, schema: s.optional(s.dateTime()) },
          {
            name: "statusEquals",
            value: request.statusEquals,
            schema: s.optional(s.lazy(() => statusEqualsAmazonBedrockEvaluationJobsApiSchema)),
          },
          {
            name: "applicationTypeEquals",
            value: request.applicationTypeEquals,
            schema: s.optional(s.lazy(() => applicationTypeEqualsSchema)),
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
        success: { kind: "json", schema: listEvaluationJobsResponseSchema },
        errorFactory: EvaluationJobs.ListEvaluationJobsError,
      },
      options,
    );
  }
}

export namespace EvaluationJobs {
  export type BatchDeleteEvaluationJobRequest = {
    body?: EvaluationJobsBatchDeleteRequest;
  };

  export class BatchDeleteEvaluationJobApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchDeleteEvaluationJobApiError> = [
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

  export type CreateEvaluationJobRequest = {
    body?: EvaluationJobsRequest;
  };

  export class CreateEvaluationJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateEvaluationJobError> = [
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

  export type GetEvaluationJobRequest = {
    /** The Amazon Resource Name (ARN) of the evaluation job you want get information on. */
    jobIdentifier: string;
  };

  export class GetEvaluationJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEvaluationJobError> = [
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

  export type ListEvaluationJobsRequest = {
    /** A filter to only list evaluation jobs created after a specified time. */
    creationTimeAfter?: Date;
    /** A filter to only list evaluation jobs created before a specified time. */
    creationTimeBefore?: Date;
    /** A filter to only list evaluation jobs that are of a certain status. */
    statusEquals?: StatusEqualsAmazonBedrockEvaluationJobsApi;
    /**
     * A filter to only list evaluation jobs that are either model evaluations or knowledge base
     * evaluations.
     */
    applicationTypeEquals?: ApplicationTypeEquals;
    /** A filter to only list evaluation jobs that contain a specified string in the job name. */
    nameContains?: string;
    /** The maximum number of results to return. */
    maxResults?: number;
    /**
     * Continuation token from the previous response, for Amazon Bedrock to list the next set of
     * results.
     */
    nextToken?: string;
    /** Specifies a creation time to sort the list of evaluation jobs by when they were created. */
    sortBy?: SortBy;
    /**
     * Specifies whether to sort the list of evaluation jobs by either ascending or descending
     * order.
     */
    sortOrder?: SortOrder;
  };

  export class ListEvaluationJobsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEvaluationJobsError> = [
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
