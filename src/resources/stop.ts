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
import { badGatewayExceptionSchema, type BadGatewayException } from "../models/bad-gateway-exception.js";
import {
  bedrockAgentRuntimeInternalServerExceptionSchema,
  type BedrockAgentRuntimeInternalServerException,
} from "../models/bedrock-agent-runtime-internal-server-exception.js";
import {
  bedrockAgentValidationExceptionSchema,
  type BedrockAgentValidationException,
} from "../models/bedrock-agent-validation-exception.js";
import {
  bedrockAgentcoreValidationExceptionSchema,
  type BedrockAgentcoreValidationException,
} from "../models/bedrock-agentcore-validation-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  dependencyFailedExceptionSchema,
  type DependencyFailedException,
} from "../models/dependency-failed-exception.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  stopBatchEvaluationResponseSchema,
  type StopBatchEvaluationResponse,
} from "../models/stop-batch-evaluation-response.js";
import {
  stopFlowExecutionResponseSchema,
  type StopFlowExecutionResponse,
} from "../models/stop-flow-execution-response.js";
import {
  stopIngestionJobResponseSchema,
  type StopIngestionJobResponse,
} from "../models/stop-ingestion-job-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Stop {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Stop Advanced Prompt Optimization Job
   *
   * @remarks
   * Stops an advanced prompt optimization job that is in progress.
   *
   * @returns Success
   *
   * @throws {@link Stop.StopAdvancedPromptOptimizationJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopAdvancedPromptOptimizationJob(
    request: Stop.StopAdvancedPromptOptimizationJobRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Stop.StopAdvancedPromptOptimizationJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/advanced-prompt-optimization-jobs/{jobIdentifier}/stop",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "jobIdentifier", value: request.jobIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Stop.StopAdvancedPromptOptimizationJobError,
      },
      options,
    );
  }

  /**
   * Stop Batch Evaluation
   *
   * @remarks
   * Stops a running batch evaluation. Sessions that have already been evaluated retain their
   * results.
   *
   * @returns Success
   *
   * @throws {@link Stop.StopBatchEvaluationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopBatchEvaluation(
    request: Stop.StopBatchEvaluationRequest,
    options?: RequestOptions,
  ): ApiPromise<StopBatchEvaluationResponse, Stop.StopBatchEvaluationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/evaluations/batch-evaluate/{batchEvaluationId}/stop"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "batchEvaluationId", value: request.batchEvaluationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: stopBatchEvaluationResponseSchema },
        errorFactory: Stop.StopBatchEvaluationError,
      },
      options,
    );
  }

  /**
   * Stop Evaluation Job
   *
   * @remarks
   * Stops an evaluation job that is current being created or running.
   *
   * @returns Success
   *
   * @throws {@link Stop.StopEvaluationJobError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopEvaluationJob(
    request: Stop.StopEvaluationJobRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Stop.StopEvaluationJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/evaluation-job/{jobIdentifier}/stop",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "jobIdentifier", value: request.jobIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Stop.StopEvaluationJobError,
      },
      options,
    );
  }

  /**
   * Stop Flow Execution
   *
   * @remarks
   * Stops an Amazon Bedrock flow's execution. This operation prevents further processing of the
   * flow and changes the execution status to Aborted.
   *
   * @returns Success
   *
   * @throws {@link Stop.StopFlowExecutionError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopFlowExecution(
    request: Stop.StopFlowExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<StopFlowExecutionResponse, Stop.StopFlowExecutionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary(
          "/flows/{flowIdentifier}/aliases/{flowAliasIdentifier}/executions/{executionIdentifier}/stop",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "flowIdentifier", value: request.flowIdentifier, schema: s.string() },
          { name: "flowAliasIdentifier", value: request.flowAliasIdentifier, schema: s.string() },
          { name: "executionIdentifier", value: request.executionIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: stopFlowExecutionResponseSchema },
        errorFactory: Stop.StopFlowExecutionError,
      },
      options,
    );
  }

  /**
   * Stop Ingestion Job
   *
   * @remarks
   * Stops a currently running data ingestion job. You can send a StartIngestionJob request again to
   * ingest the rest of your data when you are ready.
   *
   * @returns Success
   *
   * @throws {@link Stop.StopIngestionJobError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopIngestionJob(
    request: Stop.StopIngestionJobRequest,
    options?: RequestOptions,
  ): ApiPromise<StopIngestionJobResponse, Stop.StopIngestionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/knowledgebases/{knowledgeBaseId}/datasources/{dataSourceId}/ingestionjobs/{ingestionJobId}/stop",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "knowledgeBaseId", value: request.knowledgeBaseId, schema: s.string() },
          { name: "dataSourceId", value: request.dataSourceId, schema: s.string() },
          { name: "ingestionJobId", value: request.ingestionJobId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: stopIngestionJobResponseSchema },
        errorFactory: Stop.StopIngestionJobError,
      },
      options,
    );
  }

  /**
   * Stop Model Customization Job
   *
   * @remarks
   * Stops an active model customization job. For more information, see Custom models in the Amazon
   * Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link Stop.StopModelCustomizationJobError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopModelCustomizationJob(
    request: Stop.StopModelCustomizationJobRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Stop.StopModelCustomizationJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/model-customization-jobs/{jobIdentifier}/stop",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "jobIdentifier", value: request.jobIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Stop.StopModelCustomizationJobError,
      },
      options,
    );
  }

  /**
   * Stop Model Invocation Job
   *
   * @remarks
   * Stops a batch inference job. You're only charged for tokens that were already processed. For
   * more information, see Stop a batch inference job.
   *
   * @returns Success
   *
   * @throws {@link Stop.StopModelInvocationJobError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopModelInvocationJob(
    request: Stop.StopModelInvocationJobRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Stop.StopModelInvocationJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/model-invocation-job/{jobIdentifier}/stop",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "jobIdentifier", value: request.jobIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Stop.StopModelInvocationJobError,
      },
      options,
    );
  }
}

export namespace Stop {
  export type StopAdvancedPromptOptimizationJobRequest = {
    /** The ARN or ID of the advanced prompt optimization job to stop. */
    jobIdentifier: string;
  };

  export class StopAdvancedPromptOptimizationJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopAdvancedPromptOptimizationJobError> = [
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

  export type StopBatchEvaluationRequest = {
    /** The unique identifier of the batch evaluation to stop. */
    batchEvaluationId: string;
  };

  export class StopBatchEvaluationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopBatchEvaluationError> = [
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

  export type StopEvaluationJobRequest = {
    /** The Amazon Resource Name (ARN) of the evaluation job you want to stop. */
    jobIdentifier: string;
  };

  export class StopEvaluationJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopEvaluationJobError> = [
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

  export type StopFlowExecutionRequest = {
    /** The unique identifier of the flow. */
    flowIdentifier: string;
    /** The unique identifier of the flow alias used for the execution. */
    flowAliasIdentifier: string;
    /** The unique identifier of the flow execution to stop. */
    executionIdentifier: string;
  };

  export class StopFlowExecutionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"conflictException", ConflictException>
      | Declared<"dependencyFailedException", DependencyFailedException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopFlowExecutionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 502, kind: "badGatewayException", decode: { kind: "json", schema: badGatewayExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 424,
        kind: "dependencyFailedException",
        decode: { kind: "json", schema: dependencyFailedExceptionSchema },
      },
      {
        on: 500,
        kind: "bedrockAgentRuntimeInternalServerException",
        decode: { kind: "json", schema: bedrockAgentRuntimeInternalServerExceptionSchema },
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

  export type StopIngestionJobRequest = {
    /** The unique identifier of the knowledge base for the data ingestion job you want to stop. */
    knowledgeBaseId: string;
    /** The unique identifier of the data source for the data ingestion job you want to stop. */
    dataSourceId: string;
    /** The unique identifier of the data ingestion job you want to stop. */
    ingestionJobId: string;
  };

  export class StopIngestionJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopIngestionJobError> = [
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

  export type StopModelCustomizationJobRequest = {
    /** Job identifier of the job to stop. */
    jobIdentifier: string;
  };

  export class StopModelCustomizationJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopModelCustomizationJobError> = [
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

  export type StopModelInvocationJobRequest = {
    /** The Amazon Resource Name (ARN) of the batch inference job to stop. */
    jobIdentifier: string;
  };

  export class StopModelInvocationJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopModelInvocationJobError> = [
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
}
