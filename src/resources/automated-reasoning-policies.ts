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
  automatedReasoningPoliciesRequestUpdateAutomatedReasoningPolicySchema,
  type AutomatedReasoningPoliciesRequestUpdateAutomatedReasoningPolicy,
} from "../models/automated-reasoning-policies-request-update-automated-reasoning-policy.js";
import {
  automatedReasoningPoliciesRequestSchema,
  type AutomatedReasoningPoliciesRequest,
} from "../models/automated-reasoning-policies-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createAutomatedReasoningPolicyResponseSchema,
  type CreateAutomatedReasoningPolicyResponse,
} from "../models/create-automated-reasoning-policy-response.js";
import {
  getAutomatedReasoningPolicyResponseSchema,
  type GetAutomatedReasoningPolicyResponse,
} from "../models/get-automated-reasoning-policy-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAutomatedReasoningPoliciesResponseSchema,
  type ListAutomatedReasoningPoliciesResponse,
} from "../models/list-automated-reasoning-policies-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateAutomatedReasoningPolicyResponseSchema,
  type UpdateAutomatedReasoningPolicyResponse,
} from "../models/update-automated-reasoning-policy-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class AutomatedReasoningPolicies {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Automated Reasoning Policy
   *
   * @remarks
   * Creates an Automated Reasoning policy for Amazon Bedrock Guardrails. Automated Reasoning
   * policies use mathematical techniques to detect hallucinations, suggest corrections, and
   * highlight unstated assumptions in the responses of your GenAI application. To create a policy,
   * you upload a source document that describes the rules that you're encoding. Automated Reasoning
   * extracts important concepts from the source document that will become variables in the policy
   * and infers policy rules.
   *
   * @returns Success
   *
   * @throws {@link AutomatedReasoningPolicies.CreateAutomatedReasoningPolicyError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAutomatedReasoningPolicy(
    request: AutomatedReasoningPolicies.CreateAutomatedReasoningPolicyRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    CreateAutomatedReasoningPolicyResponse,
    AutomatedReasoningPolicies.CreateAutomatedReasoningPolicyError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/automated-reasoning-policies",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => automatedReasoningPoliciesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createAutomatedReasoningPolicyResponseSchema },
        errorFactory: AutomatedReasoningPolicies.CreateAutomatedReasoningPolicyError,
      },
      options,
    );
  }

  /**
   * Delete Automated Reasoning Policy
   *
   * @remarks
   * Deletes an Automated Reasoning policy or policy version. This operation is idempotent. If you
   * delete a policy more than once, each call succeeds. Deleting a policy removes it permanently
   * and cannot be undone.
   *
   * @returns Success
   *
   * @throws {@link AutomatedReasoningPolicies.DeleteAutomatedReasoningPolicyError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAutomatedReasoningPolicy(
    request: AutomatedReasoningPolicies.DeleteAutomatedReasoningPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, AutomatedReasoningPolicies.DeleteAutomatedReasoningPolicyError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/automated-reasoning-policies/{policyArn}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "policyArn", value: request.policyArn, schema: s.string() }],
        query: [{ name: "force", value: request.force, schema: s.optional(s.boolean()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: AutomatedReasoningPolicies.DeleteAutomatedReasoningPolicyError,
      },
      options,
    );
  }

  /**
   * Get Automated Reasoning Policy
   *
   * @remarks
   * Retrieves details about an Automated Reasoning policy or policy version. Returns information
   * including the policy definition, metadata, and timestamps.
   *
   * @returns Success
   *
   * @throws {@link AutomatedReasoningPolicies.GetAutomatedReasoningPolicyError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAutomatedReasoningPolicy(
    request: AutomatedReasoningPolicies.GetAutomatedReasoningPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetAutomatedReasoningPolicyResponse,
    AutomatedReasoningPolicies.GetAutomatedReasoningPolicyError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/automated-reasoning-policies/{policyArn}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "policyArn", value: request.policyArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAutomatedReasoningPolicyResponseSchema },
        errorFactory: AutomatedReasoningPolicies.GetAutomatedReasoningPolicyError,
      },
      options,
    );
  }

  /**
   * List Automated Reasoning Policies
   *
   * @remarks
   * Lists all Automated Reasoning policies in your account, with optional filtering by policy ARN.
   * This helps you manage and discover existing policies.
   *
   * @returns Success
   *
   * @throws {@link AutomatedReasoningPolicies.ListAutomatedReasoningPoliciesError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAutomatedReasoningPolicies(
    request: AutomatedReasoningPolicies.ListAutomatedReasoningPoliciesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListAutomatedReasoningPoliciesResponse,
    AutomatedReasoningPolicies.ListAutomatedReasoningPoliciesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/automated-reasoning-policies",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "policyArn", value: request.policyArn, schema: s.optional(s.string()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAutomatedReasoningPoliciesResponseSchema },
        errorFactory: AutomatedReasoningPolicies.ListAutomatedReasoningPoliciesError,
      },
      options,
    );
  }

  /**
   * Update Automated Reasoning Policy
   *
   * @remarks
   * Updates an existing Automated Reasoning policy with new rules, variables, or configuration.
   * This creates a new version of the policy while preserving the previous version.
   *
   * @returns Success
   *
   * @throws {@link AutomatedReasoningPolicies.UpdateAutomatedReasoningPolicyError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAutomatedReasoningPolicy(
    request: AutomatedReasoningPolicies.UpdateAutomatedReasoningPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<
    UpdateAutomatedReasoningPolicyResponse,
    AutomatedReasoningPolicies.UpdateAutomatedReasoningPolicyError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/automated-reasoning-policies/{policyArn}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "policyArn", value: request.policyArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => automatedReasoningPoliciesRequestUpdateAutomatedReasoningPolicySchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: updateAutomatedReasoningPolicyResponseSchema },
        errorFactory: AutomatedReasoningPolicies.UpdateAutomatedReasoningPolicyError,
      },
      options,
    );
  }
}

export namespace AutomatedReasoningPolicies {
  export type CreateAutomatedReasoningPolicyRequest = {
    body?: AutomatedReasoningPoliciesRequest;
  };

  export class CreateAutomatedReasoningPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAutomatedReasoningPolicyError> = [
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

  export type DeleteAutomatedReasoningPolicyRequest = {
    /** The Amazon Resource Name (ARN) of the Automated Reasoning policy to delete. */
    policyArn: string;
    /**
     * Specifies whether to force delete the automated reasoning policy even if it has active
     * resources. When false, Amazon Bedrock validates if all artifacts have been deleted (e.g.
     * policy version, test case, test result) for a policy before deletion. When true, Amazon
     * Bedrock will delete the policy and all its artifacts without validation. Default is false.
     */
    force?: boolean;
  };

  export class DeleteAutomatedReasoningPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAutomatedReasoningPolicyError> = [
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

  export type GetAutomatedReasoningPolicyRequest = {
    /**
     * The Amazon Resource Name (ARN) of the Automated Reasoning policy to retrieve. Can be either
     * the unversioned ARN for the draft policy or an ARN for a specific policy version.
     */
    policyArn: string;
  };

  export class GetAutomatedReasoningPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAutomatedReasoningPolicyError> = [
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

  export type ListAutomatedReasoningPoliciesRequest = {
    /**
     * Optional filter to list only the policy versions with the specified Amazon Resource Name
     * (ARN). If not provided, the DRAFT versions for all policies are listed.
     */
    policyArn?: string;
    /** The pagination token from a previous request to retrieve the next page of results. */
    nextToken?: string;
    /** The maximum number of policies to return in a single call. */
    maxResults?: number;
  };

  export class ListAutomatedReasoningPoliciesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAutomatedReasoningPoliciesError> = [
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

  export type UpdateAutomatedReasoningPolicyRequest = {
    /**
     * The Amazon Resource Name (ARN) of the Automated Reasoning policy to update. This must be the
     * ARN of a draft policy.
     */
    policyArn: string;
    body?: AutomatedReasoningPoliciesRequestUpdateAutomatedReasoningPolicy;
  };

  export class UpdateAutomatedReasoningPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAutomatedReasoningPolicyError> = [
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
