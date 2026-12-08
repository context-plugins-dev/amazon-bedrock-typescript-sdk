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
  bedrockAgentcoreValidationExceptionSchema,
  type BedrockAgentcoreValidationException,
} from "../models/bedrock-agentcore-validation-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  deleteBatchEvaluationResponseSchema,
  type DeleteBatchEvaluationResponse,
} from "../models/delete-batch-evaluation-response.js";
import { evaluateResponseSchema, type EvaluateResponse } from "../models/evaluate-response.js";
import {
  evaluationsBatchEvaluateRequestSchema,
  type EvaluationsBatchEvaluateRequest,
} from "../models/evaluations-batch-evaluate-request.js";
import {
  evaluationsEvaluateRequestSchema,
  type EvaluationsEvaluateRequest,
} from "../models/evaluations-evaluate-request.js";
import {
  getBatchEvaluationResponseSchema,
  type GetBatchEvaluationResponse,
} from "../models/get-batch-evaluation-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listBatchEvaluationsResponseSchema,
  type ListBatchEvaluationsResponse,
} from "../models/list-batch-evaluations-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  startBatchEvaluationResponseSchema,
  type StartBatchEvaluationResponse,
} from "../models/start-batch-evaluation-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import type { Servers } from "../servers.js";

export class Evaluations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Batch Evaluation
   *
   * @remarks
   * Deletes a batch evaluation and its associated results.
   *
   * @returns Success
   *
   * @throws {@link Evaluations.DeleteBatchEvaluationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteBatchEvaluation(
    request: Evaluations.DeleteBatchEvaluationRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteBatchEvaluationResponse, Evaluations.DeleteBatchEvaluationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/evaluations/batch-evaluate/{batchEvaluationId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "batchEvaluationId", value: request.batchEvaluationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteBatchEvaluationResponseSchema },
        errorFactory: Evaluations.DeleteBatchEvaluationError,
      },
      options,
    );
  }

  /**
   * Evaluate
   *
   * @remarks
   * Performs on-demand evaluation of agent traces using a specified evaluator. This synchronous API
   * accepts traces in OpenTelemetry format and returns immediate scoring results with detailed
   * explanations.
   *
   * @returns Success
   *
   * @throws {@link Evaluations.EvaluateError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  evaluate(
    request: Evaluations.EvaluateRequest,
    options?: RequestOptions,
  ): ApiPromise<EvaluateResponse, Evaluations.EvaluateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/evaluations/evaluate/{evaluatorId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "evaluatorId", value: request.evaluatorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => evaluationsEvaluateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: evaluateResponseSchema },
        errorFactory: Evaluations.EvaluateError,
      },
      options,
    );
  }

  /**
   * Get Batch Evaluation
   *
   * @remarks
   * Retrieves detailed information about a batch evaluation, including its status, configuration,
   * results, and any error details.
   *
   * @returns Success
   *
   * @throws {@link Evaluations.GetBatchEvaluationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBatchEvaluation(
    request: Evaluations.GetBatchEvaluationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetBatchEvaluationResponse, Evaluations.GetBatchEvaluationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/evaluations/batch-evaluate/{batchEvaluationId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "batchEvaluationId", value: request.batchEvaluationId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getBatchEvaluationResponseSchema },
        errorFactory: Evaluations.GetBatchEvaluationError,
      },
      options,
    );
  }

  /**
   * List Batch Evaluations
   *
   * @remarks
   * Lists all batch evaluations in the account, providing summary information about each
   * evaluation's status and configuration.
   *
   * @returns Success
   *
   * @throws {@link Evaluations.ListBatchEvaluationsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listBatchEvaluations(
    request: Evaluations.ListBatchEvaluationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListBatchEvaluationsResponse, Evaluations.ListBatchEvaluationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/evaluations/batch-evaluate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listBatchEvaluationsResponseSchema },
        errorFactory: Evaluations.ListBatchEvaluationsError,
      },
      options,
    );
  }

  /**
   * Start Batch Evaluation
   *
   * @remarks
   * Starts a batch evaluation job that evaluates agent performance across multiple sessions. Batch
   * evaluations pull agent traces from CloudWatch Logs or an existing online evaluation
   * configuration and run specified evaluators and insights against them.
   *
   * @returns Success
   *
   * @throws {@link Evaluations.StartBatchEvaluationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startBatchEvaluation(
    request: Evaluations.StartBatchEvaluationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartBatchEvaluationResponse, Evaluations.StartBatchEvaluationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/evaluations/batch-evaluate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => evaluationsBatchEvaluateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startBatchEvaluationResponseSchema },
        errorFactory: Evaluations.StartBatchEvaluationError,
      },
      options,
    );
  }
}

export namespace Evaluations {
  export type DeleteBatchEvaluationRequest = {
    /** The unique identifier of the batch evaluation to delete. */
    batchEvaluationId: string;
  };

  export class DeleteBatchEvaluationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBatchEvaluationError> = [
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
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type EvaluateRequest = {
    /**
     * The unique identifier of the evaluator to use for scoring. Can be a built-in evaluator (e.g.,
     * Builtin.Helpfulness, Builtin.Correctness) or a custom evaluator Id created through the
     * control plane API.
     */
    evaluatorId: string;
    body?: EvaluationsEvaluateRequest;
  };

  export class EvaluateError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<EvaluateError> = [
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
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type GetBatchEvaluationRequest = {
    /** The unique identifier of the batch evaluation to retrieve. */
    batchEvaluationId: string;
  };

  export class GetBatchEvaluationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBatchEvaluationError> = [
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
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type ListBatchEvaluationsRequest = {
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
  };

  export class ListBatchEvaluationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBatchEvaluationsError> = [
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
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type StartBatchEvaluationRequest = {
    body?: EvaluationsBatchEvaluateRequest;
  };

  export class StartBatchEvaluationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartBatchEvaluationError> = [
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
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }
}
