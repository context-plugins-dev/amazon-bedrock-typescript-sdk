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
  bedrockAgentRuntimeInternalServerExceptionSchema,
  type BedrockAgentRuntimeInternalServerException,
} from "../models/bedrock-agent-runtime-internal-server-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  getInvocationStepResponseSchema,
  type GetInvocationStepResponse,
} from "../models/get-invocation-step-response.js";
import {
  listInvocationStepsResponseSchema,
  type ListInvocationStepsResponse,
} from "../models/list-invocation-steps-response.js";
import {
  putInvocationStepResponseSchema,
  type PutInvocationStepResponse,
} from "../models/put-invocation-step-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  sessionsInvocationStepsRequestGetInvocationStepSchema,
  type SessionsInvocationStepsRequestGetInvocationStep,
} from "../models/sessions-invocation-steps-request-get-invocation-step.js";
import {
  sessionsInvocationStepsRequestListInvocationStepsSchema,
  type SessionsInvocationStepsRequestListInvocationSteps,
} from "../models/sessions-invocation-steps-request-list-invocation-steps.js";
import {
  sessionsInvocationStepsRequestSchema,
  type SessionsInvocationStepsRequest,
} from "../models/sessions-invocation-steps-request.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Invocationsteps {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Invocation Step
   *
   * @remarks
   * Retrieves the details of a specific invocation step within an invocation in a session. For more
   * information about sessions, see Store and retrieve conversation history and context with Amazon
   * Bedrock sessions.
   *
   * @returns Success
   *
   * @throws {@link Invocationsteps.GetInvocationStepError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getInvocationStep(
    request: Invocationsteps.GetInvocationStepRequest,
    options?: RequestOptions,
  ): ApiPromise<GetInvocationStepResponse, Invocationsteps.GetInvocationStepError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary(
          "/sessions/{sessionIdentifier}/invocationSteps/{invocationStepId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "invocationStepId", value: request.invocationStepId, schema: s.string() },
          { name: "sessionIdentifier", value: request.sessionIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sessionsInvocationStepsRequestGetInvocationStepSchema)),
        },
      },
      {
        success: { kind: "json", schema: getInvocationStepResponseSchema },
        errorFactory: Invocationsteps.GetInvocationStepError,
      },
      options,
    );
  }

  /**
   * List Invocation Steps
   *
   * @remarks
   * Lists all invocation steps associated with a session and optionally, an invocation within the
   * session. For more information about sessions, see Store and retrieve conversation history and
   * context with Amazon Bedrock sessions.
   *
   * @returns Success
   *
   * @throws {@link Invocationsteps.ListInvocationStepsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listInvocationSteps(
    request: Invocationsteps.ListInvocationStepsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListInvocationStepsResponse, Invocationsteps.ListInvocationStepsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/sessions/{sessionIdentifier}/invocationSteps/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "sessionIdentifier", value: request.sessionIdentifier, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sessionsInvocationStepsRequestListInvocationStepsSchema)),
        },
      },
      {
        success: { kind: "json", schema: listInvocationStepsResponseSchema },
        errorFactory: Invocationsteps.ListInvocationStepsError,
      },
      options,
    );
  }

  /**
   * Put Invocation Step
   *
   * @remarks
   * Add an invocation step to an invocation in a session. An invocation step stores fine-grained
   * state checkpoints, including text and images, for each interaction. For more information about
   * sessions, see Store and retrieve conversation history and context with Amazon Bedrock sessions.
   * Related APIs: GetInvocationStep ListInvocationSteps ListInvocations ListSessions
   *
   * @returns Success
   *
   * @throws {@link Invocationsteps.PutInvocationStepError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putInvocationStep(
    request: Invocationsteps.PutInvocationStepRequest,
    options?: RequestOptions,
  ): ApiPromise<PutInvocationStepResponse, Invocationsteps.PutInvocationStepError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary("/sessions/{sessionIdentifier}/invocationSteps/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "sessionIdentifier", value: request.sessionIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sessionsInvocationStepsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putInvocationStepResponseSchema },
        errorFactory: Invocationsteps.PutInvocationStepError,
      },
      options,
    );
  }
}

export namespace Invocationsteps {
  export type GetInvocationStepRequest = {
    /** The unique identifier (in UUID format) for the specific invocation step to retrieve. */
    invocationStepId: string;
    /**
     * The unique identifier for the invocation step's associated session. You can specify either
     * the session's sessionId or its Amazon Resource Name (ARN).
     */
    sessionIdentifier: string;
    body?: SessionsInvocationStepsRequestGetInvocationStep;
  };

  export class GetInvocationStepError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInvocationStepError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "bedrockAgentRuntimeInternalServerException",
        decode: { kind: "json", schema: bedrockAgentRuntimeInternalServerExceptionSchema },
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

  export type ListInvocationStepsRequest = {
    /**
     * The unique identifier for the session associated with the invocation steps. You can specify
     * either the session's sessionId or its Amazon Resource Name (ARN).
     */
    sessionIdentifier: string;
    /**
     * If the total number of results is greater than the maxResults value provided in the request,
     * enter the token returned in the nextToken field in the response in this field to return the
     * next batch of results.
     */
    nextToken?: string;
    /**
     * The maximum number of results to return in the response. If the total number of results is
     * greater than this value, use the token returned in the response in the nextToken field when
     * making another request to return the next batch of results.
     */
    maxResults?: number;
    body?: SessionsInvocationStepsRequestListInvocationSteps;
  };

  export class ListInvocationStepsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInvocationStepsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "bedrockAgentRuntimeInternalServerException",
        decode: { kind: "json", schema: bedrockAgentRuntimeInternalServerExceptionSchema },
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

  export type PutInvocationStepRequest = {
    /**
     * The unique identifier for the session to add the invocation step to. You can specify either
     * the session's sessionId or its Amazon Resource Name (ARN).
     */
    sessionIdentifier: string;
    body?: SessionsInvocationStepsRequest;
  };

  export class PutInvocationStepError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutInvocationStepError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "bedrockAgentRuntimeInternalServerException",
        decode: { kind: "json", schema: bedrockAgentRuntimeInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }
}
