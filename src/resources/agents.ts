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
  agentsRequestInvokeInlineAgentSchema,
  type AgentsRequestInvokeInlineAgent,
} from "../models/agents-request-invoke-inline-agent.js";
import {
  agentsRequestListAgentsSchema,
  type AgentsRequestListAgents,
} from "../models/agents-request-list-agents.js";
import {
  agentsRequestUpdateAgentSchema,
  type AgentsRequestUpdateAgent,
} from "../models/agents-request-update-agent.js";
import { agentsRequestSchema, type AgentsRequest } from "../models/agents-request.js";
import { badGatewayExceptionSchema, type BadGatewayException } from "../models/bad-gateway-exception.js";
import {
  bedrockAgentRuntimeInternalServerExceptionSchema,
  type BedrockAgentRuntimeInternalServerException,
} from "../models/bedrock-agent-runtime-internal-server-exception.js";
import {
  bedrockAgentValidationExceptionSchema,
  type BedrockAgentValidationException,
} from "../models/bedrock-agent-validation-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { createAgentResponseSchema, type CreateAgentResponse } from "../models/create-agent-response.js";
import { deleteAgentResponseSchema, type DeleteAgentResponse } from "../models/delete-agent-response.js";
import {
  dependencyFailedExceptionSchema,
  type DependencyFailedException,
} from "../models/dependency-failed-exception.js";
import { getAgentResponseSchema, type GetAgentResponse } from "../models/get-agent-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  invokeInlineAgentResponseSchema,
  type InvokeInlineAgentResponse,
} from "../models/invoke-inline-agent-response.js";
import { listAgentsResponseSchema, type ListAgentsResponse } from "../models/list-agents-response.js";
import { prepareAgentResponseSchema, type PrepareAgentResponse } from "../models/prepare-agent-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { updateAgentResponseSchema, type UpdateAgentResponse } from "../models/update-agent-response.js";
import type { Servers } from "../servers.js";

export class Agents {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Agent
   *
   * @remarks
   * Amazon Bedrock Agents (now Amazon Bedrock Agents Classic) is no longer open to new customers.
   * For capabilities similar to Bedrock Agents Classic, explore Amazon Bedrock AgentCore. Existing
   * customers can continue to use the service as normal. For more information, see Amazon Bedrock
   * Agents Classic availability change. Creates an agent that orchestrates interactions between
   * foundation models, data sources, software applications, user conversations, and APIs to carry
   * out tasks to help customers. Specify the following fields for security purposes.
   * agentResourceRoleArn – The Amazon Resource Name (ARN) of the role with permissions to invoke
   * API operations on an agent. (Optional) customerEncryptionKeyArn – The Amazon Resource Name
   * (ARN) of a KMS key to encrypt the creation of the agent. (Optional) idleSessionTTLinSeconds –
   * Specify the number of seconds for which the agent should maintain session information. After
   * this time expires, the subsequent InvokeAgent request begins a new session. To enable your
   * agent to retain conversational context across multiple sessions, include a memoryConfiguration
   * object. For more information, see Configure memory. To override the default prompt behavior f
   *
   * @returns Success
   *
   * @throws {@link Agents.CreateAgentError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAgent(
    request: Agents.CreateAgentRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateAgentResponse, Agents.CreateAgentError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/agents/"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => agentsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createAgentResponseSchema },
        errorFactory: Agents.CreateAgentError,
      },
      options,
    );
  }

  /**
   * Delete Agent
   *
   * @remarks
   * Deletes an agent.
   *
   * @returns Success
   *
   * @throws {@link Agents.DeleteAgentError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAgent(
    request: Agents.DeleteAgentRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteAgentResponse, Agents.DeleteAgentError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/agents/{agentId}/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "agentId", value: request.agentId, schema: s.string() }],
        query: [
          {
            name: "skipResourceInUseCheck",
            value: request.skipResourceInUseCheck,
            schema: s.optional(s.boolean()),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteAgentResponseSchema },
        errorFactory: Agents.DeleteAgentError,
      },
      options,
    );
  }

  /**
   * Get Agent
   *
   * @remarks
   * Gets information about an agent.
   *
   * @returns Success
   *
   * @throws {@link Agents.GetAgentError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAgent(
    request: Agents.GetAgentRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAgentResponse, Agents.GetAgentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/agents/{agentId}/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "agentId", value: request.agentId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAgentResponseSchema },
        errorFactory: Agents.GetAgentError,
      },
      options,
    );
  }

  /**
   * Invoke Inline Agent
   *
   * @remarks
   * Invokes an inline Amazon Bedrock agent using the configurations you provide with the request.
   * Specify the following fields for security purposes. (Optional) customerEncryptionKeyArn – The
   * Amazon Resource Name (ARN) of a KMS key to encrypt the creation of the agent. (Optional)
   * idleSessionTTLinSeconds – Specify the number of seconds for which the agent should maintain
   * session information. After this time expires, the subsequent InvokeInlineAgent request begins a
   * new session. To override the default prompt behavior for agent orchestration and to use
   * advanced prompts, include a promptOverrideConfiguration object. For more information, see
   * Advanced prompts. The agent instructions will not be honored if your agent has only one
   * knowledge base, uses default prompts, has no action group, and user input is disabled.
   *
   * @returns Success
   *
   * @throws {@link Agents.InvokeInlineAgentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  invokeInlineAgent(
    request: Agents.InvokeInlineAgentRequest,
    options?: RequestOptions,
  ): ApiPromise<InvokeInlineAgentResponse, Agents.InvokeInlineAgentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/agents/{sessionId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "sessionId", value: request.sessionId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => agentsRequestInvokeInlineAgentSchema)),
        },
      },
      {
        success: { kind: "json", schema: invokeInlineAgentResponseSchema },
        errorFactory: Agents.InvokeInlineAgentError,
      },
      options,
    );
  }

  /**
   * List Agents
   *
   * @remarks
   * Lists the agents belonging to an account and information about each agent.
   *
   * @returns Success
   *
   * @throws {@link Agents.ListAgentsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAgents(
    request: Agents.ListAgentsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListAgentsResponse, Agents.ListAgentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/agents/"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => agentsRequestListAgentsSchema)),
        },
      },
      {
        success: { kind: "json", schema: listAgentsResponseSchema },
        errorFactory: Agents.ListAgentsError,
      },
      options,
    );
  }

  /**
   * Prepare Agent
   *
   * @remarks
   * Creates a DRAFT version of the agent that can be used for internal testing.
   *
   * @returns Success
   *
   * @throws {@link Agents.PrepareAgentError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  prepareAgent(
    request: Agents.PrepareAgentRequest,
    options?: RequestOptions,
  ): ApiPromise<PrepareAgentResponse, Agents.PrepareAgentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/agents/{agentId}/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "agentId", value: request.agentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: prepareAgentResponseSchema },
        errorFactory: Agents.PrepareAgentError,
      },
      options,
    );
  }

  /**
   * Update Agent
   *
   * @remarks
   * Updates the configuration of an agent.
   *
   * @returns Success
   *
   * @throws {@link Agents.UpdateAgentError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAgent(
    request: Agents.UpdateAgentRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateAgentResponse, Agents.UpdateAgentError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/agents/{agentId}/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "agentId", value: request.agentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => agentsRequestUpdateAgentSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAgentResponseSchema },
        errorFactory: Agents.UpdateAgentError,
      },
      options,
    );
  }
}

export namespace Agents {
  export type CreateAgentRequest = {
    body?: AgentsRequest;
  };

  export class CreateAgentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAgentError> = [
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
        kind: "bedrockAgentValidationException",
        decode: { kind: "json", schema: bedrockAgentValidationExceptionSchema },
      },
    ];
  }

  export type DeleteAgentRequest = {
    /** The unique identifier of the agent to delete. */
    agentId: string;
    /**
     * By default, this value is false and deletion is stopped if the resource is in use. If you set
     * it to true, the resource will be deleted even if the resource is in use.
     */
    skipResourceInUseCheck?: boolean;
  };

  export class DeleteAgentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAgentError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "bedrockAgentValidationException",
        decode: { kind: "json", schema: bedrockAgentValidationExceptionSchema },
      },
    ];
  }

  export type GetAgentRequest = {
    /** The unique identifier of the agent. */
    agentId: string;
  };

  export class GetAgentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAgentError> = [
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
        kind: "bedrockAgentValidationException",
        decode: { kind: "json", schema: bedrockAgentValidationExceptionSchema },
      },
    ];
  }

  export type InvokeInlineAgentRequest = {
    /**
     * The unique identifier of the session. Use the same value across requests to continue the same
     * conversation.
     */
    sessionId: string;
    body?: AgentsRequestInvokeInlineAgent;
  };

  export class InvokeInlineAgentError extends ApiError {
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

    static readonly errors: ErrorDecoders<InvokeInlineAgentError> = [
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

  export type ListAgentsRequest = {
    body?: AgentsRequestListAgents;
  };

  export class ListAgentsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAgentsError> = [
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
        kind: "bedrockAgentValidationException",
        decode: { kind: "json", schema: bedrockAgentValidationExceptionSchema },
      },
    ];
  }

  export type PrepareAgentRequest = {
    /** The unique identifier of the agent for which to create a DRAFT version. */
    agentId: string;
  };

  export class PrepareAgentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PrepareAgentError> = [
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
        kind: "bedrockAgentValidationException",
        decode: { kind: "json", schema: bedrockAgentValidationExceptionSchema },
      },
    ];
  }

  export type UpdateAgentRequest = {
    /** The unique identifier of the agent. */
    agentId: string;
    body?: AgentsRequestUpdateAgent;
  };

  export class UpdateAgentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAgentError> = [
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
        kind: "bedrockAgentValidationException",
        decode: { kind: "json", schema: bedrockAgentValidationExceptionSchema },
      },
    ];
  }
}
