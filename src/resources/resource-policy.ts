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
  bedrockAgentDeleteResourcePolicyResponseSchema,
  type BedrockAgentDeleteResourcePolicyResponse,
} from "../models/bedrock-agent-delete-resource-policy-response.js";
import {
  bedrockAgentGetResourcePolicyResponseSchema,
  type BedrockAgentGetResourcePolicyResponse,
} from "../models/bedrock-agent-get-resource-policy-response.js";
import {
  bedrockAgentPutResourcePolicyResponseSchema,
  type BedrockAgentPutResourcePolicyResponse,
} from "../models/bedrock-agent-put-resource-policy-response.js";
import {
  bedrockAgentValidationExceptionSchema,
  type BedrockAgentValidationException,
} from "../models/bedrock-agent-validation-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  getResourcePolicyResponseSchema,
  type GetResourcePolicyResponse,
} from "../models/get-resource-policy-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  putResourcePolicyResponseSchema,
  type PutResourcePolicyResponse,
} from "../models/put-resource-policy-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  resourcePolicyRequestSchema,
  type ResourcePolicyRequest,
} from "../models/resource-policy-request.js";
import {
  resourcepolicyRequestPutResourcePolicySchema,
  type ResourcepolicyRequestPutResourcePolicy,
} from "../models/resourcepolicy-request-put-resource-policy.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class ResourcePolicy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Resource Policy
   *
   * @remarks
   * Deletes a previously created Bedrock resource policy.
   *
   * @returns Success
   *
   * @throws {@link ResourcePolicy.DeleteResourcePolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteResourcePolicy(
    request: ResourcePolicy.DeleteResourcePolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ResourcePolicy.DeleteResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/resource-policy/{resourceArn}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ResourcePolicy.DeleteResourcePolicyError,
      },
      options,
    );
  }

  /**
   * Delete Resource Policy
   *
   * @remarks
   * Removes the resource policy associated with a knowledge base. After deletion, other AWS
   * accounts can no longer access the knowledge base using cross-account permissions.
   *
   * @returns Success
   *
   * @throws {@link ResourcePolicy.DeleteResourcePolicyAmazonBedrockResourcePolicyApiError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteResourcePolicyAmazonBedrockResourcePolicyApi(
    request: ResourcePolicy.DeleteResourcePolicyAmazonBedrockResourcePolicyApiRequest,
    options?: RequestOptions,
  ): ApiPromise<
    BedrockAgentDeleteResourcePolicyResponse,
    ResourcePolicy.DeleteResourcePolicyAmazonBedrockResourcePolicyApiError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/resourcepolicy/{resourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [
          { name: "expectedRevisionId", value: request.expectedRevisionId, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: bedrockAgentDeleteResourcePolicyResponseSchema },
        errorFactory: ResourcePolicy.DeleteResourcePolicyAmazonBedrockResourcePolicyApiError,
      },
      options,
    );
  }

  /**
   * Get Resource Policy
   *
   * @remarks
   * Gets the resource policy document for a Bedrock resource
   *
   * @returns Success
   *
   * @throws {@link ResourcePolicy.GetResourcePolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getResourcePolicy(
    request: ResourcePolicy.GetResourcePolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<GetResourcePolicyResponse, ResourcePolicy.GetResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/resource-policy/{resourceArn}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getResourcePolicyResponseSchema },
        errorFactory: ResourcePolicy.GetResourcePolicyError,
      },
      options,
    );
  }

  /**
   * Get Resource Policy
   *
   * @remarks
   * Retrieves the resource policy associated with a knowledge base.
   *
   * @returns Success
   *
   * @throws {@link ResourcePolicy.GetResourcePolicy1Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getResourcePolicy1(
    request: ResourcePolicy.GetResourcePolicy1Request,
    options?: RequestOptions,
  ): ApiPromise<BedrockAgentGetResourcePolicyResponse, ResourcePolicy.GetResourcePolicy1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/resourcepolicy/{resourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: bedrockAgentGetResourcePolicyResponseSchema },
        errorFactory: ResourcePolicy.GetResourcePolicy1Error,
      },
      options,
    );
  }

  /**
   * Put Resource Policy
   *
   * @remarks
   * Adds a resource policy for a Bedrock resource.
   *
   * @returns Success
   *
   * @throws {@link ResourcePolicy.PutResourcePolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putResourcePolicy(
    request: ResourcePolicy.PutResourcePolicyRequest = {},
    options?: RequestOptions,
  ): ApiPromise<PutResourcePolicyResponse, ResourcePolicy.PutResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/resource-policy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => resourcePolicyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putResourcePolicyResponseSchema },
        errorFactory: ResourcePolicy.PutResourcePolicyError,
      },
      options,
    );
  }

  /**
   * Put Resource Policy
   *
   * @remarks
   * Associates a resource policy with a knowledge base. A resource policy allows other AWS accounts
   * to access the knowledge base. For more information, see Cross-account access for knowledge
   * bases.
   *
   * @returns Success
   *
   * @throws {@link ResourcePolicy.PutResourcePolicyAmazonBedrockResourcePolicyApiError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putResourcePolicyAmazonBedrockResourcePolicyApi(
    request: ResourcePolicy.PutResourcePolicyAmazonBedrockResourcePolicyApiRequest,
    options?: RequestOptions,
  ): ApiPromise<
    BedrockAgentPutResourcePolicyResponse,
    ResourcePolicy.PutResourcePolicyAmazonBedrockResourcePolicyApiError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/resourcepolicy/{resourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => resourcepolicyRequestPutResourcePolicySchema)),
        },
      },
      {
        success: { kind: "json", schema: bedrockAgentPutResourcePolicyResponseSchema },
        errorFactory: ResourcePolicy.PutResourcePolicyAmazonBedrockResourcePolicyApiError,
      },
      options,
    );
  }
}

export namespace ResourcePolicy {
  export type DeleteResourcePolicyRequest = {
    /** The ARN of the Bedrock resource to which this resource policy applies. */
    resourceArn: string;
  };

  export class DeleteResourcePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteResourcePolicyError> = [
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

  export type DeleteResourcePolicyAmazonBedrockResourcePolicyApiRequest = {
    /** The Amazon Resource Name (ARN) of the knowledge base to remove the resource policy from. */
    resourceArn: string;
    /**
     * The expected revision identifier of the resource policy. Use this to prevent conflicts when
     * multiple users update the same policy concurrently.
     */
    expectedRevisionId?: string;
  };

  export class DeleteResourcePolicyAmazonBedrockResourcePolicyApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteResourcePolicyAmazonBedrockResourcePolicyApiError> = [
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

  export type GetResourcePolicyRequest = {
    /** The ARN of the Bedrock resource to which this resource policy applies. */
    resourceArn: string;
  };

  export class GetResourcePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetResourcePolicyError> = [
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

  export type GetResourcePolicy1Request = {
    /** The Amazon Resource Name (ARN) of the knowledge base to retrieve the resource policy for. */
    resourceArn: string;
  };

  export class GetResourcePolicy1Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetResourcePolicy1Error> = [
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

  export type PutResourcePolicyRequest = {
    body?: ResourcePolicyRequest;
  };

  export class PutResourcePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutResourcePolicyError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type PutResourcePolicyAmazonBedrockResourcePolicyApiRequest = {
    /** The Amazon Resource Name (ARN) of the knowledge base to attach the resource policy to. */
    resourceArn: string;
    body?: ResourcepolicyRequestPutResourcePolicy;
  };

  export class PutResourcePolicyAmazonBedrockResourcePolicyApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutResourcePolicyAmazonBedrockResourcePolicyApiError> = [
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
}
