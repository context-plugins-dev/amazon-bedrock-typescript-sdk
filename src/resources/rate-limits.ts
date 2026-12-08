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
  batchPutGatewayRateLimitsResponseSchema,
  type BatchPutGatewayRateLimitsResponse,
} from "../models/batch-put-gateway-rate-limits-response.js";
import {
  bedrockAgentcoreControlValidationExceptionSchema,
  type BedrockAgentcoreControlValidationException,
} from "../models/bedrock-agentcore-control-validation-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createGatewayRateLimitResponseSchema,
  type CreateGatewayRateLimitResponse,
} from "../models/create-gateway-rate-limit-response.js";
import {
  deleteGatewayRateLimitResponseSchema,
  type DeleteGatewayRateLimitResponse,
} from "../models/delete-gateway-rate-limit-response.js";
import {
  gatewaysRateLimitsBatchRequestSchema,
  type GatewaysRateLimitsBatchRequest,
} from "../models/gateways-rate-limits-batch-request.js";
import {
  gatewaysRateLimitsRequestUpdateGatewayRateLimitSchema,
  type GatewaysRateLimitsRequestUpdateGatewayRateLimit,
} from "../models/gateways-rate-limits-request-update-gateway-rate-limit.js";
import {
  gatewaysRateLimitsRequestSchema,
  type GatewaysRateLimitsRequest,
} from "../models/gateways-rate-limits-request.js";
import {
  getGatewayRateLimitResponseSchema,
  type GetGatewayRateLimitResponse,
} from "../models/get-gateway-rate-limit-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listGatewayRateLimitsResponseSchema,
  type ListGatewayRateLimitsResponse,
} from "../models/list-gateway-rate-limits-response.js";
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
  updateGatewayRateLimitResponseSchema,
  type UpdateGatewayRateLimitResponse,
} from "../models/update-gateway-rate-limit-response.js";
import type { Servers } from "../servers.js";

export class RateLimits {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Put Gateway Rate Limits
   *
   * @remarks
   * Atomically creates or updates multiple rate limits for a gateway. The operation updates
   * existing limits with matching keys and creates new limits for new keys. If the operation fails,
   * the service applies no changes. Retry the request after resolving the issue.
   *
   * @returns Success
   *
   * @throws {@link RateLimits.BatchPutGatewayRateLimitsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchPutGatewayRateLimits(
    request: RateLimits.BatchPutGatewayRateLimitsRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchPutGatewayRateLimitsResponse, RateLimits.BatchPutGatewayRateLimitsError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/gateways/{gatewayIdentifier}/rate-limits/batch",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "gatewayIdentifier", value: request.gatewayIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => gatewaysRateLimitsBatchRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchPutGatewayRateLimitsResponseSchema },
        errorFactory: RateLimits.BatchPutGatewayRateLimitsError,
      },
      options,
    );
  }

  /**
   * Create Gateway Rate Limit
   *
   * @remarks
   * Creates a rate limit for a gateway. Rate limits define throttling rules for each dimension that
   * control request rates, token consumption rates, and concurrent connections through the gateway.
   *
   * @returns Success
   *
   * @throws {@link RateLimits.CreateGatewayRateLimitError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createGatewayRateLimit(
    request: RateLimits.CreateGatewayRateLimitRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateGatewayRateLimitResponse, RateLimits.CreateGatewayRateLimitError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/gateways/{gatewayIdentifier}/rate-limits",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "gatewayIdentifier", value: request.gatewayIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => gatewaysRateLimitsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createGatewayRateLimitResponseSchema },
        errorFactory: RateLimits.CreateGatewayRateLimitError,
      },
      options,
    );
  }

  /**
   * Delete Gateway Rate Limit
   *
   * @remarks
   * Deletes a gateway rate limit.
   *
   * @returns Success
   *
   * @throws {@link RateLimits.DeleteGatewayRateLimitError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteGatewayRateLimit(
    request: RateLimits.DeleteGatewayRateLimitRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteGatewayRateLimitResponse, RateLimits.DeleteGatewayRateLimitError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/gateways/{gatewayIdentifier}/rate-limits/{rateLimitId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "gatewayIdentifier", value: request.gatewayIdentifier, schema: s.string() },
          { name: "rateLimitId", value: request.rateLimitId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteGatewayRateLimitResponseSchema },
        errorFactory: RateLimits.DeleteGatewayRateLimitError,
      },
      options,
    );
  }

  /**
   * Get Gateway Rate Limit
   *
   * @remarks
   * Retrieves information about a gateway rate limit.
   *
   * @returns Success
   *
   * @throws {@link RateLimits.GetGatewayRateLimitError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getGatewayRateLimit(
    request: RateLimits.GetGatewayRateLimitRequest,
    options?: RequestOptions,
  ): ApiPromise<GetGatewayRateLimitResponse, RateLimits.GetGatewayRateLimitError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/gateways/{gatewayIdentifier}/rate-limits/{rateLimitId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "gatewayIdentifier", value: request.gatewayIdentifier, schema: s.string() },
          { name: "rateLimitId", value: request.rateLimitId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getGatewayRateLimitResponseSchema },
        errorFactory: RateLimits.GetGatewayRateLimitError,
      },
      options,
    );
  }

  /**
   * List Gateway Rate Limits
   *
   * @remarks
   * Lists all rate limits for a gateway. Results are paginated. Use the nextToken parameter to
   * retrieve additional results.
   *
   * @returns Success
   *
   * @throws {@link RateLimits.ListGatewayRateLimitsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listGatewayRateLimits(
    request: RateLimits.ListGatewayRateLimitsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListGatewayRateLimitsResponse, RateLimits.ListGatewayRateLimitsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/gateways/{gatewayIdentifier}/rate-limits",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "gatewayIdentifier", value: request.gatewayIdentifier, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listGatewayRateLimitsResponseSchema },
        errorFactory: RateLimits.ListGatewayRateLimitsError,
      },
      options,
    );
  }

  /**
   * Update Gateway Rate Limit
   *
   * @remarks
   * Updates the entries of a gateway rate limit. The dimension keys are immutable after creation.
   *
   * @returns Success
   *
   * @throws {@link RateLimits.UpdateGatewayRateLimitError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateGatewayRateLimit(
    request: RateLimits.UpdateGatewayRateLimitRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateGatewayRateLimitResponse, RateLimits.UpdateGatewayRateLimitError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/gateways/{gatewayIdentifier}/rate-limits/{rateLimitId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "gatewayIdentifier", value: request.gatewayIdentifier, schema: s.string() },
          { name: "rateLimitId", value: request.rateLimitId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => gatewaysRateLimitsRequestUpdateGatewayRateLimitSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateGatewayRateLimitResponseSchema },
        errorFactory: RateLimits.UpdateGatewayRateLimitError,
      },
      options,
    );
  }
}

export namespace RateLimits {
  export type BatchPutGatewayRateLimitsRequest = {
    /** The unique identifier of the gateway. */
    gatewayIdentifier: string;
    body?: GatewaysRateLimitsBatchRequest;
  };

  export class BatchPutGatewayRateLimitsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchPutGatewayRateLimitsError> = [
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

  export type CreateGatewayRateLimitRequest = {
    /** The unique identifier of the gateway to create the rate limit for. */
    gatewayIdentifier: string;
    body?: GatewaysRateLimitsRequest;
  };

  export class CreateGatewayRateLimitError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateGatewayRateLimitError> = [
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

  export type DeleteGatewayRateLimitRequest = {
    /** The unique identifier of the gateway. */
    gatewayIdentifier: string;
    /** The unique identifier of the rate limit to delete. */
    rateLimitId: string;
  };

  export class DeleteGatewayRateLimitError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteGatewayRateLimitError> = [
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

  export type GetGatewayRateLimitRequest = {
    /** The unique identifier of the gateway. */
    gatewayIdentifier: string;
    /** The unique identifier of the rate limit to retrieve. */
    rateLimitId: string;
  };

  export class GetGatewayRateLimitError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetGatewayRateLimitError> = [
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

  export type ListGatewayRateLimitsRequest = {
    /** The unique identifier of the gateway. */
    gatewayIdentifier: string;
    /**
     * The maximum number of results to return in the response. If the total number of results is
     * greater than this value, use the token returned in the response in the nextToken field when
     * making another request to return the next batch of results.
     */
    maxResults?: number;
    /**
     * The token to use to retrieve the next page of results. Use the value returned in a previous
     * ListGatewayRateLimits response.
     */
    nextToken?: string;
  };

  export class ListGatewayRateLimitsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListGatewayRateLimitsError> = [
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

  export type UpdateGatewayRateLimitRequest = {
    /** The unique identifier of the gateway. */
    gatewayIdentifier: string;
    /** The unique identifier of the rate limit to update. */
    rateLimitId: string;
    body?: GatewaysRateLimitsRequestUpdateGatewayRateLimit;
  };

  export class UpdateGatewayRateLimitError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateGatewayRateLimitError> = [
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
}
