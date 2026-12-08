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
  createInferenceProfileResponseSchema,
  type CreateInferenceProfileResponse,
} from "../models/create-inference-profile-response.js";
import {
  getInferenceProfileResponseSchema,
  type GetInferenceProfileResponse,
} from "../models/get-inference-profile-response.js";
import {
  inferenceProfilesRequestSchema,
  type InferenceProfilesRequest,
} from "../models/inference-profiles-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listInferenceProfilesResponseSchema,
  type ListInferenceProfilesResponse,
} from "../models/list-inference-profiles-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  typeListInferenceProfilesSchema,
  type TypeListInferenceProfiles,
} from "../models/type-list-inference-profiles.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class InferenceProfiles {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Inference Profile
   *
   * @remarks
   * Creates an application inference profile to track metrics and costs when invoking a model. To
   * create an application inference profile for a foundation model in one region, specify the ARN
   * of the model in that region. To create an application inference profile for a foundation model
   * across multiple regions, specify the ARN of the system-defined inference profile that contains
   * the regions that you want to route requests to. For more information, see Increase throughput
   * and resilience with cross-region inference in Amazon Bedrock. in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link InferenceProfiles.CreateInferenceProfileError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createInferenceProfile(
    request: InferenceProfiles.CreateInferenceProfileRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateInferenceProfileResponse, InferenceProfiles.CreateInferenceProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate:
          this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/inference-profiles"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => inferenceProfilesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createInferenceProfileResponseSchema },
        errorFactory: InferenceProfiles.CreateInferenceProfileError,
      },
      options,
    );
  }

  /**
   * Delete Inference Profile
   *
   * @remarks
   * Deletes an application inference profile. For more information, see Increase throughput and
   * resilience with cross-region inference in Amazon Bedrock. in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link InferenceProfiles.DeleteInferenceProfileError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteInferenceProfile(
    request: InferenceProfiles.DeleteInferenceProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, InferenceProfiles.DeleteInferenceProfileError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/inference-profiles/{inferenceProfileIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          {
            name: "inferenceProfileIdentifier",
            value: request.inferenceProfileIdentifier,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: InferenceProfiles.DeleteInferenceProfileError,
      },
      options,
    );
  }

  /**
   * Get Inference Profile
   *
   * @remarks
   * Gets information about an inference profile. For more information, see Increase throughput and
   * resilience with cross-region inference in Amazon Bedrock. in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link InferenceProfiles.GetInferenceProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getInferenceProfile(
    request: InferenceProfiles.GetInferenceProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<GetInferenceProfileResponse, InferenceProfiles.GetInferenceProfileError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/inference-profiles/{inferenceProfileIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          {
            name: "inferenceProfileIdentifier",
            value: request.inferenceProfileIdentifier,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getInferenceProfileResponseSchema },
        errorFactory: InferenceProfiles.GetInferenceProfileError,
      },
      options,
    );
  }

  /**
   * List Inference Profiles
   *
   * @remarks
   * Returns a list of inference profiles that you can use. For more information, see Increase
   * throughput and resilience with cross-region inference in Amazon Bedrock. in the Amazon Bedrock
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link InferenceProfiles.ListInferenceProfilesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listInferenceProfiles(
    request: InferenceProfiles.ListInferenceProfilesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListInferenceProfilesResponse, InferenceProfiles.ListInferenceProfilesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/inference-profiles"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          {
            name: "type",
            value: request.type,
            schema: s.optional(s.lazy(() => typeListInferenceProfilesSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listInferenceProfilesResponseSchema },
        errorFactory: InferenceProfiles.ListInferenceProfilesError,
      },
      options,
    );
  }
}

export namespace InferenceProfiles {
  export type CreateInferenceProfileRequest = {
    body?: InferenceProfilesRequest;
  };

  export class CreateInferenceProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateInferenceProfileError> = [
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

  export type DeleteInferenceProfileRequest = {
    /** The Amazon Resource Name (ARN) or ID of the application inference profile to delete. */
    inferenceProfileIdentifier: string;
  };

  export class DeleteInferenceProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteInferenceProfileError> = [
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

  export type GetInferenceProfileRequest = {
    /** The ID or Amazon Resource Name (ARN) of the inference profile. */
    inferenceProfileIdentifier: string;
  };

  export class GetInferenceProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInferenceProfileError> = [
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

  export type ListInferenceProfilesRequest = {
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
    /**
     * Filters for inference profiles that match the type you specify. SYSTEM_DEFINED – The
     * inference profile is defined by Amazon Bedrock. You can route inference requests across
     * regions with these inference profiles. APPLICATION – The inference profile was created by a
     * user. This type of inference profile can track metrics and costs when invoking the model in
     * it. The inference profile may route requests to one or multiple regions.
     */
    type?: TypeListInferenceProfiles;
  };

  export class ListInferenceProfilesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInferenceProfilesError> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
