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
import {
  bedrockAgentcoreValidationExceptionSchema,
  type BedrockAgentcoreValidationException,
} from "../models/bedrock-agentcore-validation-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createInvocationResponseSchema,
  type CreateInvocationResponse,
} from "../models/create-invocation-response.js";
import { getAgentCardResponseSchema, type GetAgentCardResponse } from "../models/get-agent-card-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  invokeAgentRuntimeResponseSchema,
  type InvokeAgentRuntimeResponse,
} from "../models/invoke-agent-runtime-response.js";
import {
  listInvocationsResponseSchema,
  type ListInvocationsResponse,
} from "../models/list-invocations-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  retryableConflictExceptionSchema,
  type RetryableConflictException,
} from "../models/retryable-conflict-exception.js";
import { runtimeClientErrorSchema, type RuntimeClientError } from "../models/runtime-client-error.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  sessionsInvocationsRequestSchema,
  type SessionsInvocationsRequest,
} from "../models/sessions-invocations-request.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Invocations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Invocation
   *
   * @remarks
   * Creates a new invocation within a session. An invocation groups the related invocation steps
   * that store the content from a conversation. For more information about sessions, see Store and
   * retrieve conversation history and context with Amazon Bedrock sessions. Related APIs
   * ListInvocations ListSessions GetSession
   *
   * @returns Success
   *
   * @throws {@link Invocations.CreateInvocationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createInvocation(
    request: Invocations.CreateInvocationRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateInvocationResponse, Invocations.CreateInvocationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary("/sessions/{sessionIdentifier}/invocations/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "sessionIdentifier", value: request.sessionIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sessionsInvocationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createInvocationResponseSchema },
        errorFactory: Invocations.CreateInvocationError,
      },
      options,
    );
  }

  /**
   * Get Agent Card
   *
   * @remarks
   * Retrieves the A2A agent card associated with an AgentCore Runtime agent.
   *
   * @returns Success
   *
   * @throws {@link Invocations.GetAgentCardError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAgentCard(
    request: Invocations.GetAgentCardRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAgentCardResponse, Invocations.GetAgentCardError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/runtimes/{agentRuntimeArn}/invocations/.well-known/agent-card.json",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "agentRuntimeArn", value: request.agentRuntimeArn, schema: s.string() }],
        query: [{ name: "qualifier", value: request.qualifier, schema: s.optional(s.string()) }],
        headers: [
          {
            name: "X-Amzn-Bedrock-AgentCore-Runtime-Session-Id",
            value: request.xAmznBedrockAgentCoreRuntimeSessionId,
            schema: s.optional(s.string()),
          },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAgentCardResponseSchema },
        errorFactory: Invocations.GetAgentCardError,
      },
      options,
    );
  }

  /**
   * Invoke Agent Runtime
   *
   * @remarks
   * Sends a request to an agent or tool hosted in an Amazon Bedrock AgentCore Runtime and receives
   * responses in real-time. To invoke an agent, you can specify either the AgentCore Runtime ARN or
   * the agent ID with an account ID, and provide a payload containing your request. When you use
   * the agent ID instead of the full ARN, you don't need to URL-encode the identifier. You can
   * optionally specify a qualifier to target a specific endpoint of the agent. This operation
   * supports streaming responses, allowing you to receive partial responses as they become
   * available. We recommend using pagination to ensure that the operation returns quickly and
   * successfully when processing large responses. For example code, see Invoke an AgentCore Runtime
   * agent. If you're integrating your agent with OAuth, you can't use the Amazon Web Services SDK
   * to call InvokeAgentRuntime. Instead, make a HTTPS request to InvokeAgentRuntime. For an
   * example, see Authenticate and authorize with Inbound Auth and Outbound Auth. To use this
   * operation, you must have the bedrock-agentcore:InvokeAgentRuntime permission. If you are making
   * a call to InvokeAgentRuntime on behalf of a user ID with the X-Amzn-Bedrock-AgentCore-Runtime-U
   *
   * @returns Success
   *
   * @throws {@link Invocations.InvokeAgentRuntimeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  invokeAgentRuntime(
    request: Invocations.InvokeAgentRuntimeRequest,
    options?: RequestOptions,
  ): ApiPromise<InvokeAgentRuntimeResponse, Invocations.InvokeAgentRuntimeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/runtimes/{agentRuntimeArn}/invocations"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "agentRuntimeArn", value: request.agentRuntimeArn, schema: s.string() }],
        query: [
          { name: "qualifier", value: request.qualifier, schema: s.optional(s.string()) },
          { name: "accountId", value: request.accountId, schema: s.optional(s.string()) },
        ],
        headers: [
          { name: "Accept", value: request.accept, schema: s.optional(s.string()) },
          { name: "Mcp-Session-Id", value: request.mcpSessionId, schema: s.optional(s.string()) },
          {
            name: "X-Amzn-Bedrock-AgentCore-Runtime-Session-Id",
            value: request.xAmznBedrockAgentCoreRuntimeSessionId,
            schema: s.optional(s.string()),
          },
          { name: "Mcp-Protocol-Version", value: request.mcpProtocolVersion, schema: s.optional(s.string()) },
          { name: "Mcp-Method", value: request.mcpMethod, schema: s.optional(s.string()) },
          { name: "Mcp-Name", value: request.mcpName, schema: s.optional(s.string()) },
          {
            name: "X-Amzn-Bedrock-AgentCore-Runtime-User-Id",
            value: request.xAmznBedrockAgentCoreRuntimeUserId,
            schema: s.optional(s.string()),
          },
          { name: "X-Amzn-Trace-Id", value: request.xAmznTraceId, schema: s.optional(s.string()) },
          { name: "traceparent", value: request.traceparent, schema: s.optional(s.string()) },
          { name: "tracestate", value: request.tracestate, schema: s.optional(s.string()) },
          { name: "baggage", value: request.baggage, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: s.optional(s.string()) },
      },
      {
        success: { kind: "json", schema: invokeAgentRuntimeResponseSchema },
        errorFactory: Invocations.InvokeAgentRuntimeError,
      },
      options,
    );
  }

  /**
   * List Invocations
   *
   * @remarks
   * Lists all invocations associated with a specific session. For more information about sessions,
   * see Store and retrieve conversation history and context with Amazon Bedrock sessions.
   *
   * @returns Success
   *
   * @throws {@link Invocations.ListInvocationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listInvocations(
    request: Invocations.ListInvocationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListInvocationsResponse, Invocations.ListInvocationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/sessions/{sessionIdentifier}/invocations/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "sessionIdentifier", value: request.sessionIdentifier, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listInvocationsResponseSchema },
        errorFactory: Invocations.ListInvocationsError,
      },
      options,
    );
  }
}

export namespace Invocations {
  export type CreateInvocationRequest = {
    /**
     * The unique identifier for the associated session for the invocation. You can specify either
     * the session's sessionId or its Amazon Resource Name (ARN).
     */
    sessionIdentifier: string;
    body?: SessionsInvocationsRequest;
  };

  export class CreateInvocationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateInvocationError> = [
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

  export type GetAgentCardRequest = {
    /** The ARN of the AgentCore Runtime agent for which you want to get the A2A agent card. */
    agentRuntimeArn: string;
    /**
     * Optional qualifier to specify an agent alias, such as prodcode&gt; or dev. If you don't
     * provide a value, the DEFAULT alias is used.
     */
    qualifier?: string;
    /** The session ID that the AgentCore Runtime agent is using. */
    xAmznBedrockAgentCoreRuntimeSessionId?: string;
  };

  export class GetAgentCardError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"retryableConflictException", RetryableConflictException>
      | Declared<"runtimeClientError", RuntimeClientError>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAgentCardError> = [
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
        on: 409,
        kind: "retryableConflictException",
        decode: { kind: "json", schema: retryableConflictExceptionSchema },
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

  export type InvokeAgentRuntimeRequest = {
    /**
     * The identifier of the agent runtime to invoke. You can specify either the full Amazon Web
     * Services Resource Name (ARN) or the agent ID. If you use the agent ID, you must also provide
     * the accountId query parameter.
     */
    agentRuntimeArn: string;
    /**
     * The qualifier to use for the agent runtime. This is an endpoint name that points to a
     * specific version. If not specified, Amazon Bedrock AgentCore uses the default endpoint of the
     * agent runtime.
     */
    qualifier?: string;
    /**
     * The identifier of the Amazon Web Services account for the agent runtime resource. This
     * parameter is required when you specify an agent ID instead of the full ARN for
     * agentRuntimeArn.
     */
    accountId?: string;
    /**
     * The desired MIME type for the response from the agent runtime. This tells the agent runtime
     * what format to use for the response data. Common values include application/json for JSON
     * data.
     */
    accept?: string;
    /** The identifier of the MCP session. */
    mcpSessionId?: string;
    /** The identifier of the runtime session. */
    xAmznBedrockAgentCoreRuntimeSessionId?: string;
    /** The version of the MCP protocol being used. */
    mcpProtocolVersion?: string;
    /** The MCP method being invoked. For example, tools/call, resources/read, or prompts/get. */
    mcpMethod?: string;
    /**
     * The name of the MCP resource, tool, or prompt being accessed. The value depends on the
     * method: tools/call – The tool name. resources/read – The resource URI. prompts/get – The
     * prompt name.
     */
    mcpName?: string;
    /** The identifier of the runtime user. */
    xAmznBedrockAgentCoreRuntimeUserId?: string;
    /** The trace identifier for request tracking. */
    xAmznTraceId?: string;
    /** The parent trace information for distributed tracing. */
    traceparent?: string;
    /** The trace state information for distributed tracing. */
    tracestate?: string;
    /** Additional context information for distributed tracing. */
    baggage?: string;
    body?: string;
  };

  export class InvokeAgentRuntimeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"retryableConflictException", RetryableConflictException>
      | Declared<"runtimeClientError", RuntimeClientError>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<InvokeAgentRuntimeError> = [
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
        on: 409,
        kind: "retryableConflictException",
        decode: { kind: "json", schema: retryableConflictExceptionSchema },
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

  export type ListInvocationsRequest = {
    /**
     * The unique identifier for the session to list invocations for. You can specify either the
     * session's sessionId or its Amazon Resource Name (ARN).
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
  };

  export class ListInvocationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInvocationsError> = [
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
}
