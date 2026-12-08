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
  createGatewayTargetResponseSchema,
  type CreateGatewayTargetResponse,
} from "../models/create-gateway-target-response.js";
import {
  deleteGatewayTargetResponseSchema,
  type DeleteGatewayTargetResponse,
} from "../models/delete-gateway-target-response.js";
import {
  gatewaysTargetsRequestUpdateGatewayTargetSchema,
  type GatewaysTargetsRequestUpdateGatewayTarget,
} from "../models/gateways-targets-request-update-gateway-target.js";
import {
  gatewaysTargetsRequestSchema,
  type GatewaysTargetsRequest,
} from "../models/gateways-targets-request.js";
import {
  getGatewayTargetResponseSchema,
  type GetGatewayTargetResponse,
} from "../models/get-gateway-target-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listGatewayTargetsResponseSchema,
  type ListGatewayTargetsResponse,
} from "../models/list-gateway-targets-response.js";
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
  updateGatewayTargetResponseSchema,
  type UpdateGatewayTargetResponse,
} from "../models/update-gateway-target-response.js";
import type { Servers } from "../servers.js";

export class Targets {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Gateway Target
   *
   * @remarks
   * Creates a target for a gateway. A target defines an endpoint that the gateway can connect to.
   *
   * @returns Success
   *
   * @throws {@link Targets.CreateGatewayTargetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createGatewayTarget(
    request: Targets.CreateGatewayTargetRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateGatewayTargetResponse, Targets.CreateGatewayTargetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/gateways/{gatewayIdentifier}/targets/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "gatewayIdentifier", value: request.gatewayIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => gatewaysTargetsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createGatewayTargetResponseSchema },
        errorFactory: Targets.CreateGatewayTargetError,
      },
      options,
    );
  }

  /**
   * Delete Gateway Target
   *
   * @remarks
   * Deletes a gateway target. You cannot delete a target that is in a pending authorization state
   * (CREATE_PENDING_AUTH, UPDATE_PENDING_AUTH, or SYNCHRONIZE_PENDING_AUTH). Wait for the
   * authorization to complete or fail before deleting the target.
   *
   * @returns Success
   *
   * @throws {@link Targets.DeleteGatewayTargetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteGatewayTarget(
    request: Targets.DeleteGatewayTargetRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteGatewayTargetResponse, Targets.DeleteGatewayTargetError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/gateways/{gatewayIdentifier}/targets/{targetId}/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "gatewayIdentifier", value: request.gatewayIdentifier, schema: s.string() },
          { name: "targetId", value: request.targetId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteGatewayTargetResponseSchema },
        errorFactory: Targets.DeleteGatewayTargetError,
      },
      options,
    );
  }

  /**
   * Get Gateway Target
   *
   * @remarks
   * Retrieves information about a specific gateway target.
   *
   * @returns Success
   *
   * @throws {@link Targets.GetGatewayTargetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getGatewayTarget(
    request: Targets.GetGatewayTargetRequest,
    options?: RequestOptions,
  ): ApiPromise<GetGatewayTargetResponse, Targets.GetGatewayTargetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/gateways/{gatewayIdentifier}/targets/{targetId}/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "gatewayIdentifier", value: request.gatewayIdentifier, schema: s.string() },
          { name: "targetId", value: request.targetId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getGatewayTargetResponseSchema },
        errorFactory: Targets.GetGatewayTargetError,
      },
      options,
    );
  }

  /**
   * List Gateway Targets
   *
   * @remarks
   * Lists all targets for a specific gateway.
   *
   * @returns Success
   *
   * @throws {@link Targets.ListGatewayTargetsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listGatewayTargets(
    request: Targets.ListGatewayTargetsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListGatewayTargetsResponse, Targets.ListGatewayTargetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/gateways/{gatewayIdentifier}/targets/",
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
        success: { kind: "json", schema: listGatewayTargetsResponseSchema },
        errorFactory: Targets.ListGatewayTargetsError,
      },
      options,
    );
  }

  /**
   * Update Gateway Target
   *
   * @remarks
   * Updates an existing gateway target. You cannot update a target that is in a pending
   * authorization state (CREATE_PENDING_AUTH, UPDATE_PENDING_AUTH, or SYNCHRONIZE_PENDING_AUTH).
   * Wait for the authorization to complete or fail before updating the target.
   *
   * @returns Success
   *
   * @throws {@link Targets.UpdateGatewayTargetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateGatewayTarget(
    request: Targets.UpdateGatewayTargetRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateGatewayTargetResponse, Targets.UpdateGatewayTargetError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/gateways/{gatewayIdentifier}/targets/{targetId}/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "gatewayIdentifier", value: request.gatewayIdentifier, schema: s.string() },
          { name: "targetId", value: request.targetId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => gatewaysTargetsRequestUpdateGatewayTargetSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateGatewayTargetResponseSchema },
        errorFactory: Targets.UpdateGatewayTargetError,
      },
      options,
    );
  }
}

export namespace Targets {
  export type CreateGatewayTargetRequest = {
    /** The identifier of the gateway to create a target for. */
    gatewayIdentifier: string;
    body?: GatewaysTargetsRequest;
  };

  export class CreateGatewayTargetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateGatewayTargetError> = [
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

  export type DeleteGatewayTargetRequest = {
    /** The unique identifier of the gateway associated with the target. */
    gatewayIdentifier: string;
    /** The unique identifier of the gateway target to delete. */
    targetId: string;
  };

  export class DeleteGatewayTargetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteGatewayTargetError> = [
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

  export type GetGatewayTargetRequest = {
    /** The identifier of the gateway that contains the target. */
    gatewayIdentifier: string;
    /** The unique identifier of the target to retrieve. */
    targetId: string;
  };

  export class GetGatewayTargetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetGatewayTargetError> = [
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

  export type ListGatewayTargetsRequest = {
    /** The identifier of the gateway to list targets for. */
    gatewayIdentifier: string;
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

  export class ListGatewayTargetsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListGatewayTargetsError> = [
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

  export type UpdateGatewayTargetRequest = {
    /** The unique identifier of the gateway associated with the target. */
    gatewayIdentifier: string;
    /** The unique identifier of the gateway target to update. */
    targetId: string;
    body?: GatewaysTargetsRequestUpdateGatewayTarget;
  };

  export class UpdateGatewayTargetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateGatewayTargetError> = [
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
