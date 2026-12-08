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
  createMarketplaceModelEndpointResponseSchema,
  type CreateMarketplaceModelEndpointResponse,
} from "../models/create-marketplace-model-endpoint-response.js";
import {
  getMarketplaceModelEndpointResponseSchema,
  type GetMarketplaceModelEndpointResponse,
} from "../models/get-marketplace-model-endpoint-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listMarketplaceModelEndpointsResponseSchema,
  type ListMarketplaceModelEndpointsResponse,
} from "../models/list-marketplace-model-endpoints-response.js";
import {
  marketplaceModelEndpointsRequestUpdateMarketplaceModelEndpointSchema,
  type MarketplaceModelEndpointsRequestUpdateMarketplaceModelEndpoint,
} from "../models/marketplace-model-endpoints-request-update-marketplace-model-endpoint.js";
import {
  marketplaceModelEndpointsRequestSchema,
  type MarketplaceModelEndpointsRequest,
} from "../models/marketplace-model-endpoints-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateMarketplaceModelEndpointResponseSchema,
  type UpdateMarketplaceModelEndpointResponse,
} from "../models/update-marketplace-model-endpoint-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class MarketplaceModel {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Marketplace Model Endpoint
   *
   * @remarks
   * Creates an endpoint for a model from Amazon Bedrock Marketplace. The endpoint is hosted by
   * Amazon SageMaker.
   *
   * @returns Success
   *
   * @throws {@link MarketplaceModel.CreateMarketplaceModelEndpointError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createMarketplaceModelEndpoint(
    request: MarketplaceModel.CreateMarketplaceModelEndpointRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    CreateMarketplaceModelEndpointResponse,
    MarketplaceModel.CreateMarketplaceModelEndpointError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/marketplace-model/endpoints",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => marketplaceModelEndpointsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createMarketplaceModelEndpointResponseSchema },
        errorFactory: MarketplaceModel.CreateMarketplaceModelEndpointError,
      },
      options,
    );
  }

  /**
   * Delete Marketplace Model Endpoint
   *
   * @remarks
   * Deletes an endpoint for a model from Amazon Bedrock Marketplace.
   *
   * @returns Success
   *
   * @throws {@link MarketplaceModel.DeleteMarketplaceModelEndpointError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteMarketplaceModelEndpoint(
    request: MarketplaceModel.DeleteMarketplaceModelEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, MarketplaceModel.DeleteMarketplaceModelEndpointError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/marketplace-model/endpoints/{endpointArn}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "endpointArn", value: request.endpointArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: MarketplaceModel.DeleteMarketplaceModelEndpointError,
      },
      options,
    );
  }

  /**
   * Get Marketplace Model Endpoint
   *
   * @remarks
   * Retrieves details about a specific endpoint for a model from Amazon Bedrock Marketplace.
   *
   * @returns Success
   *
   * @throws {@link MarketplaceModel.GetMarketplaceModelEndpointError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMarketplaceModelEndpoint(
    request: MarketplaceModel.GetMarketplaceModelEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<GetMarketplaceModelEndpointResponse, MarketplaceModel.GetMarketplaceModelEndpointError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/marketplace-model/endpoints/{endpointArn}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "endpointArn", value: request.endpointArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getMarketplaceModelEndpointResponseSchema },
        errorFactory: MarketplaceModel.GetMarketplaceModelEndpointError,
      },
      options,
    );
  }

  /**
   * List Marketplace Model Endpoints
   *
   * @remarks
   * Lists the endpoints for models from Amazon Bedrock Marketplace in your Amazon Web Services
   * account.
   *
   * @returns Success
   *
   * @throws {@link MarketplaceModel.ListMarketplaceModelEndpointsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listMarketplaceModelEndpoints(
    request: MarketplaceModel.ListMarketplaceModelEndpointsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListMarketplaceModelEndpointsResponse, MarketplaceModel.ListMarketplaceModelEndpointsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/marketplace-model/endpoints",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          {
            name: "modelSourceIdentifier",
            value: request.modelSourceIdentifier,
            schema: s.optional(s.string()),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listMarketplaceModelEndpointsResponseSchema },
        errorFactory: MarketplaceModel.ListMarketplaceModelEndpointsError,
      },
      options,
    );
  }

  /**
   * Update Marketplace Model Endpoint
   *
   * @remarks
   * Updates the configuration of an existing endpoint for a model from Amazon Bedrock Marketplace.
   *
   * @returns Success
   *
   * @throws {@link MarketplaceModel.UpdateMarketplaceModelEndpointError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateMarketplaceModelEndpoint(
    request: MarketplaceModel.UpdateMarketplaceModelEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<
    UpdateMarketplaceModelEndpointResponse,
    MarketplaceModel.UpdateMarketplaceModelEndpointError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/marketplace-model/endpoints/{endpointArn}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "endpointArn", value: request.endpointArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => marketplaceModelEndpointsRequestUpdateMarketplaceModelEndpointSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: updateMarketplaceModelEndpointResponseSchema },
        errorFactory: MarketplaceModel.UpdateMarketplaceModelEndpointError,
      },
      options,
    );
  }
}

export namespace MarketplaceModel {
  export type CreateMarketplaceModelEndpointRequest = {
    body?: MarketplaceModelEndpointsRequest;
  };

  export class CreateMarketplaceModelEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateMarketplaceModelEndpointError> = [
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

  export type DeleteMarketplaceModelEndpointRequest = {
    /** The Amazon Resource Name (ARN) of the endpoint you want to delete. */
    endpointArn: string;
  };

  export class DeleteMarketplaceModelEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMarketplaceModelEndpointError> = [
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

  export type GetMarketplaceModelEndpointRequest = {
    /** The Amazon Resource Name (ARN) of the endpoint you want to get information about. */
    endpointArn: string;
  };

  export class GetMarketplaceModelEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMarketplaceModelEndpointError> = [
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

  export type ListMarketplaceModelEndpointsRequest = {
    /**
     * The maximum number of results to return in a single call. If more results are available, the
     * operation returns a NextToken value.
     */
    maxResults?: number;
    /**
     * The token for the next set of results. You receive this token from a previous
     * ListMarketplaceModelEndpoints call.
     */
    nextToken?: string;
    /** If specified, only endpoints for the given model source identifier are returned. */
    modelSourceIdentifier?: string;
  };

  export class ListMarketplaceModelEndpointsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMarketplaceModelEndpointsError> = [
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

  export type UpdateMarketplaceModelEndpointRequest = {
    /** The Amazon Resource Name (ARN) of the endpoint you want to update. */
    endpointArn: string;
    body?: MarketplaceModelEndpointsRequestUpdateMarketplaceModelEndpoint;
  };

  export class UpdateMarketplaceModelEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateMarketplaceModelEndpointError> = [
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
