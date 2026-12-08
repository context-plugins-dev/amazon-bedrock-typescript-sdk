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
  codeInterpretersRequestSchema,
  type CodeInterpretersRequest,
} from "../models/code-interpreters-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createCodeInterpreterResponseSchema,
  type CreateCodeInterpreterResponse,
} from "../models/create-code-interpreter-response.js";
import {
  deleteCodeInterpreterResponseSchema,
  type DeleteCodeInterpreterResponse,
} from "../models/delete-code-interpreter-response.js";
import {
  getCodeInterpreterResponseSchema,
  type GetCodeInterpreterResponse,
} from "../models/get-code-interpreter-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listCodeInterpretersResponseSchema,
  type ListCodeInterpretersResponse,
} from "../models/list-code-interpreters-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { typeListBrowsersSchema, type TypeListBrowsers } from "../models/type-list-browsers.js";
import type { Servers } from "../servers.js";

export class CodeInterpreters {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Code Interpreter
   *
   * @remarks
   * Creates a custom code interpreter.
   *
   * @returns Success
   *
   * @throws {@link CodeInterpreters.CreateCodeInterpreterError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCodeInterpreter(
    request: CodeInterpreters.CreateCodeInterpreterRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateCodeInterpreterResponse, CodeInterpreters.CreateCodeInterpreterError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/code-interpreters"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => codeInterpretersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createCodeInterpreterResponseSchema },
        errorFactory: CodeInterpreters.CreateCodeInterpreterError,
      },
      options,
    );
  }

  /**
   * Delete Code Interpreter
   *
   * @remarks
   * Deletes a custom code interpreter.
   *
   * @returns Success
   *
   * @throws {@link CodeInterpreters.DeleteCodeInterpreterError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCodeInterpreter(
    request: CodeInterpreters.DeleteCodeInterpreterRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteCodeInterpreterResponse, CodeInterpreters.DeleteCodeInterpreterError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/code-interpreters/{codeInterpreterId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "codeInterpreterId", value: request.codeInterpreterId, schema: s.string() }],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteCodeInterpreterResponseSchema },
        errorFactory: CodeInterpreters.DeleteCodeInterpreterError,
      },
      options,
    );
  }

  /**
   * Get Code Interpreter
   *
   * @remarks
   * Gets information about a custom code interpreter.
   *
   * @returns Success
   *
   * @throws {@link CodeInterpreters.GetCodeInterpreterError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCodeInterpreter(
    request: CodeInterpreters.GetCodeInterpreterRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCodeInterpreterResponse, CodeInterpreters.GetCodeInterpreterError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/code-interpreters/{codeInterpreterId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "codeInterpreterId", value: request.codeInterpreterId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCodeInterpreterResponseSchema },
        errorFactory: CodeInterpreters.GetCodeInterpreterError,
      },
      options,
    );
  }

  /**
   * List Code Interpreters
   *
   * @remarks
   * Lists all custom code interpreters in your account.
   *
   * @returns Success
   *
   * @throws {@link CodeInterpreters.ListCodeInterpretersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCodeInterpreters(
    request: CodeInterpreters.ListCodeInterpretersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCodeInterpretersResponse, CodeInterpreters.ListCodeInterpretersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/code-interpreters"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "type", value: request.type, schema: s.optional(s.lazy(() => typeListBrowsersSchema)) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCodeInterpretersResponseSchema },
        errorFactory: CodeInterpreters.ListCodeInterpretersError,
      },
      options,
    );
  }
}

export namespace CodeInterpreters {
  export type CreateCodeInterpreterRequest = {
    body?: CodeInterpretersRequest;
  };

  export class CreateCodeInterpreterError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCodeInterpreterError> = [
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

  export type DeleteCodeInterpreterRequest = {
    /** The unique identifier of the code interpreter to delete. */
    codeInterpreterId: string;
    /** A unique, case-sensitive identifier to ensure idempotency of the request. */
    clientToken?: string;
  };

  export class DeleteCodeInterpreterError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCodeInterpreterError> = [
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

  export type GetCodeInterpreterRequest = {
    /** The unique identifier of the code interpreter to retrieve. */
    codeInterpreterId: string;
  };

  export class GetCodeInterpreterError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCodeInterpreterError> = [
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
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListCodeInterpretersRequest = {
    /** The maximum number of results to return in the response. */
    maxResults?: number;
    /** A token to retrieve the next page of results. */
    nextToken?: string;
    /** The type of code interpreters to list. */
    type?: TypeListBrowsers;
  };

  export class ListCodeInterpretersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCodeInterpretersError> = [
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
}
