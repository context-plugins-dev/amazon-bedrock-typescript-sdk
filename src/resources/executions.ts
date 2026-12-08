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
import { badGatewayExceptionSchema, type BadGatewayException } from "../models/bad-gateway-exception.js";
import {
  bedrockAgentRuntimeInternalServerExceptionSchema,
  type BedrockAgentRuntimeInternalServerException,
} from "../models/bedrock-agent-runtime-internal-server-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  dependencyFailedExceptionSchema,
  type DependencyFailedException,
} from "../models/dependency-failed-exception.js";
import {
  flowsAliasesExecutionsRequestSchema,
  type FlowsAliasesExecutionsRequest,
} from "../models/flows-aliases-executions-request.js";
import {
  getFlowExecutionResponseSchema,
  type GetFlowExecutionResponse,
} from "../models/get-flow-execution-response.js";
import {
  listFlowExecutionsResponseSchema,
  type ListFlowExecutionsResponse,
} from "../models/list-flow-executions-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  startFlowExecutionResponseSchema,
  type StartFlowExecutionResponse,
} from "../models/start-flow-execution-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Executions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Flow Execution
   *
   * @remarks
   * Retrieves details about a specific flow execution, including its status, start and end times,
   * and any errors that occurred during execution.
   *
   * @returns Success
   *
   * @throws {@link Executions.GetFlowExecutionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getFlowExecution(
    request: Executions.GetFlowExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetFlowExecutionResponse, Executions.GetFlowExecutionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary(
          "/flows/{flowIdentifier}/aliases/{flowAliasIdentifier}/executions/{executionIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "flowIdentifier", value: request.flowIdentifier, schema: s.string() },
          { name: "flowAliasIdentifier", value: request.flowAliasIdentifier, schema: s.string() },
          { name: "executionIdentifier", value: request.executionIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getFlowExecutionResponseSchema },
        errorFactory: Executions.GetFlowExecutionError,
      },
      options,
    );
  }

  /**
   * List Flow Executions
   *
   * @remarks
   * Lists all executions of a flow. Results can be paginated and include summary information about
   * each execution, such as status, start and end times, and the execution's Amazon Resource Name
   * (ARN). Flow executions is in preview release for Amazon Bedrock and is subject to change.
   *
   * @returns Success
   *
   * @throws {@link Executions.ListFlowExecutionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listFlowExecutions(
    request: Executions.ListFlowExecutionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListFlowExecutionsResponse, Executions.ListFlowExecutionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/flows/{flowIdentifier}/executions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "flowIdentifier", value: request.flowIdentifier, schema: s.string() }],
        query: [
          { name: "flowAliasIdentifier", value: request.flowAliasIdentifier, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listFlowExecutionsResponseSchema },
        errorFactory: Executions.ListFlowExecutionsError,
      },
      options,
    );
  }

  /**
   * Start Flow Execution
   *
   * @remarks
   * Starts an execution of an Amazon Bedrock flow. Unlike flows that run until completion or time
   * out after five minutes, flow executions let you run flows asynchronously for longer durations.
   * Flow executions also yield control so that your application can perform other tasks. This
   * operation returns an Amazon Resource Name (ARN) that you can use to track and manage your flow
   * execution. Flow executions is in preview release for Amazon Bedrock and is subject to change.
   *
   * @returns Success
   *
   * @throws {@link Executions.StartFlowExecutionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startFlowExecution(
    request: Executions.StartFlowExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<StartFlowExecutionResponse, Executions.StartFlowExecutionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary(
          "/flows/{flowIdentifier}/aliases/{flowAliasIdentifier}/executions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "flowIdentifier", value: request.flowIdentifier, schema: s.string() },
          { name: "flowAliasIdentifier", value: request.flowAliasIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => flowsAliasesExecutionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startFlowExecutionResponseSchema },
        errorFactory: Executions.StartFlowExecutionError,
      },
      options,
    );
  }
}

export namespace Executions {
  export type GetFlowExecutionRequest = {
    /** The unique identifier of the flow. */
    flowIdentifier: string;
    /** The unique identifier of the flow alias used for the execution. */
    flowAliasIdentifier: string;
    /** The unique identifier of the flow execution to retrieve. */
    executionIdentifier: string;
  };

  export class GetFlowExecutionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFlowExecutionError> = [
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

  export type ListFlowExecutionsRequest = {
    /** The unique identifier of the flow to list executions for. */
    flowIdentifier: string;
    /** The unique identifier of the flow alias to list executions for. */
    flowAliasIdentifier?: string;
    /**
     * The maximum number of flow executions to return in a single response. If more executions
     * exist than the specified maxResults value, a token is included in the response so that the
     * remaining results can be retrieved.
     */
    maxResults?: number;
    /**
     * A token to retrieve the next set of results. This value is returned in the response if more
     * results are available.
     */
    nextToken?: string;
  };

  export class ListFlowExecutionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFlowExecutionsError> = [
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

  export type StartFlowExecutionRequest = {
    /** The unique identifier of the flow to execute. */
    flowIdentifier: string;
    /** The unique identifier of the flow alias to use for the flow execution. */
    flowAliasIdentifier: string;
    body?: FlowsAliasesExecutionsRequest;
  };

  export class StartFlowExecutionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"conflictException", ConflictException>
      | Declared<"dependencyFailedException", DependencyFailedException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartFlowExecutionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 502, kind: "badGatewayException", decode: { kind: "json", schema: badGatewayExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 424,
        kind: "dependencyFailedException",
        decode: { kind: "json", schema: dependencyFailedExceptionSchema },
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
      {
        on: 400,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }
}
