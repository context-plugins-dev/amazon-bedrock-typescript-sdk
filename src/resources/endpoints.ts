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
  createHarnessEndpointResponseSchema,
  type CreateHarnessEndpointResponse,
} from "../models/create-harness-endpoint-response.js";
import {
  deleteHarnessEndpointResponseSchema,
  type DeleteHarnessEndpointResponse,
} from "../models/delete-harness-endpoint-response.js";
import {
  getHarnessEndpointResponseSchema,
  type GetHarnessEndpointResponse,
} from "../models/get-harness-endpoint-response.js";
import {
  harnessesEndpointsRequestUpdateHarnessEndpointSchema,
  type HarnessesEndpointsRequestUpdateHarnessEndpoint,
} from "../models/harnesses-endpoints-request-update-harness-endpoint.js";
import {
  harnessesEndpointsRequestSchema,
  type HarnessesEndpointsRequest,
} from "../models/harnesses-endpoints-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listHarnessEndpointsResponseSchema,
  type ListHarnessEndpointsResponse,
} from "../models/list-harness-endpoints-response.js";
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
  updateHarnessEndpointResponseSchema,
  type UpdateHarnessEndpointResponse,
} from "../models/update-harness-endpoint-response.js";
import type { Servers } from "../servers.js";

export class Endpoints {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Harness Endpoint
   *
   * @remarks
   * Operation to create a harness endpoint.
   *
   * @returns Success
   *
   * @throws {@link Endpoints.CreateHarnessEndpointError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createHarnessEndpoint(
    request: Endpoints.CreateHarnessEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateHarnessEndpointResponse, Endpoints.CreateHarnessEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/harnesses/{harnessId}/endpoints"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "harnessId", value: request.harnessId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => harnessesEndpointsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createHarnessEndpointResponseSchema },
        errorFactory: Endpoints.CreateHarnessEndpointError,
      },
      options,
    );
  }

  /**
   * Delete Harness Endpoint
   *
   * @remarks
   * Operation to delete a harness endpoint.
   *
   * @returns Success
   *
   * @throws {@link Endpoints.DeleteHarnessEndpointError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteHarnessEndpoint(
    request: Endpoints.DeleteHarnessEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteHarnessEndpointResponse, Endpoints.DeleteHarnessEndpointError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/harnesses/{harnessId}/endpoints/{endpointName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "harnessId", value: request.harnessId, schema: s.string() },
          { name: "endpointName", value: request.endpointName, schema: s.string() },
        ],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteHarnessEndpointResponseSchema },
        errorFactory: Endpoints.DeleteHarnessEndpointError,
      },
      options,
    );
  }

  /**
   * Get Harness Endpoint
   *
   * @remarks
   * Operation to get a single harness endpoint.
   *
   * @returns Success
   *
   * @throws {@link Endpoints.GetHarnessEndpointError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHarnessEndpoint(
    request: Endpoints.GetHarnessEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<GetHarnessEndpointResponse, Endpoints.GetHarnessEndpointError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/harnesses/{harnessId}/endpoints/{endpointName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "harnessId", value: request.harnessId, schema: s.string() },
          { name: "endpointName", value: request.endpointName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getHarnessEndpointResponseSchema },
        errorFactory: Endpoints.GetHarnessEndpointError,
      },
      options,
    );
  }

  /**
   * List Harness Endpoints
   *
   * @remarks
   * Operation to list the endpoints of a harness.
   *
   * @returns Success
   *
   * @throws {@link Endpoints.ListHarnessEndpointsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listHarnessEndpoints(
    request: Endpoints.ListHarnessEndpointsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListHarnessEndpointsResponse, Endpoints.ListHarnessEndpointsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/harnesses/{harnessId}/endpoints"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "harnessId", value: request.harnessId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listHarnessEndpointsResponseSchema },
        errorFactory: Endpoints.ListHarnessEndpointsError,
      },
      options,
    );
  }

  /**
   * Update Harness Endpoint
   *
   * @remarks
   * Operation to update a harness endpoint.
   *
   * @returns Success
   *
   * @throws {@link Endpoints.UpdateHarnessEndpointError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateHarnessEndpoint(
    request: Endpoints.UpdateHarnessEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateHarnessEndpointResponse, Endpoints.UpdateHarnessEndpointError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/harnesses/{harnessId}/endpoints/{endpointName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "harnessId", value: request.harnessId, schema: s.string() },
          { name: "endpointName", value: request.endpointName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => harnessesEndpointsRequestUpdateHarnessEndpointSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateHarnessEndpointResponseSchema },
        errorFactory: Endpoints.UpdateHarnessEndpointError,
      },
      options,
    );
  }
}

export namespace Endpoints {
  export type CreateHarnessEndpointRequest = {
    /** The ID of the harness to create an endpoint for. */
    harnessId: string;
    body?: HarnessesEndpointsRequest;
  };

  export class CreateHarnessEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateHarnessEndpointError> = [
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

  export type DeleteHarnessEndpointRequest = {
    /** The ID of the harness that the endpoint belongs to. */
    harnessId: string;
    /** The name of the endpoint to delete. */
    endpointName: string;
    /** A unique, case-sensitive identifier to ensure idempotency of the request. */
    clientToken?: string;
  };

  export class DeleteHarnessEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteHarnessEndpointError> = [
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

  export type GetHarnessEndpointRequest = {
    /** The ID of the harness that the endpoint belongs to. */
    harnessId: string;
    /** The name of the endpoint to retrieve. */
    endpointName: string;
  };

  export class GetHarnessEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHarnessEndpointError> = [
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

  export type ListHarnessEndpointsRequest = {
    /** The ID of the harness whose endpoints are listed. */
    harnessId: string;
    /** The maximum number of results to return in a single call. */
    maxResults?: number;
    /** The token for the next set of results. */
    nextToken?: string;
  };

  export class ListHarnessEndpointsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListHarnessEndpointsError> = [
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

  export type UpdateHarnessEndpointRequest = {
    /** The ID of the harness that the endpoint belongs to. */
    harnessId: string;
    /** The name of the endpoint to update. */
    endpointName: string;
    body?: HarnessesEndpointsRequestUpdateHarnessEndpoint;
  };

  export class UpdateHarnessEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateHarnessEndpointError> = [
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
