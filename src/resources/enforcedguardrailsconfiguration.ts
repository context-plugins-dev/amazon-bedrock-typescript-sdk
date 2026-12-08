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
  enforcedGuardrailsConfigurationRequestSchema,
  type EnforcedGuardrailsConfigurationRequest,
} from "../models/enforced-guardrails-configuration-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listEnforcedGuardrailsConfigurationResponseSchema,
  type ListEnforcedGuardrailsConfigurationResponse,
} from "../models/list-enforced-guardrails-configuration-response.js";
import {
  putEnforcedGuardrailConfigurationResponseSchema,
  type PutEnforcedGuardrailConfigurationResponse,
} from "../models/put-enforced-guardrail-configuration-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Enforcedguardrailsconfiguration {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Enforced Guardrail Configuration
   *
   * @remarks
   * Deletes the account-level enforced guardrail configuration.
   *
   * @returns Success
   *
   * @throws {@link Enforcedguardrailsconfiguration.DeleteEnforcedGuardrailConfigurationError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteEnforcedGuardrailConfiguration(
    request: Enforcedguardrailsconfiguration.DeleteEnforcedGuardrailConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    Enforcedguardrailsconfiguration.DeleteEnforcedGuardrailConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/enforcedGuardrailsConfiguration/{configId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "configId", value: request.configId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Enforcedguardrailsconfiguration.DeleteEnforcedGuardrailConfigurationError,
      },
      options,
    );
  }

  /**
   * List Enforced Guardrails Configuration
   *
   * @remarks
   * Lists the account-level enforced guardrail configurations.
   *
   * @returns Success
   *
   * @throws {@link Enforcedguardrailsconfiguration.ListEnforcedGuardrailsConfigurationError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEnforcedGuardrailsConfiguration(
    request: Enforcedguardrailsconfiguration.ListEnforcedGuardrailsConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListEnforcedGuardrailsConfigurationResponse,
    Enforcedguardrailsconfiguration.ListEnforcedGuardrailsConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/enforcedGuardrailsConfiguration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listEnforcedGuardrailsConfigurationResponseSchema },
        errorFactory: Enforcedguardrailsconfiguration.ListEnforcedGuardrailsConfigurationError,
      },
      options,
    );
  }

  /**
   * Put Enforced Guardrail Configuration
   *
   * @remarks
   * Sets the account-level enforced guardrail configuration.
   *
   * @returns Success
   *
   * @throws {@link Enforcedguardrailsconfiguration.PutEnforcedGuardrailConfigurationError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putEnforcedGuardrailConfiguration(
    request: Enforcedguardrailsconfiguration.PutEnforcedGuardrailConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    PutEnforcedGuardrailConfigurationResponse,
    Enforcedguardrailsconfiguration.PutEnforcedGuardrailConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/enforcedGuardrailsConfiguration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => enforcedGuardrailsConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putEnforcedGuardrailConfigurationResponseSchema },
        errorFactory: Enforcedguardrailsconfiguration.PutEnforcedGuardrailConfigurationError,
      },
      options,
    );
  }
}

export namespace Enforcedguardrailsconfiguration {
  export type DeleteEnforcedGuardrailConfigurationRequest = {
    /** Unique ID for the account enforced configuration. */
    configId: string;
  };

  export class DeleteEnforcedGuardrailConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEnforcedGuardrailConfigurationError> = [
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

  export type ListEnforcedGuardrailsConfigurationRequest = {
    /** Opaque continuation token of previous paginated response. */
    nextToken?: string;
  };

  export class ListEnforcedGuardrailsConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEnforcedGuardrailsConfigurationError> = [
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

  export type PutEnforcedGuardrailConfigurationRequest = {
    body?: EnforcedGuardrailsConfigurationRequest;
  };

  export class PutEnforcedGuardrailConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutEnforcedGuardrailConfigurationError> = [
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
