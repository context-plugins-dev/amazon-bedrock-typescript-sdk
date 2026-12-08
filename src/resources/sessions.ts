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
import {
  browsersSessionsInvokeRequestSchema,
  type BrowsersSessionsInvokeRequest,
} from "../models/browsers-sessions-invoke-request.js";
import {
  browsersSessionsListRequestSchema,
  type BrowsersSessionsListRequest,
} from "../models/browsers-sessions-list-request.js";
import {
  browsersSessionsStartRequestSchema,
  type BrowsersSessionsStartRequest,
} from "../models/browsers-sessions-start-request.js";
import {
  browsersSessionsStopRequestSchema,
  type BrowsersSessionsStopRequest,
} from "../models/browsers-sessions-stop-request.js";
import {
  browsersSessionsStreamsUpdateRequestSchema,
  type BrowsersSessionsStreamsUpdateRequest,
} from "../models/browsers-sessions-streams-update-request.js";
import {
  codeInterpretersSessionsListRequestSchema,
  type CodeInterpretersSessionsListRequest,
} from "../models/code-interpreters-sessions-list-request.js";
import {
  codeInterpretersSessionsStartRequestSchema,
  type CodeInterpretersSessionsStartRequest,
} from "../models/code-interpreters-sessions-start-request.js";
import {
  codeInterpretersSessionsStopRequestSchema,
  type CodeInterpretersSessionsStopRequest,
} from "../models/code-interpreters-sessions-stop-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createSessionResponseSchema,
  type CreateSessionResponse,
} from "../models/create-session-response.js";
import {
  deleteCapacityProviderSessionResponseSchema,
  type DeleteCapacityProviderSessionResponse,
} from "../models/delete-capacity-provider-session-response.js";
import { endSessionResponseSchema, type EndSessionResponse } from "../models/end-session-response.js";
import {
  getBrowserSessionResponseSchema,
  type GetBrowserSessionResponse,
} from "../models/get-browser-session-response.js";
import {
  getCodeInterpreterSessionResponseSchema,
  type GetCodeInterpreterSessionResponse,
} from "../models/get-code-interpreter-session-response.js";
import { getSessionResponseSchema, type GetSessionResponse } from "../models/get-session-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  invalidInputExceptionSchema,
  type InvalidInputException,
} from "../models/invalid-input-exception.js";
import {
  invokeBrowserResponseSchema,
  type InvokeBrowserResponse,
} from "../models/invoke-browser-response.js";
import {
  listBrowserSessionsResponseSchema,
  type ListBrowserSessionsResponse,
} from "../models/list-browser-sessions-response.js";
import {
  listCodeInterpreterSessionsResponseSchema,
  type ListCodeInterpreterSessionsResponse,
} from "../models/list-code-interpreter-sessions-response.js";
import { listEventsOutputSchema, type ListEventsOutput } from "../models/list-events-output.js";
import { listSessionsOutputSchema, type ListSessionsOutput } from "../models/list-sessions-output.js";
import { listSessionsResponseSchema, type ListSessionsResponse } from "../models/list-sessions-response.js";
import {
  memoriesActorSessionsRequestSchema,
  type MemoriesActorSessionsRequest,
} from "../models/memories-actor-sessions-request.js";
import {
  memoriesActorSessionsSessionIdRequestSchema,
  type MemoriesActorSessionsSessionIdRequest,
} from "../models/memories-actor-sessions-session-id-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { serviceExceptionSchema, type ServiceException } from "../models/service-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  sessionsRequestUpdateSessionSchema,
  type SessionsRequestUpdateSession,
} from "../models/sessions-request-update-session.js";
import { sessionsRequestSchema, type SessionsRequest } from "../models/sessions-request.js";
import {
  startBrowserSessionResponseSchema,
  type StartBrowserSessionResponse,
} from "../models/start-browser-session-response.js";
import {
  startCodeInterpreterSessionResponseSchema,
  type StartCodeInterpreterSessionResponse,
} from "../models/start-code-interpreter-session-response.js";
import {
  stopBrowserSessionResponseSchema,
  type StopBrowserSessionResponse,
} from "../models/stop-browser-session-response.js";
import {
  stopCodeInterpreterSessionResponseSchema,
  type StopCodeInterpreterSessionResponse,
} from "../models/stop-code-interpreter-session-response.js";
import { throttledExceptionSchema, type ThrottledException } from "../models/throttled-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateBrowserStreamResponseSchema,
  type UpdateBrowserStreamResponse,
} from "../models/update-browser-stream-response.js";
import {
  updateSessionResponseSchema,
  type UpdateSessionResponse,
} from "../models/update-session-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Sessions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Session
   *
   * @remarks
   * Creates a session to temporarily store conversations for generative AI (GenAI) applications
   * built with open-source frameworks such as LangGraph and LlamaIndex. Sessions enable you to save
   * the state of conversations at checkpoints, with the added security and infrastructure of Amazon
   * Web Services. For more information, see Store and retrieve conversation history and context
   * with Amazon Bedrock sessions. By default, Amazon Bedrock uses Amazon Web Services-managed keys
   * for session encryption, including session metadata, or you can use your own KMS key. For more
   * information, see Amazon Bedrock session encryption. You use a session to store state and
   * conversation history for generative AI applications built with open-source frameworks. For
   * Amazon Bedrock Agents, the service automatically manages conversation context and associates
   * them with the agent-specific sessionId you specify in the InvokeAgent API operation. Related
   * APIs: ListSessions GetSession EndSession DeleteSession
   *
   * @returns Success
   *
   * @throws {@link Sessions.CreateSessionError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSession(
    request: Sessions.CreateSessionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateSessionResponse, Sessions.CreateSessionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary("/sessions/"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => sessionsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createSessionResponseSchema },
        errorFactory: Sessions.CreateSessionError,
      },
      options,
    );
  }

  /**
   * Delete Capacity Provider Session
   *
   * @remarks
   * Deletes a session associated with a capacity provider in Amazon Bedrock AgentCore and makes the
   * session unavailable for further use. To delete a capacity provider session, specify both the
   * capacity provider identifier and the session ID. After you delete a session, you cannot restart
   * it.
   *
   * @returns Success
   *
   * @throws {@link Sessions.DeleteCapacityProviderSessionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCapacityProviderSession(
    request: Sessions.DeleteCapacityProviderSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteCapacityProviderSessionResponse, Sessions.DeleteCapacityProviderSessionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/capacity-providers/{capacityProviderId}/sessions/{sessionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "capacityProviderId", value: request.capacityProviderId, schema: s.string() },
          { name: "sessionId", value: request.sessionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteCapacityProviderSessionResponseSchema },
        errorFactory: Sessions.DeleteCapacityProviderSessionError,
      },
      options,
    );
  }

  /**
   * Delete Session
   *
   * @remarks
   * Deletes a session that you ended. You can't delete a session with an ACTIVE status. To delete
   * an active session, you must first end it with the EndSession API operation. For more
   * information about sessions, see Store and retrieve conversation history and context with Amazon
   * Bedrock sessions.
   *
   * @returns Success
   *
   * @throws {@link Sessions.DeleteSessionError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSession(
    request: Sessions.DeleteSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Sessions.DeleteSessionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/sessions/{sessionIdentifier}/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "sessionIdentifier", value: request.sessionIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Sessions.DeleteSessionError,
      },
      options,
    );
  }

  /**
   * End Session
   *
   * @remarks
   * Ends the session. After you end a session, you can still access its content but you can’t add
   * to it. To delete the session and it's content, you use the DeleteSession API operation. For
   * more information about sessions, see Store and retrieve conversation history and context with
   * Amazon Bedrock sessions.
   *
   * @returns Success
   *
   * @throws {@link Sessions.EndSessionError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  endSession(
    request: Sessions.EndSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<EndSessionResponse, Sessions.EndSessionError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.secondary("/sessions/{sessionIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "sessionIdentifier", value: request.sessionIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: endSessionResponseSchema },
        errorFactory: Sessions.EndSessionError,
      },
      options,
    );
  }

  /**
   * Get Browser Session
   *
   * @remarks
   * Retrieves detailed information about a specific browser session in Amazon Bedrock AgentCore.
   * This operation returns the session's configuration, current status, associated streams, and
   * metadata. To get a browser session, you must specify both the browser identifier and the
   * session ID. The response includes information about the session's viewport configuration,
   * timeout settings, and stream endpoints. The following operations are related to
   * GetBrowserSession: StartBrowserSession ListBrowserSessions StopBrowserSession
   *
   * @returns Success
   *
   * @throws {@link Sessions.GetBrowserSessionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBrowserSession(
    request: Sessions.GetBrowserSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetBrowserSessionResponse, Sessions.GetBrowserSessionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/browsers/{browserIdentifier}/sessions/get"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "browserIdentifier", value: request.browserIdentifier, schema: s.string() }],
        query: [{ name: "sessionId", value: request.sessionId, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getBrowserSessionResponseSchema },
        errorFactory: Sessions.GetBrowserSessionError,
      },
      options,
    );
  }

  /**
   * Get Code Interpreter Session
   *
   * @remarks
   * Retrieves detailed information about a specific code interpreter session in Amazon Bedrock
   * AgentCore. This operation returns the session's configuration, current status, and metadata. To
   * get a code interpreter session, you must specify both the code interpreter identifier and the
   * session ID. The response includes information about the session's timeout settings and current
   * status. The following operations are related to GetCodeInterpreterSession:
   * StartCodeInterpreterSession ListCodeInterpreterSessions StopCodeInterpreterSession
   *
   * @returns Success
   *
   * @throws {@link Sessions.GetCodeInterpreterSessionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCodeInterpreterSession(
    request: Sessions.GetCodeInterpreterSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCodeInterpreterSessionResponse, Sessions.GetCodeInterpreterSessionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/code-interpreters/{codeInterpreterIdentifier}/sessions/get"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "codeInterpreterIdentifier", value: request.codeInterpreterIdentifier, schema: s.string() },
        ],
        query: [{ name: "sessionId", value: request.sessionId, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCodeInterpreterSessionResponseSchema },
        errorFactory: Sessions.GetCodeInterpreterSessionError,
      },
      options,
    );
  }

  /**
   * Get Session
   *
   * @remarks
   * Retrieves details about a specific session. For more information about sessions, see Store and
   * retrieve conversation history and context with Amazon Bedrock sessions.
   *
   * @returns Success
   *
   * @throws {@link Sessions.GetSessionError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSession(
    request: Sessions.GetSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSessionResponse, Sessions.GetSessionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/sessions/{sessionIdentifier}/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "sessionIdentifier", value: request.sessionIdentifier, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSessionResponseSchema },
        errorFactory: Sessions.GetSessionError,
      },
      options,
    );
  }

  /**
   * Invoke Browser
   *
   * @remarks
   * Invokes an operating system-level action on a browser session in Amazon Bedrock AgentCore. This
   * operation provides direct OS-level control over browser sessions, enabling mouse actions,
   * keyboard input, and screenshots that the WebSocket-based Chrome DevTools Protocol (CDP) cannot
   * handle — such as interacting with print dialogs, context menus, and JavaScript alerts. You send
   * a request with exactly one action in the BrowserAction union, and receive a corresponding
   * result in the BrowserActionResult union. The following operations are related to InvokeBrowser:
   * StartBrowserSession GetBrowserSession StopBrowserSession
   *
   * @returns Success
   *
   * @throws {@link Sessions.InvokeBrowserError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  invokeBrowser(
    request: Sessions.InvokeBrowserRequest,
    options?: RequestOptions,
  ): ApiPromise<InvokeBrowserResponse, Sessions.InvokeBrowserError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/browsers/{browserIdentifier}/sessions/invoke"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "browserIdentifier", value: request.browserIdentifier, schema: s.string() }],
        query: [],
        headers: [
          { name: "x-amzn-browser-session-id", value: request.xAmznBrowserSessionId, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => browsersSessionsInvokeRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: invokeBrowserResponseSchema },
        errorFactory: Sessions.InvokeBrowserError,
      },
      options,
    );
  }

  /**
   * List Browser Sessions
   *
   * @remarks
   * Retrieves a list of browser sessions in Amazon Bedrock AgentCore that match the specified
   * criteria. This operation returns summary information about each session, including identifiers,
   * status, and timestamps. You can filter the results by browser identifier and session status.
   * The operation supports pagination to handle large result sets efficiently. We recommend using
   * pagination to ensure that the operation returns quickly and successfully when retrieving large
   * numbers of sessions. The following operations are related to ListBrowserSessions:
   * StartBrowserSession GetBrowserSession
   *
   * @returns Success
   *
   * @throws {@link Sessions.ListBrowserSessionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listBrowserSessions(
    request: Sessions.ListBrowserSessionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListBrowserSessionsResponse, Sessions.ListBrowserSessionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/browsers/{browserIdentifier}/sessions/list"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "browserIdentifier", value: request.browserIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => browsersSessionsListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listBrowserSessionsResponseSchema },
        errorFactory: Sessions.ListBrowserSessionsError,
      },
      options,
    );
  }

  /**
   * List Code Interpreter Sessions
   *
   * @remarks
   * Retrieves a list of code interpreter sessions in Amazon Bedrock AgentCore that match the
   * specified criteria. This operation returns summary information about each session, including
   * identifiers, status, and timestamps. You can filter the results by code interpreter identifier
   * and session status. The operation supports pagination to handle large result sets efficiently.
   * We recommend using pagination to ensure that the operation returns quickly and successfully
   * when retrieving large numbers of sessions. The following operations are related to
   * ListCodeInterpreterSessions: StartCodeInterpreterSession GetCodeInterpreterSession
   *
   * @returns Success
   *
   * @throws {@link Sessions.ListCodeInterpreterSessionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCodeInterpreterSessions(
    request: Sessions.ListCodeInterpreterSessionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListCodeInterpreterSessionsResponse, Sessions.ListCodeInterpreterSessionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/code-interpreters/{codeInterpreterIdentifier}/sessions/list"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "codeInterpreterIdentifier", value: request.codeInterpreterIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => codeInterpretersSessionsListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listCodeInterpreterSessionsResponseSchema },
        errorFactory: Sessions.ListCodeInterpreterSessionsError,
      },
      options,
    );
  }

  /**
   * List Events
   *
   * @remarks
   * Lists events in an AgentCore Memory resource based on specified criteria. We recommend using
   * pagination to ensure that the operation returns quickly and successfully. To use this
   * operation, you must have the bedrock-agentcore:ListEvents permission.
   *
   * @returns Success
   *
   * @throws {@link Sessions.ListEventsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEvents(
    request: Sessions.ListEventsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListEventsOutput, Sessions.ListEventsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/memories/{memoryId}/actor/{actorId}/sessions/{sessionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "memoryId", value: request.memoryId, schema: s.string() },
          { name: "sessionId", value: request.sessionId, schema: s.string() },
          { name: "actorId", value: request.actorId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => memoriesActorSessionsSessionIdRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listEventsOutputSchema },
        errorFactory: Sessions.ListEventsError,
      },
      options,
    );
  }

  /**
   * List Sessions
   *
   * @remarks
   * Lists all sessions in your Amazon Web Services account. For more information about sessions,
   * see Store and retrieve conversation history and context with Amazon Bedrock sessions.
   *
   * @returns Success
   *
   * @throws {@link Sessions.ListSessionsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSessions(
    request: Sessions.ListSessionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListSessionsResponse, Sessions.ListSessionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/sessions/"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSessionsResponseSchema },
        errorFactory: Sessions.ListSessionsError,
      },
      options,
    );
  }

  /**
   * List Sessions
   *
   * @remarks
   * Lists sessions in an AgentCore Memory resource based on specified criteria. We recommend using
   * pagination to ensure that the operation returns quickly and successfully. Empty sessions are
   * automatically deleted after one day. To use this operation, you must have the
   * bedrock-agentcore:ListSessions permission.
   *
   * @returns Success
   *
   * @throws {@link Sessions.ListSessionsAmazonBedrockSessionsApiError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSessionsAmazonBedrockSessionsApi(
    request: Sessions.ListSessionsAmazonBedrockSessionsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<ListSessionsOutput, Sessions.ListSessionsAmazonBedrockSessionsApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/memories/{memoryId}/actor/{actorId}/sessions"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "memoryId", value: request.memoryId, schema: s.string() },
          { name: "actorId", value: request.actorId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => memoriesActorSessionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listSessionsOutputSchema },
        errorFactory: Sessions.ListSessionsAmazonBedrockSessionsApiError,
      },
      options,
    );
  }

  /**
   * Start Browser Session
   *
   * @remarks
   * Creates and initializes a browser session in Amazon Bedrock AgentCore. The session enables
   * agents to navigate and interact with web content, extract information from websites, and
   * perform web-based tasks as part of their response generation. To create a session, you must
   * specify a browser identifier and a name. You can also configure the viewport dimensions to
   * control the visible area of web content. The session remains active until it times out or you
   * explicitly stop it using the StopBrowserSession operation. The following operations are related
   * to StartBrowserSession: GetBrowserSession UpdateBrowserStream SaveBrowserSessionProfile
   * StopBrowserSession InvokeBrowser
   *
   * @returns Success
   *
   * @throws {@link Sessions.StartBrowserSessionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startBrowserSession(
    request: Sessions.StartBrowserSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<StartBrowserSessionResponse, Sessions.StartBrowserSessionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/browsers/{browserIdentifier}/sessions/start"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "browserIdentifier", value: request.browserIdentifier, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Amzn-Trace-Id", value: request.xAmznTraceId, schema: s.optional(s.string()) },
          { name: "traceparent", value: request.traceparent, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => browsersSessionsStartRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startBrowserSessionResponseSchema },
        errorFactory: Sessions.StartBrowserSessionError,
      },
      options,
    );
  }

  /**
   * Start Code Interpreter Session
   *
   * @remarks
   * Creates and initializes a code interpreter session in Amazon Bedrock AgentCore. The session
   * enables agents to execute code as part of their response generation, supporting programming
   * languages such as Python for data analysis, visualization, and computation tasks. To create a
   * session, you must specify a code interpreter identifier and a name. The session remains active
   * until it times out or you explicitly stop it using the StopCodeInterpreterSession operation.
   * The following operations are related to StartCodeInterpreterSession: InvokeCodeInterpreter
   * GetCodeInterpreterSession StopCodeInterpreterSession
   *
   * @returns Success
   *
   * @throws {@link Sessions.StartCodeInterpreterSessionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startCodeInterpreterSession(
    request: Sessions.StartCodeInterpreterSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<StartCodeInterpreterSessionResponse, Sessions.StartCodeInterpreterSessionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/code-interpreters/{codeInterpreterIdentifier}/sessions/start"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "codeInterpreterIdentifier", value: request.codeInterpreterIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [
          { name: "X-Amzn-Trace-Id", value: request.xAmznTraceId, schema: s.optional(s.string()) },
          { name: "traceparent", value: request.traceparent, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => codeInterpretersSessionsStartRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startCodeInterpreterSessionResponseSchema },
        errorFactory: Sessions.StartCodeInterpreterSessionError,
      },
      options,
    );
  }

  /**
   * Stop Browser Session
   *
   * @remarks
   * Terminates an active browser session in Amazon Bedrock AgentCore. This operation stops the
   * session, releases associated resources, and makes the session unavailable for further use. To
   * stop a browser session, you must specify both the browser identifier and the session ID. Once
   * stopped, a session cannot be restarted; you must create a new session using
   * StartBrowserSession. The following operations are related to StopBrowserSession:
   * StartBrowserSession GetBrowserSession
   *
   * @returns Success
   *
   * @throws {@link Sessions.StopBrowserSessionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopBrowserSession(
    request: Sessions.StopBrowserSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<StopBrowserSessionResponse, Sessions.StopBrowserSessionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/browsers/{browserIdentifier}/sessions/stop"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "browserIdentifier", value: request.browserIdentifier, schema: s.string() }],
        query: [{ name: "sessionId", value: request.sessionId, schema: s.string() }],
        headers: [
          { name: "X-Amzn-Trace-Id", value: request.xAmznTraceId, schema: s.optional(s.string()) },
          { name: "traceparent", value: request.traceparent, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => browsersSessionsStopRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: stopBrowserSessionResponseSchema },
        errorFactory: Sessions.StopBrowserSessionError,
      },
      options,
    );
  }

  /**
   * Stop Code Interpreter Session
   *
   * @remarks
   * Terminates an active code interpreter session in Amazon Bedrock AgentCore. This operation stops
   * the session, releases associated resources, and makes the session unavailable for further use.
   * To stop a code interpreter session, you must specify both the code interpreter identifier and
   * the session ID. Once stopped, a session cannot be restarted; you must create a new session
   * using StartCodeInterpreterSession. The following operations are related to
   * StopCodeInterpreterSession: StartCodeInterpreterSession GetCodeInterpreterSession
   *
   * @returns Success
   *
   * @throws {@link Sessions.StopCodeInterpreterSessionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopCodeInterpreterSession(
    request: Sessions.StopCodeInterpreterSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<StopCodeInterpreterSessionResponse, Sessions.StopCodeInterpreterSessionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/code-interpreters/{codeInterpreterIdentifier}/sessions/stop"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "codeInterpreterIdentifier", value: request.codeInterpreterIdentifier, schema: s.string() },
        ],
        query: [{ name: "sessionId", value: request.sessionId, schema: s.string() }],
        headers: [
          { name: "X-Amzn-Trace-Id", value: request.xAmznTraceId, schema: s.optional(s.string()) },
          { name: "traceparent", value: request.traceparent, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => codeInterpretersSessionsStopRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: stopCodeInterpreterSessionResponseSchema },
        errorFactory: Sessions.StopCodeInterpreterSessionError,
      },
      options,
    );
  }

  /**
   * Update Browser Stream
   *
   * @remarks
   * Updates a browser stream. To use this operation, you must have permissions to perform the
   * bedrock:UpdateBrowserStream action.
   *
   * @returns Success
   *
   * @throws {@link Sessions.UpdateBrowserStreamError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateBrowserStream(
    request: Sessions.UpdateBrowserStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateBrowserStreamResponse, Sessions.UpdateBrowserStreamError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/browsers/{browserIdentifier}/sessions/streams/update"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "browserIdentifier", value: request.browserIdentifier, schema: s.string() }],
        query: [{ name: "sessionId", value: request.sessionId, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => browsersSessionsStreamsUpdateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateBrowserStreamResponseSchema },
        errorFactory: Sessions.UpdateBrowserStreamError,
      },
      options,
    );
  }

  /**
   * Update Session
   *
   * @remarks
   * Updates the metadata or encryption settings of a session. For more information about sessions,
   * see Store and retrieve conversation history and context with Amazon Bedrock sessions.
   *
   * @returns Success
   *
   * @throws {@link Sessions.UpdateSessionError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSession(
    request: Sessions.UpdateSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateSessionResponse, Sessions.UpdateSessionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary("/sessions/{sessionIdentifier}/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "sessionIdentifier", value: request.sessionIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sessionsRequestUpdateSessionSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateSessionResponseSchema },
        errorFactory: Sessions.UpdateSessionError,
      },
      options,
    );
  }
}

export namespace Sessions {
  export type CreateSessionRequest = {
    body?: SessionsRequest;
  };

  export class CreateSessionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSessionError> = [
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
        on: 400,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeleteCapacityProviderSessionRequest = {
    /** The unique identifier of the capacity provider associated with the session. */
    capacityProviderId: string;
    /** The unique identifier of the capacity provider session to delete. */
    sessionId: string;
  };

  export class DeleteCapacityProviderSessionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCapacityProviderSessionError> = [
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
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type DeleteSessionRequest = {
    /**
     * The unique identifier for the session to be deleted. You can specify either the session's
     * sessionId or its Amazon Resource Name (ARN).
     */
    sessionIdentifier: string;
  };

  export class DeleteSessionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSessionError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type EndSessionRequest = {
    /**
     * The unique identifier for the session to end. You can specify either the session's sessionId
     * or its Amazon Resource Name (ARN).
     */
    sessionIdentifier: string;
  };

  export class EndSessionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<EndSessionError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetBrowserSessionRequest = {
    /** The unique identifier of the browser associated with the session. */
    browserIdentifier: string;
    /** The unique identifier of the browser session to retrieve. */
    sessionId: string;
  };

  export class GetBrowserSessionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBrowserSessionError> = [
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
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type GetCodeInterpreterSessionRequest = {
    /** The unique identifier of the code interpreter associated with the session. */
    codeInterpreterIdentifier: string;
    /** The unique identifier of the code interpreter session to retrieve. */
    sessionId: string;
  };

  export class GetCodeInterpreterSessionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCodeInterpreterSessionError> = [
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
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type GetSessionRequest = {
    /**
     * A unique identifier for the session to retrieve. You can specify either the session's
     * sessionId or its Amazon Resource Name (ARN).
     */
    sessionIdentifier: string;
  };

  export class GetSessionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSessionError> = [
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

  export type InvokeBrowserRequest = {
    /**
     * The unique identifier of the browser associated with the session. This must match the
     * identifier used when creating the session with StartBrowserSession.
     */
    browserIdentifier: string;
    /**
     * The unique identifier of the browser session on which to perform the action. This must be an
     * active session created with StartBrowserSession.
     */
    xAmznBrowserSessionId: string;
    body?: BrowsersSessionsInvokeRequest;
  };

  export class InvokeBrowserError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<InvokeBrowserError> = [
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
      {
        on: 400,
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type ListBrowserSessionsRequest = {
    /**
     * The unique identifier of the browser to list sessions for. If specified, only sessions for
     * this browser are returned. If not specified, sessions for all browsers are returned.
     */
    browserIdentifier: string;
    body?: BrowsersSessionsListRequest;
  };

  export class ListBrowserSessionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBrowserSessionsError> = [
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
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type ListCodeInterpreterSessionsRequest = {
    /**
     * The unique identifier of the code interpreter to list sessions for. If specified, only
     * sessions for this code interpreter are returned. If not specified, sessions for all code
     * interpreters are returned.
     */
    codeInterpreterIdentifier: string;
    body?: CodeInterpretersSessionsListRequest;
  };

  export class ListCodeInterpreterSessionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCodeInterpreterSessionsError> = [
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
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type ListEventsRequest = {
    /** The identifier of the AgentCore Memory resource for which to list events. */
    memoryId: string;
    /** The identifier of the session for which to list events. */
    sessionId: string;
    /** The identifier of the actor for which to list events. */
    actorId: string;
    body?: MemoriesActorSessionsSessionIdRequest;
  };

  export class ListEventsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"invalidInputException", InvalidInputException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttledException", ThrottledException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEventsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidInputException",
        decode: { kind: "json", schema: invalidInputExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 500, kind: "serviceException", decode: { kind: "json", schema: serviceExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttledException", decode: { kind: "json", schema: throttledExceptionSchema } },
    ];
  }

  export type ListSessionsRequest = {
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

  export class ListSessionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSessionsError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListSessionsAmazonBedrockSessionsApiRequest = {
    /** The identifier of the AgentCore Memory resource for which to list sessions. */
    memoryId: string;
    /** The identifier of the actor for which to list sessions. */
    actorId: string;
    body?: MemoriesActorSessionsRequest;
  };

  export class ListSessionsAmazonBedrockSessionsApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"invalidInputException", InvalidInputException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttledException", ThrottledException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSessionsAmazonBedrockSessionsApiError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidInputException",
        decode: { kind: "json", schema: invalidInputExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 500, kind: "serviceException", decode: { kind: "json", schema: serviceExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttledException", decode: { kind: "json", schema: throttledExceptionSchema } },
    ];
  }

  export type StartBrowserSessionRequest = {
    /**
     * The unique identifier of the browser to use for this session. This identifier specifies which
     * browser environment to initialize for the session.
     */
    browserIdentifier: string;
    /** The trace identifier for request tracking. */
    xAmznTraceId?: string;
    /** The parent trace information for distributed tracing. */
    traceparent?: string;
    body?: BrowsersSessionsStartRequest;
  };

  export class StartBrowserSessionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartBrowserSessionError> = [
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
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type StartCodeInterpreterSessionRequest = {
    /**
     * The unique identifier of the code interpreter to use for this session. This identifier
     * specifies which code interpreter environment to initialize for the session.
     */
    codeInterpreterIdentifier: string;
    /** The trace identifier for request tracking. */
    xAmznTraceId?: string;
    /** The parent trace information for distributed tracing. */
    traceparent?: string;
    body?: CodeInterpretersSessionsStartRequest;
  };

  export class StartCodeInterpreterSessionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartCodeInterpreterSessionError> = [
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
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type StopBrowserSessionRequest = {
    /** The unique identifier of the browser associated with the session. */
    browserIdentifier: string;
    /** The unique identifier of the browser session to stop. */
    sessionId: string;
    /** The trace identifier for request tracking. */
    xAmznTraceId?: string;
    /** The parent trace information for distributed tracing. */
    traceparent?: string;
    body?: BrowsersSessionsStopRequest;
  };

  export class StopBrowserSessionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopBrowserSessionError> = [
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
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type StopCodeInterpreterSessionRequest = {
    /** The unique identifier of the code interpreter associated with the session. */
    codeInterpreterIdentifier: string;
    /** The unique identifier of the code interpreter session to stop. */
    sessionId: string;
    /** The trace identifier for request tracking. */
    xAmznTraceId?: string;
    /** The parent trace information for distributed tracing. */
    traceparent?: string;
    body?: CodeInterpretersSessionsStopRequest;
  };

  export class StopCodeInterpreterSessionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopCodeInterpreterSessionError> = [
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
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type UpdateBrowserStreamRequest = {
    /** The identifier of the browser. */
    browserIdentifier: string;
    /** The identifier of the browser session. */
    sessionId: string;
    body?: BrowsersSessionsStreamsUpdateRequest;
  };

  export class UpdateBrowserStreamError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBrowserStreamError> = [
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
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type UpdateSessionRequest = {
    /**
     * The unique identifier of the session to modify. You can specify either the session's
     * sessionId or its Amazon Resource Name (ARN).
     */
    sessionIdentifier: string;
    body?: SessionsRequestUpdateSession;
  };

  export class UpdateSessionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSessionError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
