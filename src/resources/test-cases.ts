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
  automatedReasoningPoliciesTestCasesRequestUpdateAutomatedReasoningPolicyTestCaseSchema,
  type AutomatedReasoningPoliciesTestCasesRequestUpdateAutomatedReasoningPolicyTestCase,
} from "../models/automated-reasoning-policies-test-cases-request-update-automated-reasoning-policy-test-case.js";
import {
  automatedReasoningPoliciesTestCasesRequestSchema,
  type AutomatedReasoningPoliciesTestCasesRequest,
} from "../models/automated-reasoning-policies-test-cases-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createAutomatedReasoningPolicyTestCaseResponseSchema,
  type CreateAutomatedReasoningPolicyTestCaseResponse,
} from "../models/create-automated-reasoning-policy-test-case-response.js";
import {
  getAutomatedReasoningPolicyTestCaseResponseSchema,
  type GetAutomatedReasoningPolicyTestCaseResponse,
} from "../models/get-automated-reasoning-policy-test-case-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAutomatedReasoningPolicyTestCasesResponseSchema,
  type ListAutomatedReasoningPolicyTestCasesResponse,
} from "../models/list-automated-reasoning-policy-test-cases-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateAutomatedReasoningPolicyTestCaseResponseSchema,
  type UpdateAutomatedReasoningPolicyTestCaseResponse,
} from "../models/update-automated-reasoning-policy-test-case-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class TestCases {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Automated Reasoning Policy Test Case
   *
   * @remarks
   * Creates a test for an Automated Reasoning policy. Tests validate that your policy works as
   * expected by providing sample inputs and expected outcomes. Use tests to verify policy behavior
   * before deploying to production.
   *
   * @returns Success
   *
   * @throws {@link TestCases.CreateAutomatedReasoningPolicyTestCaseError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAutomatedReasoningPolicyTestCase(
    request: TestCases.CreateAutomatedReasoningPolicyTestCaseRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CreateAutomatedReasoningPolicyTestCaseResponse,
    TestCases.CreateAutomatedReasoningPolicyTestCaseError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/automated-reasoning-policies/{policyArn}/test-cases",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "policyArn", value: request.policyArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => automatedReasoningPoliciesTestCasesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createAutomatedReasoningPolicyTestCaseResponseSchema },
        errorFactory: TestCases.CreateAutomatedReasoningPolicyTestCaseError,
      },
      options,
    );
  }

  /**
   * Delete Automated Reasoning Policy Test Case
   *
   * @remarks
   * Deletes an Automated Reasoning policy test. This operation is idempotent; if you delete a test
   * more than once, each call succeeds.
   *
   * @returns Success
   *
   * @throws {@link TestCases.DeleteAutomatedReasoningPolicyTestCaseError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAutomatedReasoningPolicyTestCase(
    request: TestCases.DeleteAutomatedReasoningPolicyTestCaseRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, TestCases.DeleteAutomatedReasoningPolicyTestCaseError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/automated-reasoning-policies/{policyArn}/test-cases/{testCaseId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "policyArn", value: request.policyArn, schema: s.string() },
          { name: "testCaseId", value: request.testCaseId, schema: s.string() },
        ],
        query: [{ name: "updatedAt", value: request.updatedAt, schema: s.dateTime() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: TestCases.DeleteAutomatedReasoningPolicyTestCaseError,
      },
      options,
    );
  }

  /**
   * Get Automated Reasoning Policy Test Case
   *
   * @remarks
   * Retrieves details about a specific Automated Reasoning policy test.
   *
   * @returns Success
   *
   * @throws {@link TestCases.GetAutomatedReasoningPolicyTestCaseError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAutomatedReasoningPolicyTestCase(
    request: TestCases.GetAutomatedReasoningPolicyTestCaseRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetAutomatedReasoningPolicyTestCaseResponse,
    TestCases.GetAutomatedReasoningPolicyTestCaseError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/automated-reasoning-policies/{policyArn}/test-cases/{testCaseId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "policyArn", value: request.policyArn, schema: s.string() },
          { name: "testCaseId", value: request.testCaseId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAutomatedReasoningPolicyTestCaseResponseSchema },
        errorFactory: TestCases.GetAutomatedReasoningPolicyTestCaseError,
      },
      options,
    );
  }

  /**
   * List Automated Reasoning Policy Test Cases
   *
   * @remarks
   * Lists tests for an Automated Reasoning policy. We recommend using pagination to ensure that the
   * operation returns quickly and successfully.
   *
   * @returns Success
   *
   * @throws {@link TestCases.ListAutomatedReasoningPolicyTestCasesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAutomatedReasoningPolicyTestCases(
    request: TestCases.ListAutomatedReasoningPolicyTestCasesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListAutomatedReasoningPolicyTestCasesResponse,
    TestCases.ListAutomatedReasoningPolicyTestCasesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/automated-reasoning-policies/{policyArn}/test-cases",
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
        success: { kind: "json", schema: listAutomatedReasoningPolicyTestCasesResponseSchema },
        errorFactory: TestCases.ListAutomatedReasoningPolicyTestCasesError,
      },
      options,
    );
  }

  /**
   * Update Automated Reasoning Policy Test Case
   *
   * @remarks
   * Updates an existing Automated Reasoning policy test. You can modify the content, query,
   * expected result, and confidence threshold.
   *
   * @returns Success
   *
   * @throws {@link TestCases.UpdateAutomatedReasoningPolicyTestCaseError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAutomatedReasoningPolicyTestCase(
    request: TestCases.UpdateAutomatedReasoningPolicyTestCaseRequest,
    options?: RequestOptions,
  ): ApiPromise<
    UpdateAutomatedReasoningPolicyTestCaseResponse,
    TestCases.UpdateAutomatedReasoningPolicyTestCaseError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/automated-reasoning-policies/{policyArn}/test-cases/{testCaseId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "policyArn", value: request.policyArn, schema: s.string() },
          { name: "testCaseId", value: request.testCaseId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() =>
              automatedReasoningPoliciesTestCasesRequestUpdateAutomatedReasoningPolicyTestCaseSchema,
            ),
          ),
        },
      },
      {
        success: { kind: "json", schema: updateAutomatedReasoningPolicyTestCaseResponseSchema },
        errorFactory: TestCases.UpdateAutomatedReasoningPolicyTestCaseError,
      },
      options,
    );
  }
}

export namespace TestCases {
  export type CreateAutomatedReasoningPolicyTestCaseRequest = {
    /**
     * The Amazon Resource Name (ARN) of the Automated Reasoning policy for which to create the
     * test.
     */
    policyArn: string;
    body?: AutomatedReasoningPoliciesTestCasesRequest;
  };

  export class CreateAutomatedReasoningPolicyTestCaseError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAutomatedReasoningPolicyTestCaseError> = [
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

  export type DeleteAutomatedReasoningPolicyTestCaseRequest = {
    /** The Amazon Resource Name (ARN) of the Automated Reasoning policy that contains the test. */
    policyArn: string;
    /** The unique identifier of the test to delete. */
    testCaseId: string;
    /**
     * The timestamp when the test was last updated. This is used as a concurrency token to prevent
     * conflicting modifications.
     */
    updatedAt: Date;
  };

  export class DeleteAutomatedReasoningPolicyTestCaseError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAutomatedReasoningPolicyTestCaseError> = [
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

  export type GetAutomatedReasoningPolicyTestCaseRequest = {
    /** The Amazon Resource Name (ARN) of the Automated Reasoning policy that contains the test. */
    policyArn: string;
    /** The unique identifier of the test to retrieve. */
    testCaseId: string;
  };

  export class GetAutomatedReasoningPolicyTestCaseError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAutomatedReasoningPolicyTestCaseError> = [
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

  export type ListAutomatedReasoningPolicyTestCasesRequest = {
    /** The Amazon Resource Name (ARN) of the Automated Reasoning policy for which to list tests. */
    policyArn: string;
    /** The pagination token from a previous request to retrieve the next page of results. */
    nextToken?: string;
    /** The maximum number of tests to return in a single call. */
    maxResults?: number;
  };

  export class ListAutomatedReasoningPolicyTestCasesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAutomatedReasoningPolicyTestCasesError> = [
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

  export type UpdateAutomatedReasoningPolicyTestCaseRequest = {
    /** The Amazon Resource Name (ARN) of the Automated Reasoning policy that contains the test. */
    policyArn: string;
    /** The unique identifier of the test to update. */
    testCaseId: string;
    body?: AutomatedReasoningPoliciesTestCasesRequestUpdateAutomatedReasoningPolicyTestCase;
  };

  export class UpdateAutomatedReasoningPolicyTestCaseError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAutomatedReasoningPolicyTestCaseError> = [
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
