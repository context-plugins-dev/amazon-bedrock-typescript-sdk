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
import {
  bedrockAgentcoreValidationExceptionSchema,
  type BedrockAgentcoreValidationException,
} from "../models/bedrock-agentcore-validation-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createHarnessResponseSchema,
  type CreateHarnessResponse,
} from "../models/create-harness-response.js";
import {
  deleteHarnessResponseSchema,
  type DeleteHarnessResponse,
} from "../models/delete-harness-response.js";
import { getHarnessResponseSchema, type GetHarnessResponse } from "../models/get-harness-response.js";
import {
  harnessesInvokeRequestSchema,
  type HarnessesInvokeRequest,
} from "../models/harnesses-invoke-request.js";
import {
  harnessesRequestUpdateHarnessSchema,
  type HarnessesRequestUpdateHarness,
} from "../models/harnesses-request-update-harness.js";
import { harnessesRequestSchema, type HarnessesRequest } from "../models/harnesses-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  invokeHarnessResponseSchema,
  type InvokeHarnessResponse,
} from "../models/invoke-harness-response.js";
import {
  listHarnessesResponseSchema,
  type ListHarnessesResponse,
} from "../models/list-harnesses-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { runtimeClientErrorSchema, type RuntimeClientError } from "../models/runtime-client-error.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateHarnessResponseSchema,
  type UpdateHarnessResponse,
} from "../models/update-harness-response.js";
import type { Servers } from "../servers.js";

export class Harnesses {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Harness
   *
   * @remarks
   * Operation to create a harness.
   *
   * @returns Success
   *
   * @throws {@link Harnesses.CreateHarnessError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createHarness(
    request: Harnesses.CreateHarnessRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateHarnessResponse, Harnesses.CreateHarnessError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/harnesses"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => harnessesRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createHarnessResponseSchema },
        errorFactory: Harnesses.CreateHarnessError,
      },
      options,
    );
  }

  /**
   * Delete Harness
   *
   * @remarks
   * Operation to delete a Harness.
   *
   * @returns Success
   *
   * @throws {@link Harnesses.DeleteHarnessError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteHarness(
    request: Harnesses.DeleteHarnessRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteHarnessResponse, Harnesses.DeleteHarnessError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/harnesses/{harnessId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "harnessId", value: request.harnessId, schema: s.string() }],
        query: [
          { name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) },
          {
            name: "deleteManagedMemory",
            value: request.deleteManagedMemory,
            schema: s.optional(s.boolean()),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteHarnessResponseSchema },
        errorFactory: Harnesses.DeleteHarnessError,
      },
      options,
    );
  }

  /**
   * Get Harness
   *
   * @remarks
   * Operation to get a single harness.
   *
   * @returns Success
   *
   * @throws {@link Harnesses.GetHarnessError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHarness(
    request: Harnesses.GetHarnessRequest,
    options?: RequestOptions,
  ): ApiPromise<GetHarnessResponse, Harnesses.GetHarnessError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/harnesses/{harnessId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "harnessId", value: request.harnessId, schema: s.string() }],
        query: [{ name: "harnessVersion", value: request.harnessVersion, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getHarnessResponseSchema },
        errorFactory: Harnesses.GetHarnessError,
      },
      options,
    );
  }

  /**
   * Invoke Harness
   *
   * @remarks
   * Operation to invoke a Harness.
   *
   * @returns Success
   *
   * @throws {@link Harnesses.InvokeHarnessError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  invokeHarness(
    request: Harnesses.InvokeHarnessRequest,
    options?: RequestOptions,
  ): ApiPromise<InvokeHarnessResponse, Harnesses.InvokeHarnessError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/harnesses/invoke"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "harnessArn", value: request.harnessArn, schema: s.string() },
          { name: "qualifier", value: request.qualifier, schema: s.optional(s.string()) },
        ],
        headers: [
          {
            name: "X-Amzn-Bedrock-AgentCore-Runtime-Session-Id",
            value: request.xAmznBedrockAgentCoreRuntimeSessionId,
            schema: s.string(),
          },
          {
            name: "X-Amzn-Bedrock-AgentCore-Runtime-User-Id",
            value: request.xAmznBedrockAgentCoreRuntimeUserId,
            schema: s.optional(s.string()),
          },
          { name: "traceparent", value: request.traceparent, schema: s.optional(s.string()) },
          { name: "tracestate", value: request.tracestate, schema: s.optional(s.string()) },
          { name: "X-Amzn-Trace-Id", value: request.xAmznTraceId, schema: s.optional(s.string()) },
          { name: "baggage", value: request.baggage, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => harnessesInvokeRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: invokeHarnessResponseSchema },
        errorFactory: Harnesses.InvokeHarnessError,
      },
      options,
    );
  }

  /**
   * List Harnesses
   *
   * @remarks
   * Operation to list harnesses.
   *
   * @returns Success
   *
   * @throws {@link Harnesses.ListHarnessesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listHarnesses(
    request: Harnesses.ListHarnessesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListHarnessesResponse, Harnesses.ListHarnessesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/harnesses"),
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
        success: { kind: "json", schema: listHarnessesResponseSchema },
        errorFactory: Harnesses.ListHarnessesError,
      },
      options,
    );
  }

  /**
   * Update Harness
   *
   * @remarks
   * Operation to update a harness.
   *
   * @returns Success
   *
   * @throws {@link Harnesses.UpdateHarnessError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateHarness(
    request: Harnesses.UpdateHarnessRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateHarnessResponse, Harnesses.UpdateHarnessError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/harnesses/{harnessId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "harnessId", value: request.harnessId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => harnessesRequestUpdateHarnessSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateHarnessResponseSchema },
        errorFactory: Harnesses.UpdateHarnessError,
      },
      options,
    );
  }
}

export namespace Harnesses {
  export type CreateHarnessRequest = {
    body?: HarnessesRequest;
  };

  export class CreateHarnessError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateHarnessError> = [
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

  export type DeleteHarnessRequest = {
    /** The ID of the harness to delete. */
    harnessId: string;
    /** A unique, case-sensitive identifier to ensure idempotency of the request. */
    clientToken?: string;
    /**
     * Whether to delete the managed memory on harness deletion. Default: true. If false, the memory
     * is disassociated and becomes a regular customer-owned resource.
     */
    deleteManagedMemory?: boolean;
  };

  export class DeleteHarnessError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteHarnessError> = [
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

  export type GetHarnessRequest = {
    /** The ID of the harness to retrieve. */
    harnessId: string;
    /**
     * Specific version of the harness to retrieve. If omitted, returns the current Harness
     * configuration, including its status.
     */
    harnessVersion?: string;
  };

  export class GetHarnessError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHarnessError> = [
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

  export type InvokeHarnessRequest = {
    /** The ARN of the harness to invoke. */
    harnessArn: string;
    /** The endpoint name to invoke. If omitted, the DEFAULT endpoint is used. */
    qualifier?: string;
    /**
     * The session ID for the invocation. Use the same session ID across requests to continue a
     * conversation.
     */
    xAmznBedrockAgentCoreRuntimeSessionId: string;
    /**
     * An identifier for the end user making the request. This value is passed through to the
     * runtime container.
     */
    xAmznBedrockAgentCoreRuntimeUserId?: string;
    /**
     * W3C trace context parent header containing version, trace ID, parent span ID, and trace
     * flags.
     */
    traceparent?: string;
    /** W3C trace context state header for vendor-specific trace information. */
    tracestate?: string;
    /** Trace ID for maintaining observability through the operation. */
    xAmznTraceId?: string;
    /** W3C Baggage header for user-defined context propagation. Format: key1=value1,key2=value2 */
    baggage?: string;
    body?: HarnessesInvokeRequest;
  };

  export class InvokeHarnessError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"runtimeClientError", RuntimeClientError>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<InvokeHarnessError> = [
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
      { on: 424, kind: "runtimeClientError", decode: { kind: "json", schema: runtimeClientErrorSchema } },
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

  export type ListHarnessesRequest = {
    /** The maximum number of results to return in a single call. */
    maxResults?: number;
    /** The token for the next set of results. */
    nextToken?: string;
  };

  export class ListHarnessesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListHarnessesError> = [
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

  export type UpdateHarnessRequest = {
    /** The ID of the harness to update. */
    harnessId: string;
    body?: HarnessesRequestUpdateHarness;
  };

  export class UpdateHarnessError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateHarnessError> = [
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
