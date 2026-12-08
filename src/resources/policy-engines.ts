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
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createPolicyEngineResponseSchema,
  type CreatePolicyEngineResponse,
} from "../models/create-policy-engine-response.js";
import {
  deletePolicyEngineResponseSchema,
  type DeletePolicyEngineResponse,
} from "../models/delete-policy-engine-response.js";
import {
  getPolicyEngineResponseSchema,
  type GetPolicyEngineResponse,
} from "../models/get-policy-engine-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listPolicyEnginesResponseSchema,
  type ListPolicyEnginesResponse,
} from "../models/list-policy-engines-response.js";
import {
  policyEnginesRequestUpdatePolicyEngineSchema,
  type PolicyEnginesRequestUpdatePolicyEngine,
} from "../models/policy-engines-request-update-policy-engine.js";
import { policyEnginesRequestSchema, type PolicyEnginesRequest } from "../models/policy-engines-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updatePolicyEngineResponseSchema,
  type UpdatePolicyEngineResponse,
} from "../models/update-policy-engine-response.js";
import type { Servers } from "../servers.js";

export class PolicyEngines {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Policy Engine
   *
   * @remarks
   * Creates a new policy engine within the AgentCore Policy system. A policy engine is a collection
   * of policies that evaluates and authorizes agent tool calls. When associated with Gateways (each
   * Gateway can be associated with at most one policy engine, but multiple Gateways can be
   * associated with the same engine), the policy engine intercepts all agent requests and
   * determines whether to allow or deny each action based on the defined policies. This is an
   * asynchronous operation. Use the GetPolicyEngine operation to poll the status field to track
   * completion.
   *
   * @returns Success
   *
   * @throws {@link PolicyEngines.CreatePolicyEngineError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPolicyEngine(
    request: PolicyEngines.CreatePolicyEngineRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreatePolicyEngineResponse, PolicyEngines.CreatePolicyEngineError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/policy-engines"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => policyEnginesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPolicyEngineResponseSchema },
        errorFactory: PolicyEngines.CreatePolicyEngineError,
      },
      options,
    );
  }

  /**
   * Delete Policy Engine
   *
   * @remarks
   * Deletes an existing policy engine from the AgentCore Policy system. The policy engine must not
   * have any associated policies before deletion. Once deleted, the policy engine and all its
   * configurations become unavailable for policy management and evaluation. This is an asynchronous
   * operation. Use the GetPolicyEngine operation to poll the status field to track completion.
   *
   * @returns Success
   *
   * @throws {@link PolicyEngines.DeletePolicyEngineError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePolicyEngine(
    request: PolicyEngines.DeletePolicyEngineRequest,
    options?: RequestOptions,
  ): ApiPromise<DeletePolicyEngineResponse, PolicyEngines.DeletePolicyEngineError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/policy-engines/{policyEngineId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "policyEngineId", value: request.policyEngineId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deletePolicyEngineResponseSchema },
        errorFactory: PolicyEngines.DeletePolicyEngineError,
      },
      options,
    );
  }

  /**
   * Get Policy Engine
   *
   * @remarks
   * Retrieves detailed information about a specific policy engine within the AgentCore Policy
   * system. This operation returns the complete policy engine configuration, metadata, and current
   * status, allowing administrators to review and manage policy engine settings.
   *
   * @returns Success
   *
   * @throws {@link PolicyEngines.GetPolicyEngineError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPolicyEngine(
    request: PolicyEngines.GetPolicyEngineRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPolicyEngineResponse, PolicyEngines.GetPolicyEngineError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/policy-engines/{policyEngineId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "policyEngineId", value: request.policyEngineId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPolicyEngineResponseSchema },
        errorFactory: PolicyEngines.GetPolicyEngineError,
      },
      options,
    );
  }

  /**
   * List Policy Engines
   *
   * @remarks
   * Retrieves a list of policy engines within the AgentCore Policy system. This operation supports
   * pagination to help administrators discover and manage policy engines across their account. Each
   * policy engine serves as a container for related policies.
   *
   * @returns Success
   *
   * @throws {@link PolicyEngines.ListPolicyEnginesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPolicyEngines(
    request: PolicyEngines.ListPolicyEnginesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListPolicyEnginesResponse, PolicyEngines.ListPolicyEnginesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/policy-engines"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPolicyEnginesResponseSchema },
        errorFactory: PolicyEngines.ListPolicyEnginesError,
      },
      options,
    );
  }

  /**
   * Update Policy Engine
   *
   * @remarks
   * Updates an existing policy engine within the AgentCore Policy system. This operation allows
   * modification of the policy engine description while maintaining its identity. This is an
   * asynchronous operation. Use the GetPolicyEngine operation to poll the status field to track
   * completion.
   *
   * @returns Success
   *
   * @throws {@link PolicyEngines.UpdatePolicyEngineError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updatePolicyEngine(
    request: PolicyEngines.UpdatePolicyEngineRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdatePolicyEngineResponse, PolicyEngines.UpdatePolicyEngineError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/policy-engines/{policyEngineId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "policyEngineId", value: request.policyEngineId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => policyEnginesRequestUpdatePolicyEngineSchema)),
        },
      },
      {
        success: { kind: "json", schema: updatePolicyEngineResponseSchema },
        errorFactory: PolicyEngines.UpdatePolicyEngineError,
      },
      options,
    );
  }
}

export namespace PolicyEngines {
  export type CreatePolicyEngineRequest = {
    body?: PolicyEnginesRequest;
  };

  export class CreatePolicyEngineError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePolicyEngineError> = [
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

  export type DeletePolicyEngineRequest = {
    /**
     * The unique identifier of the policy engine to be deleted. This must be a valid policy engine
     * ID that exists within the account.
     */
    policyEngineId: string;
  };

  export class DeletePolicyEngineError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePolicyEngineError> = [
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
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type GetPolicyEngineRequest = {
    /**
     * The unique identifier of the policy engine to be retrieved. This must be a valid policy
     * engine ID that exists within the account.
     */
    policyEngineId: string;
  };

  export class GetPolicyEngineError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPolicyEngineError> = [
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
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type ListPolicyEnginesRequest = {
    /**
     * A pagination token returned from a previous ListPolicyEngines call. Use this token to
     * retrieve the next page of results when the response is paginated.
     */
    nextToken?: string;
    /**
     * The maximum number of policy engines to return in a single response. If not specified, the
     * default is 10 policy engines per page, with a maximum of 100 per page.
     */
    maxResults?: number;
  };

  export class ListPolicyEnginesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPolicyEnginesError> = [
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

  export type UpdatePolicyEngineRequest = {
    /** The unique identifier of the policy engine to be updated. */
    policyEngineId: string;
    body?: PolicyEnginesRequestUpdatePolicyEngine;
  };

  export class UpdatePolicyEngineError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePolicyEngineError> = [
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
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }
}
