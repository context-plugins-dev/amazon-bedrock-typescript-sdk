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
  getModelInvocationLoggingConfigurationResponseSchema,
  type GetModelInvocationLoggingConfigurationResponse,
} from "../models/get-model-invocation-logging-configuration-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  loggingModelinvocationsRequestSchema,
  type LoggingModelinvocationsRequest,
} from "../models/logging-modelinvocations-request.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Logging {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Model Invocation Logging Configuration
   *
   * @remarks
   * Delete the invocation logging.
   *
   * @returns Success
   *
   * @throws {@link Logging.DeleteModelInvocationLoggingConfigurationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteModelInvocationLoggingConfiguration(
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Logging.DeleteModelInvocationLoggingConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate:
          this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/logging/modelinvocations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Logging.DeleteModelInvocationLoggingConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Model Invocation Logging Configuration
   *
   * @remarks
   * Get the current configuration values for model invocation logging.
   *
   * @returns Success
   *
   * @throws {@link Logging.GetModelInvocationLoggingConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getModelInvocationLoggingConfiguration(
    options?: RequestOptions,
  ): ApiPromise<
    GetModelInvocationLoggingConfigurationResponse,
    Logging.GetModelInvocationLoggingConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/logging/modelinvocations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getModelInvocationLoggingConfigurationResponseSchema },
        errorFactory: Logging.GetModelInvocationLoggingConfigurationError,
      },
      options,
    );
  }

  /**
   * Put Model Invocation Logging Configuration
   *
   * @remarks
   * Set the configuration values for model invocation logging.
   *
   * @returns Success
   *
   * @throws {@link Logging.PutModelInvocationLoggingConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putModelInvocationLoggingConfiguration(
    request: Logging.PutModelInvocationLoggingConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Logging.PutModelInvocationLoggingConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate:
          this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/logging/modelinvocations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => loggingModelinvocationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Logging.PutModelInvocationLoggingConfigurationError,
      },
      options,
    );
  }
}

export namespace Logging {
  export class DeleteModelInvocationLoggingConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteModelInvocationLoggingConfigurationError> = [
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
    ];
  }

  export class GetModelInvocationLoggingConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetModelInvocationLoggingConfigurationError> = [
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
    ];
  }

  export type PutModelInvocationLoggingConfigurationRequest = {
    body?: LoggingModelinvocationsRequest;
  };

  export class PutModelInvocationLoggingConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutModelInvocationLoggingConfigurationError> = [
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
