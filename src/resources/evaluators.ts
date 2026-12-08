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
  createEvaluatorResponseSchema,
  type CreateEvaluatorResponse,
} from "../models/create-evaluator-response.js";
import {
  deleteEvaluatorResponseSchema,
  type DeleteEvaluatorResponse,
} from "../models/delete-evaluator-response.js";
import {
  evaluatorsCreateRequestSchema,
  type EvaluatorsCreateRequest,
} from "../models/evaluators-create-request.js";
import { evaluatorsRequestSchema, type EvaluatorsRequest } from "../models/evaluators-request.js";
import { getEvaluatorResponseSchema, type GetEvaluatorResponse } from "../models/get-evaluator-response.js";
import { includedDataSchema, type IncludedData } from "../models/included-data.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listEvaluatorsResponseSchema,
  type ListEvaluatorsResponse,
} from "../models/list-evaluators-response.js";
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
  updateEvaluatorResponseSchema,
  type UpdateEvaluatorResponse,
} from "../models/update-evaluator-response.js";
import type { Servers } from "../servers.js";

export class Evaluators {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Evaluator
   *
   * @remarks
   * Creates a custom evaluator for agent quality assessment. Custom evaluators can use either
   * LLM-as-a-Judge configurations with user-defined prompts, rating scales, and model settings, or
   * code-based configurations with customer-managed Lambda functions to evaluate agent performance
   * at tool call, trace, or session levels.
   *
   * @returns Success
   *
   * @throws {@link Evaluators.CreateEvaluatorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createEvaluator(
    request: Evaluators.CreateEvaluatorRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateEvaluatorResponse, Evaluators.CreateEvaluatorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/evaluators/create"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => evaluatorsCreateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createEvaluatorResponseSchema },
        errorFactory: Evaluators.CreateEvaluatorError,
      },
      options,
    );
  }

  /**
   * Delete Evaluator
   *
   * @remarks
   * Deletes a custom evaluator. Builtin evaluators cannot be deleted. The evaluator must not be
   * referenced by any active online evaluation configurations.
   *
   * @returns Success
   *
   * @throws {@link Evaluators.DeleteEvaluatorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteEvaluator(
    request: Evaluators.DeleteEvaluatorRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteEvaluatorResponse, Evaluators.DeleteEvaluatorError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/evaluators/{evaluatorId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "evaluatorId", value: request.evaluatorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteEvaluatorResponseSchema },
        errorFactory: Evaluators.DeleteEvaluatorError,
      },
      options,
    );
  }

  /**
   * Get Evaluator
   *
   * @remarks
   * Retrieves detailed information about an evaluator, including its configuration, status, and
   * metadata. Works with both built-in and custom evaluators.
   *
   * @returns Success
   *
   * @throws {@link Evaluators.GetEvaluatorError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getEvaluator(
    request: Evaluators.GetEvaluatorRequest,
    options?: RequestOptions,
  ): ApiPromise<GetEvaluatorResponse, Evaluators.GetEvaluatorError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/evaluators/{evaluatorId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "evaluatorId", value: request.evaluatorId, schema: s.string() }],
        query: [
          {
            name: "includedData",
            value: request.includedData,
            schema: s.optional(s.lazy(() => includedDataSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getEvaluatorResponseSchema },
        errorFactory: Evaluators.GetEvaluatorError,
      },
      options,
    );
  }

  /**
   * List Evaluators
   *
   * @remarks
   * Lists all available evaluators, including both builtin evaluators provided by the service and
   * custom evaluators created by the user.
   *
   * @returns Success
   *
   * @throws {@link Evaluators.ListEvaluatorsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEvaluators(
    request: Evaluators.ListEvaluatorsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListEvaluatorsResponse, Evaluators.ListEvaluatorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/evaluators"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listEvaluatorsResponseSchema },
        errorFactory: Evaluators.ListEvaluatorsError,
      },
      options,
    );
  }

  /**
   * Update Evaluator
   *
   * @remarks
   * Updates a custom evaluator's configuration, description, or evaluation level. Built-in
   * evaluators cannot be updated. The evaluator must not be locked for modification.
   *
   * @returns Success
   *
   * @throws {@link Evaluators.UpdateEvaluatorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateEvaluator(
    request: Evaluators.UpdateEvaluatorRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateEvaluatorResponse, Evaluators.UpdateEvaluatorError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/evaluators/{evaluatorId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "evaluatorId", value: request.evaluatorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => evaluatorsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateEvaluatorResponseSchema },
        errorFactory: Evaluators.UpdateEvaluatorError,
      },
      options,
    );
  }
}

export namespace Evaluators {
  export type CreateEvaluatorRequest = {
    body?: EvaluatorsCreateRequest;
  };

  export class CreateEvaluatorError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateEvaluatorError> = [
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

  export type DeleteEvaluatorRequest = {
    /** The unique identifier of the evaluator to delete. */
    evaluatorId: string;
  };

  export class DeleteEvaluatorError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEvaluatorError> = [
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

  export type GetEvaluatorRequest = {
    /**
     * The unique identifier of the evaluator to retrieve. Can be a built-in evaluator ID (e.g.,
     * Builtin.Helpfulness) or a custom evaluator ID.
     */
    evaluatorId: string;
    /**
     * Controls which data is returned in the response. ALL_DATA (default) returns the full
     * evaluator including decrypted instructions and rating scale. For evaluators encrypted with a
     * customer managed KMS key, this requires kms:Decrypt permission on the key. METADATA_ONLY
     * returns evaluator metadata and model configuration without instructions or rating scale, and
     * does not require any KMS permissions.
     */
    includedData?: IncludedData;
  };

  export class GetEvaluatorError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEvaluatorError> = [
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
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type ListEvaluatorsRequest = {
    /** The pagination token from a previous request to retrieve the next page of results. */
    nextToken?: string;
    /** The maximum number of evaluators to return in a single response. */
    maxResults?: number;
  };

  export class ListEvaluatorsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEvaluatorsError> = [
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

  export type UpdateEvaluatorRequest = {
    /** The unique identifier of the evaluator to update. */
    evaluatorId: string;
    body?: EvaluatorsRequest;
  };

  export class UpdateEvaluatorError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEvaluatorError> = [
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
