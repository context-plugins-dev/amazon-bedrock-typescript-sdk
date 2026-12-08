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
import { createPolicyResponseSchema, type CreatePolicyResponse } from "../models/create-policy-response.js";
import { deletePolicyResponseSchema, type DeletePolicyResponse } from "../models/delete-policy-response.js";
import { getPolicyResponseSchema, type GetPolicyResponse } from "../models/get-policy-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listPoliciesResponseSchema, type ListPoliciesResponse } from "../models/list-policies-response.js";
import {
  policyEnginesPoliciesRequestUpdatePolicySchema,
  type PolicyEnginesPoliciesRequestUpdatePolicy,
} from "../models/policy-engines-policies-request-update-policy.js";
import {
  policyEnginesPoliciesRequestSchema,
  type PolicyEnginesPoliciesRequest,
} from "../models/policy-engines-policies-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { updatePolicyResponseSchema, type UpdatePolicyResponse } from "../models/update-policy-response.js";
import type { Servers } from "../servers.js";

export class Policies {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Policy
   *
   * @remarks
   * Creates a policy within the AgentCore Policy system. Policies provide real-time, deterministic
   * control over agentic interactions with AgentCore Gateway. Using Cedar or Dogwood, you can
   * define fine-grained policies that specify which interactions with Gateway tools are permitted
   * based on input parameters and OAuth claims, ensuring agents operate within defined boundaries
   * and business rules. The policy is validated during creation against the Cedar schema generated
   * from the Gateway's tools' input schemas, which defines the available tools, their parameters,
   * and expected data types. This is an asynchronous operation. Use the GetPolicy operation to poll
   * the status field to track completion. If the new policy is a temporal policy, creating it
   * invalidates the policy engine's active temporal sessions. For more information about temporal
   * policy sessions, see session-based temporal policies. The policy engine returns an HTTP 409
   * ConflictException to in-flight sessions. To resume, you must start a new session with a new
   * session ID.
   *
   * @returns Success
   *
   * @throws {@link Policies.CreatePolicyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPolicy(
    request: Policies.CreatePolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<CreatePolicyResponse, Policies.CreatePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/policy-engines/{policyEngineId}/policies",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "policyEngineId", value: request.policyEngineId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => policyEnginesPoliciesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPolicyResponseSchema },
        errorFactory: Policies.CreatePolicyError,
      },
      options,
    );
  }

  /**
   * Delete Policy
   *
   * @remarks
   * Deletes an existing policy from the AgentCore Policy system. Once deleted, the policy can no
   * longer be used for agent behavior control and all references to it become invalid. This is an
   * asynchronous operation. Use the GetPolicy operation to poll the status field to track
   * completion.
   *
   * @returns Success
   *
   * @throws {@link Policies.DeletePolicyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePolicy(
    request: Policies.DeletePolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<DeletePolicyResponse, Policies.DeletePolicyError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/policy-engines/{policyEngineId}/policies/{policyId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "policyEngineId", value: request.policyEngineId, schema: s.string() },
          { name: "policyId", value: request.policyId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deletePolicyResponseSchema },
        errorFactory: Policies.DeletePolicyError,
      },
      options,
    );
  }

  /**
   * Get Policy
   *
   * @remarks
   * Retrieves detailed information about a specific policy within the AgentCore Policy system. This
   * operation returns the complete policy definition, metadata, and current status, allowing
   * administrators to review and manage policy configurations.
   *
   * @returns Success
   *
   * @throws {@link Policies.GetPolicyError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPolicy(
    request: Policies.GetPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPolicyResponse, Policies.GetPolicyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/policy-engines/{policyEngineId}/policies/{policyId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "policyEngineId", value: request.policyEngineId, schema: s.string() },
          { name: "policyId", value: request.policyId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPolicyResponseSchema },
        errorFactory: Policies.GetPolicyError,
      },
      options,
    );
  }

  /**
   * List Policies
   *
   * @remarks
   * Retrieves a list of policies within the AgentCore Policy engine. This operation supports
   * pagination and filtering to help administrators manage and discover policies across policy
   * engines. Results can be filtered by policy engine or resource associations.
   *
   * @returns Success
   *
   * @throws {@link Policies.ListPoliciesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPolicies(
    request: Policies.ListPoliciesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPoliciesResponse, Policies.ListPoliciesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/policy-engines/{policyEngineId}/policies",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "policyEngineId", value: request.policyEngineId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "targetResourceScope", value: request.targetResourceScope, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPoliciesResponseSchema },
        errorFactory: Policies.ListPoliciesError,
      },
      options,
    );
  }

  /**
   * Update Policy
   *
   * @remarks
   * Updates an existing policy within the AgentCore Policy system. This operation allows
   * modification of the policy description and definition while maintaining the policy's identity.
   * The updated policy is validated against the Cedar schema before being applied. This is an
   * asynchronous operation. Use the GetPolicy operation to poll the status field to track
   * completion. If the updated policy is a temporal policy, the policy engine invalidates all
   * active temporal sessions. If the update adds or removes temporal operators, the policy engine
   * also invalidates active temporal sessions. For more information about temporal policy sessions,
   * see session-based temporal policies. The policy engine returns an HTTP 409 ConflictException to
   * in-flight sessions. To resume, you must start a new session with a new session ID.
   *
   * @returns Success
   *
   * @throws {@link Policies.UpdatePolicyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updatePolicy(
    request: Policies.UpdatePolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdatePolicyResponse, Policies.UpdatePolicyError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/policy-engines/{policyEngineId}/policies/{policyId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "policyEngineId", value: request.policyEngineId, schema: s.string() },
          { name: "policyId", value: request.policyId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => policyEnginesPoliciesRequestUpdatePolicySchema)),
        },
      },
      {
        success: { kind: "json", schema: updatePolicyResponseSchema },
        errorFactory: Policies.UpdatePolicyError,
      },
      options,
    );
  }
}

export namespace Policies {
  export type CreatePolicyRequest = {
    /**
     * The identifier of the policy engine which contains this policy. Policy engines group related
     * policies and provide the execution context for policy evaluation.
     */
    policyEngineId: string;
    body?: PolicyEnginesPoliciesRequest;
  };

  export class CreatePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePolicyError> = [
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

  export type DeletePolicyRequest = {
    /**
     * The identifier of the policy engine that manages the policy to be deleted. This ensures the
     * policy is deleted from the correct policy engine context.
     */
    policyEngineId: string;
    /**
     * The unique identifier of the policy to be deleted. This must be a valid policy ID that exists
     * within the specified policy engine.
     */
    policyId: string;
  };

  export class DeletePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePolicyError> = [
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

  export type GetPolicyRequest = {
    /** The identifier of the policy engine that manages the policy to be retrieved. */
    policyEngineId: string;
    /**
     * The unique identifier of the policy to be retrieved. This must be a valid policy ID that
     * exists within the specified policy engine.
     */
    policyId: string;
  };

  export class GetPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPolicyError> = [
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

  export type ListPoliciesRequest = {
    /** The identifier of the policy engine whose policies to retrieve. */
    policyEngineId: string;
    /**
     * A pagination token returned from a previous ListPolicies call. Use this token to retrieve the
     * next page of results when the response is paginated.
     */
    nextToken?: string;
    /**
     * The maximum number of policies to return in a single response. If not specified, the default
     * is 10 policies per page, with a maximum of 100 per page.
     */
    maxResults?: number;
    /**
     * Optional filter to list policies that apply to a specific resource scope or resource type.
     * This helps narrow down policy results to those relevant for particular Amazon Web Services
     * resources, agent tools, or operational contexts within the policy engine ecosystem.
     */
    targetResourceScope?: string;
  };

  export class ListPoliciesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPoliciesError> = [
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

  export type UpdatePolicyRequest = {
    /**
     * The identifier of the policy engine that manages the policy to be updated. This ensures the
     * policy is updated within the correct policy engine context.
     */
    policyEngineId: string;
    /**
     * The unique identifier of the policy to be updated. This must be a valid policy ID that exists
     * within the specified policy engine.
     */
    policyId: string;
    body?: PolicyEnginesPoliciesRequestUpdatePolicy;
  };

  export class UpdatePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePolicyError> = [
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
}
