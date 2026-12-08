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
import { createEventOutputSchema, type CreateEventOutput } from "../models/create-event-output.js";
import { deleteEventOutputSchema, type DeleteEventOutput } from "../models/delete-event-output.js";
import { eventTypeSchema, type EventType } from "../models/event-type.js";
import { getEventOutputSchema, type GetEventOutput } from "../models/get-event-output.js";
import {
  invalidInputExceptionSchema,
  type InvalidInputException,
} from "../models/invalid-input-exception.js";
import {
  listFlowExecutionEventsResponseSchema,
  type ListFlowExecutionEventsResponse,
} from "../models/list-flow-execution-events-response.js";
import {
  memoriesEventsRequestSchema,
  type MemoriesEventsRequest,
} from "../models/memories-events-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  retryableConflictExceptionSchema,
  type RetryableConflictException,
} from "../models/retryable-conflict-exception.js";
import { serviceExceptionSchema, type ServiceException } from "../models/service-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttledExceptionSchema, type ThrottledException } from "../models/throttled-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Events {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Event
   *
   * @remarks
   * Creates an event in an AgentCore Memory resource. Events represent interactions or activities
   * that occur within a session and are associated with specific actors. To use this operation, you
   * must have the bedrock-agentcore:CreateEvent permission. This operation is subject to request
   * rate limiting.
   *
   * @returns Success
   *
   * @throws {@link Events.CreateEventError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createEvent(
    request: Events.CreateEventRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateEventOutput, Events.CreateEventError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/memories/{memoryId}/events"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "memoryId", value: request.memoryId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => memoriesEventsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createEventOutputSchema },
        errorFactory: Events.CreateEventError,
      },
      options,
    );
  }

  /**
   * Delete Event
   *
   * @remarks
   * Deletes an event from an AgentCore Memory resource. When you delete an event, it is permanently
   * removed. To use this operation, you must have the bedrock-agentcore:DeleteEvent permission.
   *
   * @returns Success
   *
   * @throws {@link Events.DeleteEventError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteEvent(
    request: Events.DeleteEventRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteEventOutput, Events.DeleteEventError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/memories/{memoryId}/actor/{actorId}/sessions/{sessionId}/events/{eventId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "memoryId", value: request.memoryId, schema: s.string() },
          { name: "sessionId", value: request.sessionId, schema: s.string() },
          { name: "eventId", value: request.eventId, schema: s.string() },
          { name: "actorId", value: request.actorId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteEventOutputSchema },
        errorFactory: Events.DeleteEventError,
      },
      options,
    );
  }

  /**
   * Get Event
   *
   * @remarks
   * Retrieves information about a specific event in an AgentCore Memory resource. To use this
   * operation, you must have the bedrock-agentcore:GetEvent permission.
   *
   * @returns Success
   *
   * @throws {@link Events.GetEventError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getEvent(
    request: Events.GetEventRequest,
    options?: RequestOptions,
  ): ApiPromise<GetEventOutput, Events.GetEventError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/memories/{memoryId}/actor/{actorId}/sessions/{sessionId}/events/{eventId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "memoryId", value: request.memoryId, schema: s.string() },
          { name: "sessionId", value: request.sessionId, schema: s.string() },
          { name: "actorId", value: request.actorId, schema: s.string() },
          { name: "eventId", value: request.eventId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getEventOutputSchema },
        errorFactory: Events.GetEventError,
      },
      options,
    );
  }

  /**
   * List Flow Execution Events
   *
   * @remarks
   * Lists events that occurred during a flow execution. Events provide detailed information about
   * the execution progress, including node inputs and outputs, flow inputs and outputs, condition
   * results, and failure events. Flow executions is in preview release for Amazon Bedrock and is
   * subject to change.
   *
   * @returns Success
   *
   * @throws {@link Events.ListFlowExecutionEventsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listFlowExecutionEvents(
    request: Events.ListFlowExecutionEventsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListFlowExecutionEventsResponse, Events.ListFlowExecutionEventsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary(
          "/flows/{flowIdentifier}/aliases/{flowAliasIdentifier}/executions/{executionIdentifier}/events",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "flowIdentifier", value: request.flowIdentifier, schema: s.string() },
          { name: "flowAliasIdentifier", value: request.flowAliasIdentifier, schema: s.string() },
          { name: "executionIdentifier", value: request.executionIdentifier, schema: s.string() },
        ],
        query: [
          { name: "eventType", value: request.eventType, schema: eventTypeSchema },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listFlowExecutionEventsResponseSchema },
        errorFactory: Events.ListFlowExecutionEventsError,
      },
      options,
    );
  }
}

export namespace Events {
  export type CreateEventRequest = {
    /** The identifier of the AgentCore Memory resource in which to create the event. */
    memoryId: string;
    body?: MemoriesEventsRequest;
  };

  export class CreateEventError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"invalidInputException", InvalidInputException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"retryableConflictException", RetryableConflictException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttledException", ThrottledException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateEventError> = [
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
      {
        on: 409,
        kind: "retryableConflictException",
        decode: { kind: "json", schema: retryableConflictExceptionSchema },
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

  export type DeleteEventRequest = {
    /** The identifier of the AgentCore Memory resource from which to delete the event. */
    memoryId: string;
    /** The identifier of the session containing the event to delete. */
    sessionId: string;
    /** The identifier of the event to delete. */
    eventId: string;
    /** The identifier of the actor associated with the event to delete. */
    actorId: string;
  };

  export class DeleteEventError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"invalidInputException", InvalidInputException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttledException", ThrottledException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEventError> = [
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

  export type GetEventRequest = {
    /** The identifier of the AgentCore Memory resource containing the event. */
    memoryId: string;
    /** The identifier of the session containing the event. */
    sessionId: string;
    /** The identifier of the actor associated with the event. */
    actorId: string;
    /** The identifier of the event to retrieve. */
    eventId: string;
  };

  export class GetEventError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"invalidInputException", InvalidInputException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttledException", ThrottledException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEventError> = [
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

  export type ListFlowExecutionEventsRequest = {
    /** The unique identifier of the flow. */
    flowIdentifier: string;
    /** The unique identifier of the flow alias used for the execution. */
    flowAliasIdentifier: string;
    /** The unique identifier of the flow execution. */
    executionIdentifier: string;
    /**
     * The type of events to retrieve. Specify Node for node-level events or Flow for flow-level
     * events.
     */
    eventType: EventType;
    /**
     * The maximum number of events to return in a single response. If more events exist than the
     * specified maxResults value, a token is included in the response so that the remaining results
     * can be retrieved.
     */
    maxResults?: number;
    /**
     * A token to retrieve the next set of results. This value is returned in the response if more
     * results are available.
     */
    nextToken?: string;
  };

  export class ListFlowExecutionEventsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFlowExecutionEventsError> = [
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
