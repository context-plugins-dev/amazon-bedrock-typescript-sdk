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
  getAutomatedReasoningPolicyBuildWorkflowResponseSchema,
  type GetAutomatedReasoningPolicyBuildWorkflowResponse,
} from "../models/get-automated-reasoning-policy-build-workflow-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAutomatedReasoningPolicyBuildWorkflowsResponseSchema,
  type ListAutomatedReasoningPolicyBuildWorkflowsResponse,
} from "../models/list-automated-reasoning-policy-build-workflows-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class BuildWorkflows {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Automated Reasoning Policy Build Workflow
   *
   * @remarks
   * Deletes an Automated Reasoning policy build workflow and its associated artifacts. This
   * permanently removes the workflow history and any generated assets.
   *
   * @returns Success
   *
   * @throws {@link BuildWorkflows.DeleteAutomatedReasoningPolicyBuildWorkflowError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAutomatedReasoningPolicyBuildWorkflow(
    request: BuildWorkflows.DeleteAutomatedReasoningPolicyBuildWorkflowRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, BuildWorkflows.DeleteAutomatedReasoningPolicyBuildWorkflowError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/automated-reasoning-policies/{policyArn}/build-workflows/{buildWorkflowId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "policyArn", value: request.policyArn, schema: s.string() },
          { name: "buildWorkflowId", value: request.buildWorkflowId, schema: s.string() },
        ],
        query: [{ name: "updatedAt", value: request.updatedAt, schema: s.dateTime() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: BuildWorkflows.DeleteAutomatedReasoningPolicyBuildWorkflowError,
      },
      options,
    );
  }

  /**
   * Get Automated Reasoning Policy Build Workflow
   *
   * @remarks
   * Retrieves detailed information about an Automated Reasoning policy build workflow, including
   * its status, configuration, and metadata.
   *
   * @returns Success
   *
   * @throws {@link BuildWorkflows.GetAutomatedReasoningPolicyBuildWorkflowError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAutomatedReasoningPolicyBuildWorkflow(
    request: BuildWorkflows.GetAutomatedReasoningPolicyBuildWorkflowRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetAutomatedReasoningPolicyBuildWorkflowResponse,
    BuildWorkflows.GetAutomatedReasoningPolicyBuildWorkflowError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/automated-reasoning-policies/{policyArn}/build-workflows/{buildWorkflowId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "policyArn", value: request.policyArn, schema: s.string() },
          { name: "buildWorkflowId", value: request.buildWorkflowId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAutomatedReasoningPolicyBuildWorkflowResponseSchema },
        errorFactory: BuildWorkflows.GetAutomatedReasoningPolicyBuildWorkflowError,
      },
      options,
    );
  }

  /**
   * List Automated Reasoning Policy Build Workflows
   *
   * @remarks
   * Lists all build workflows for an Automated Reasoning policy, showing the history of policy
   * creation and modification attempts.
   *
   * @returns Success
   *
   * @throws {@link BuildWorkflows.ListAutomatedReasoningPolicyBuildWorkflowsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAutomatedReasoningPolicyBuildWorkflows(
    request: BuildWorkflows.ListAutomatedReasoningPolicyBuildWorkflowsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListAutomatedReasoningPolicyBuildWorkflowsResponse,
    BuildWorkflows.ListAutomatedReasoningPolicyBuildWorkflowsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/automated-reasoning-policies/{policyArn}/build-workflows",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "policyArn", value: request.policyArn, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAutomatedReasoningPolicyBuildWorkflowsResponseSchema },
        errorFactory: BuildWorkflows.ListAutomatedReasoningPolicyBuildWorkflowsError,
      },
      options,
    );
  }
}

export namespace BuildWorkflows {
  export type DeleteAutomatedReasoningPolicyBuildWorkflowRequest = {
    /**
     * The Amazon Resource Name (ARN) of the Automated Reasoning policy whose build workflow you
     * want to delete.
     */
    policyArn: string;
    /** The unique identifier of the build workflow to delete. */
    buildWorkflowId: string;
    /**
     * The timestamp when the build workflow was last updated. This is used for optimistic
     * concurrency control to prevent accidental deletion of workflows that have been modified.
     */
    updatedAt: Date;
  };

  export class DeleteAutomatedReasoningPolicyBuildWorkflowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAutomatedReasoningPolicyBuildWorkflowError> = [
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

  export type GetAutomatedReasoningPolicyBuildWorkflowRequest = {
    /**
     * The Amazon Resource Name (ARN) of the Automated Reasoning policy whose build workflow you
     * want to retrieve.
     */
    policyArn: string;
    /** The unique identifier of the build workflow to retrieve. */
    buildWorkflowId: string;
  };

  export class GetAutomatedReasoningPolicyBuildWorkflowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAutomatedReasoningPolicyBuildWorkflowError> = [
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

  export type ListAutomatedReasoningPolicyBuildWorkflowsRequest = {
    /**
     * The Amazon Resource Name (ARN) of the Automated Reasoning policy whose build workflows you
     * want to list.
     */
    policyArn: string;
    /**
     * A pagination token from a previous request to continue listing build workflows from where the
     * previous request left off.
     */
    nextToken?: string;
    /**
     * The maximum number of build workflows to return in a single response. Valid range is 1-100.
     */
    maxResults?: number;
  };

  export class ListAutomatedReasoningPolicyBuildWorkflowsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAutomatedReasoningPolicyBuildWorkflowsError> = [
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
}
