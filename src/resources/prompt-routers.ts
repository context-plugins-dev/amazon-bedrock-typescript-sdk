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
  createPromptRouterResponseSchema,
  type CreatePromptRouterResponse,
} from "../models/create-prompt-router-response.js";
import {
  getPromptRouterResponseSchema,
  type GetPromptRouterResponse,
} from "../models/get-prompt-router-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listPromptRoutersResponseSchema,
  type ListPromptRoutersResponse,
} from "../models/list-prompt-routers-response.js";
import { promptRoutersRequestSchema, type PromptRoutersRequest } from "../models/prompt-routers-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  typeListPromptRoutersSchema,
  type TypeListPromptRouters,
} from "../models/type-list-prompt-routers.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class PromptRouters {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Prompt Router
   *
   * @remarks
   * Creates a prompt router that manages the routing of requests between multiple foundation models
   * based on the routing criteria.
   *
   * @returns Success
   *
   * @throws {@link PromptRouters.CreatePromptRouterError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPromptRouter(
    request: PromptRouters.CreatePromptRouterRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreatePromptRouterResponse, PromptRouters.CreatePromptRouterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/prompt-routers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => promptRoutersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPromptRouterResponseSchema },
        errorFactory: PromptRouters.CreatePromptRouterError,
      },
      options,
    );
  }

  /**
   * Delete Prompt Router
   *
   * @remarks
   * Deletes a specified prompt router. This action cannot be undone.
   *
   * @returns Success
   *
   * @throws {@link PromptRouters.DeletePromptRouterError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePromptRouter(
    request: PromptRouters.DeletePromptRouterRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, PromptRouters.DeletePromptRouterError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/prompt-routers/{promptRouterArn}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "promptRouterArn", value: request.promptRouterArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: PromptRouters.DeletePromptRouterError,
      },
      options,
    );
  }

  /**
   * Get Prompt Router
   *
   * @remarks
   * Retrieves details about a prompt router.
   *
   * @returns Success
   *
   * @throws {@link PromptRouters.GetPromptRouterError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPromptRouter(
    request: PromptRouters.GetPromptRouterRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPromptRouterResponse, PromptRouters.GetPromptRouterError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/prompt-routers/{promptRouterArn}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "promptRouterArn", value: request.promptRouterArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPromptRouterResponseSchema },
        errorFactory: PromptRouters.GetPromptRouterError,
      },
      options,
    );
  }

  /**
   * List Prompt Routers
   *
   * @remarks
   * Retrieves a list of prompt routers.
   *
   * @returns Success
   *
   * @throws {@link PromptRouters.ListPromptRoutersError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPromptRouters(
    request: PromptRouters.ListPromptRoutersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListPromptRoutersResponse, PromptRouters.ListPromptRoutersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/prompt-routers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          {
            name: "type",
            value: request.type,
            schema: s.optional(s.lazy(() => typeListPromptRoutersSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPromptRoutersResponseSchema },
        errorFactory: PromptRouters.ListPromptRoutersError,
      },
      options,
    );
  }
}

export namespace PromptRouters {
  export type CreatePromptRouterRequest = {
    body?: PromptRoutersRequest;
  };

  export class CreatePromptRouterError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePromptRouterError> = [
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

  export type DeletePromptRouterRequest = {
    /** The Amazon Resource Name (ARN) of the prompt router to delete. */
    promptRouterArn: string;
  };

  export class DeletePromptRouterError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePromptRouterError> = [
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

  export type GetPromptRouterRequest = {
    /** The prompt router's ARN */
    promptRouterArn: string;
  };

  export class GetPromptRouterError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPromptRouterError> = [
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

  export type ListPromptRoutersRequest = {
    /** The maximum number of prompt routers to return in one page of results. */
    maxResults?: number;
    /**
     * Specify the pagination token from a previous request to retrieve the next page of results.
     */
    nextToken?: string;
    /** The type of the prompt routers, such as whether it's default or custom. */
    type?: TypeListPromptRouters;
  };

  export class ListPromptRoutersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPromptRoutersError> = [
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
}
