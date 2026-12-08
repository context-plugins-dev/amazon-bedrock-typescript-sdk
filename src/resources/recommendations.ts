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
  deleteRecommendationResponseSchema,
  type DeleteRecommendationResponse,
} from "../models/delete-recommendation-response.js";
import {
  getRecommendationResponseSchema,
  type GetRecommendationResponse,
} from "../models/get-recommendation-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listRecommendationsResponseSchema,
  type ListRecommendationsResponse,
} from "../models/list-recommendations-response.js";
import {
  recommendationsRequestSchema,
  type RecommendationsRequest,
} from "../models/recommendations-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  startRecommendationResponseSchema,
  type StartRecommendationResponse,
} from "../models/start-recommendation-response.js";
import {
  statusListRecommendationsSchema,
  type StatusListRecommendations,
} from "../models/status-list-recommendations.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class Recommendations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Recommendation
   *
   * @remarks
   * Deletes a recommendation and its associated results.
   *
   * @returns Success
   *
   * @throws {@link Recommendations.DeleteRecommendationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRecommendation(
    request: Recommendations.DeleteRecommendationRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteRecommendationResponse, Recommendations.DeleteRecommendationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/recommendations/{recommendationId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "recommendationId", value: request.recommendationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteRecommendationResponseSchema },
        errorFactory: Recommendations.DeleteRecommendationError,
      },
      options,
    );
  }

  /**
   * Get Recommendation
   *
   * @remarks
   * Retrieves detailed information about a recommendation, including its configuration, status, and
   * results.
   *
   * @returns Success
   *
   * @throws {@link Recommendations.GetRecommendationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRecommendation(
    request: Recommendations.GetRecommendationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetRecommendationResponse, Recommendations.GetRecommendationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/recommendations/{recommendationId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "recommendationId", value: request.recommendationId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getRecommendationResponseSchema },
        errorFactory: Recommendations.GetRecommendationError,
      },
      options,
    );
  }

  /**
   * List Recommendations
   *
   * @remarks
   * Lists all recommendations in the account, with optional filtering by status.
   *
   * @returns Success
   *
   * @throws {@link Recommendations.ListRecommendationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRecommendations(
    request: Recommendations.ListRecommendationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListRecommendationsResponse, Recommendations.ListRecommendationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/recommendations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListRecommendationsSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listRecommendationsResponseSchema },
        errorFactory: Recommendations.ListRecommendationsError,
      },
      options,
    );
  }

  /**
   * Start Recommendation
   *
   * @remarks
   * Starts a recommendation job that analyzes agent traces and generates optimization suggestions
   * for system prompts or tool descriptions to improve agent performance.
   *
   * @returns Success
   *
   * @throws {@link Recommendations.StartRecommendationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startRecommendation(
    request: Recommendations.StartRecommendationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartRecommendationResponse, Recommendations.StartRecommendationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/recommendations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => recommendationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startRecommendationResponseSchema },
        errorFactory: Recommendations.StartRecommendationError,
      },
      options,
    );
  }
}

export namespace Recommendations {
  export type DeleteRecommendationRequest = {
    /** The unique identifier of the recommendation to delete. */
    recommendationId: string;
  };

  export class DeleteRecommendationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRecommendationError> = [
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
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type GetRecommendationRequest = {
    /** The unique identifier of the recommendation to retrieve. */
    recommendationId: string;
  };

  export class GetRecommendationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRecommendationError> = [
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
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type ListRecommendationsRequest = {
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
    /** Optional filter to return only recommendations with the specified status. */
    status?: StatusListRecommendations;
  };

  export class ListRecommendationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRecommendationsError> = [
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
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type StartRecommendationRequest = {
    body?: RecommendationsRequest;
  };

  export class StartRecommendationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartRecommendationError> = [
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
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }
}
