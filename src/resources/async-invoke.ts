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
import { asyncInvokeRequestSchema, type AsyncInvokeRequest } from "../models/async-invoke-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  getAsyncInvokeResponseSchema,
  type GetAsyncInvokeResponse,
} from "../models/get-async-invoke-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAsyncInvokesResponseSchema,
  type ListAsyncInvokesResponse,
} from "../models/list-async-invokes-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  sortByAmazonBedrockAsyncInvokeApiSchema,
  type SortByAmazonBedrockAsyncInvokeApi,
} from "../models/sort-by-amazon-bedrock-async-invoke-api.js";
import { sortOrderSchema, type SortOrder } from "../models/sort-order.js";
import {
  startAsyncInvokeResponseSchema,
  type StartAsyncInvokeResponse,
} from "../models/start-async-invoke-response.js";
import { statusEqualsSchema, type StatusEquals } from "../models/status-equals.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class AsyncInvoke {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Async Invoke
   *
   * @remarks
   * Retrieve information about an asynchronous invocation.
   *
   * @returns Success
   *
   * @throws {@link AsyncInvoke.GetAsyncInvokeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAsyncInvoke(
    request: AsyncInvoke.GetAsyncInvokeRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAsyncInvokeResponse, AsyncInvoke.GetAsyncInvokeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAsyncInvokeApi("/async-invoke/{invocationArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "invocationArn", value: request.invocationArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAsyncInvokeResponseSchema },
        errorFactory: AsyncInvoke.GetAsyncInvokeError,
      },
      options,
    );
  }

  /**
   * List Async Invokes
   *
   * @remarks
   * Lists asynchronous invocations.
   *
   * @returns Success
   *
   * @throws {@link AsyncInvoke.ListAsyncInvokesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAsyncInvokes(
    request: AsyncInvoke.ListAsyncInvokesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListAsyncInvokesResponse, AsyncInvoke.ListAsyncInvokesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAsyncInvokeApi("/async-invoke"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "submitTimeAfter", value: request.submitTimeAfter, schema: s.optional(s.dateTime()) },
          { name: "submitTimeBefore", value: request.submitTimeBefore, schema: s.optional(s.dateTime()) },
          {
            name: "statusEquals",
            value: request.statusEquals,
            schema: s.optional(s.lazy(() => statusEqualsSchema)),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          {
            name: "sortBy",
            value: request.sortBy,
            schema: s.optional(s.lazy(() => sortByAmazonBedrockAsyncInvokeApiSchema)),
          },
          { name: "sortOrder", value: request.sortOrder, schema: s.optional(s.lazy(() => sortOrderSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAsyncInvokesResponseSchema },
        errorFactory: AsyncInvoke.ListAsyncInvokesError,
      },
      options,
    );
  }

  /**
   * Start Async Invoke
   *
   * @remarks
   * Starts an asynchronous invocation. This operation requires permission for the
   * bedrock:InvokeModel action. To deny all inference access to resources that you specify in the
   * modelId field, you need to deny access to the bedrock:InvokeModel and
   * bedrock:InvokeModelWithResponseStream actions. Doing this also denies access to the resource
   * through the Converse API actions (Converse and ConverseStream). For more information see Deny
   * access for inference on specific models.
   *
   * @returns Success
   *
   * @throws {@link AsyncInvoke.StartAsyncInvokeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startAsyncInvoke(
    request: AsyncInvoke.StartAsyncInvokeRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartAsyncInvokeResponse, AsyncInvoke.StartAsyncInvokeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAsyncInvokeApi("/async-invoke"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => asyncInvokeRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startAsyncInvokeResponseSchema },
        errorFactory: AsyncInvoke.StartAsyncInvokeError,
      },
      options,
    );
  }
}

export namespace AsyncInvoke {
  export type GetAsyncInvokeRequest = {
    /** The invocation's ARN. */
    invocationArn: string;
  };

  export class GetAsyncInvokeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAsyncInvokeError> = [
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

  export type ListAsyncInvokesRequest = {
    /** Include invocations submitted after this time. */
    submitTimeAfter?: Date;
    /** Include invocations submitted before this time. */
    submitTimeBefore?: Date;
    /** Filter invocations by status. */
    statusEquals?: StatusEquals;
    /** The maximum number of invocations to return in one page of results. */
    maxResults?: number;
    /**
     * Specify the pagination token from a previous request to retrieve the next page of results.
     */
    nextToken?: string;
    /** How to sort the response. */
    sortBy?: SortByAmazonBedrockAsyncInvokeApi;
    /** The sorting order for the response. */
    sortOrder?: SortOrder;
  };

  export class ListAsyncInvokesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAsyncInvokesError> = [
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

  export type StartAsyncInvokeRequest = {
    body?: AsyncInvokeRequest;
  };

  export class StartAsyncInvokeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartAsyncInvokeError> = [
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
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }
}
