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
  createGuardrailResponseSchema,
  type CreateGuardrailResponse,
} from "../models/create-guardrail-response.js";
import {
  createGuardrailVersionResponseSchema,
  type CreateGuardrailVersionResponse,
} from "../models/create-guardrail-version-response.js";
import { getGuardrailResponseSchema, type GetGuardrailResponse } from "../models/get-guardrail-response.js";
import {
  guardrailsRequestCreateGuardrailSchema,
  type GuardrailsRequestCreateGuardrail,
} from "../models/guardrails-request-create-guardrail.js";
import {
  guardrailsRequestUpdateGuardrailSchema,
  type GuardrailsRequestUpdateGuardrail,
} from "../models/guardrails-request-update-guardrail.js";
import { guardrailsRequestSchema, type GuardrailsRequest } from "../models/guardrails-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listGuardrailsResponseSchema,
  type ListGuardrailsResponse,
} from "../models/list-guardrails-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateGuardrailResponseSchema,
  type UpdateGuardrailResponse,
} from "../models/update-guardrail-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Guardrails {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Guardrail
   *
   * @remarks
   * Creates a guardrail to block topics and to implement safeguards for your generative AI
   * applications. You can configure the following policies in a guardrail to avoid undesirable and
   * harmful content, filter out denied topics and words, and remove sensitive information for
   * privacy protection. Content filters - Adjust filter strengths to block input prompts or model
   * responses containing harmful content. Denied topics - Define a set of topics that are
   * undesirable in the context of your application. These topics will be blocked if detected in
   * user queries or model responses. Word filters - Configure filters to block undesirable words,
   * phrases, and profanity. Such words can include offensive terms, competitor names etc. Sensitive
   * information filters - Block or mask sensitive information such as personally identifiable
   * information (PII) or custom regex in user inputs and model responses. In addition to the above
   * policies, you can also configure the messages to be returned to the user if a user input or
   * model response is in violation of the policies defined in the guardrail. For more information,
   * see Amazon Bedrock Guardrails in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link Guardrails.CreateGuardrailError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createGuardrail(
    request: Guardrails.CreateGuardrailRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateGuardrailResponse, Guardrails.CreateGuardrailError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/guardrails"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => guardrailsRequestCreateGuardrailSchema)),
        },
      },
      {
        success: { kind: "json", schema: createGuardrailResponseSchema },
        errorFactory: Guardrails.CreateGuardrailError,
      },
      options,
    );
  }

  /**
   * Create Guardrail Version
   *
   * @remarks
   * Creates a version of the guardrail. Use this API to create a snapshot of the guardrail when you
   * are satisfied with a configuration, or to compare the configuration with another version.
   *
   * @returns Success
   *
   * @throws {@link Guardrails.CreateGuardrailVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createGuardrailVersion(
    request: Guardrails.CreateGuardrailVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateGuardrailVersionResponse, Guardrails.CreateGuardrailVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/guardrails/{guardrailIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "guardrailIdentifier", value: request.guardrailIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => guardrailsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createGuardrailVersionResponseSchema },
        errorFactory: Guardrails.CreateGuardrailVersionError,
      },
      options,
    );
  }

  /**
   * Delete Guardrail
   *
   * @remarks
   * Deletes a guardrail. To delete a guardrail, only specify the ARN of the guardrail in the
   * guardrailIdentifier field. If you delete a guardrail, all of its versions will be deleted. To
   * delete a version of a guardrail, specify the ARN of the guardrail in the guardrailIdentifier
   * field and the version in the guardrailVersion field.
   *
   * @returns Success
   *
   * @throws {@link Guardrails.DeleteGuardrailError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteGuardrail(
    request: Guardrails.DeleteGuardrailRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Guardrails.DeleteGuardrailError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/guardrails/{guardrailIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "guardrailIdentifier", value: request.guardrailIdentifier, schema: s.string() }],
        query: [
          { name: "guardrailVersion", value: request.guardrailVersion, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Guardrails.DeleteGuardrailError,
      },
      options,
    );
  }

  /**
   * Get Guardrail
   *
   * @remarks
   * Gets details about a guardrail. If you don't specify a version, the response returns details
   * for the DRAFT version.
   *
   * @returns Success
   *
   * @throws {@link Guardrails.GetGuardrailError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getGuardrail(
    request: Guardrails.GetGuardrailRequest,
    options?: RequestOptions,
  ): ApiPromise<GetGuardrailResponse, Guardrails.GetGuardrailError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/guardrails/{guardrailIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "guardrailIdentifier", value: request.guardrailIdentifier, schema: s.string() }],
        query: [
          { name: "guardrailVersion", value: request.guardrailVersion, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getGuardrailResponseSchema },
        errorFactory: Guardrails.GetGuardrailError,
      },
      options,
    );
  }

  /**
   * List Guardrails
   *
   * @remarks
   * Lists details about all the guardrails in an account. To list the DRAFT version of all your
   * guardrails, don't specify the guardrailIdentifier field. To list all versions of a guardrail,
   * specify the ARN of the guardrail in the guardrailIdentifier field. You can set the maximum
   * number of results to return in a response in the maxResults field. If there are more results
   * than the number you set, the response returns a nextToken that you can send in another
   * ListGuardrails request to see the next batch of results.
   *
   * @returns Success
   *
   * @throws {@link Guardrails.ListGuardrailsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listGuardrails(
    request: Guardrails.ListGuardrailsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListGuardrailsResponse, Guardrails.ListGuardrailsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/guardrails"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "guardrailIdentifier", value: request.guardrailIdentifier, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listGuardrailsResponseSchema },
        errorFactory: Guardrails.ListGuardrailsError,
      },
      options,
    );
  }

  /**
   * Update Guardrail
   *
   * @remarks
   * Updates a guardrail with the values you specify. Specify a name and optional description.
   * Specify messages for when the guardrail successfully blocks a prompt or a model response in the
   * blockedInputMessaging and blockedOutputsMessaging fields. Specify topics for the guardrail to
   * deny in the topicPolicyConfig object. Each GuardrailTopicConfig object in the topicsConfig list
   * pertains to one topic. Give a name and description so that the guardrail can properly identify
   * the topic. Specify DENY in the type field. (Optional) Provide up to five prompts that you would
   * categorize as belonging to the topic in the examples list. Specify filter strengths for the
   * harmful categories defined in Amazon Bedrock in the contentPolicyConfig object. Each
   * GuardrailContentFilterConfig object in the filtersConfig list pertains to a harmful category.
   * For more information, see Content filters. For more information about the fields in a content
   * filter, see GuardrailContentFilterConfig. Specify the category in the type field. Specify the
   * strength of the filter for prompts in the inputStrength field and for model responses in the
   * strength field of the GuardrailContentFilterConfig. (Optional) For security, incl
   *
   * @returns Success
   *
   * @throws {@link Guardrails.UpdateGuardrailError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateGuardrail(
    request: Guardrails.UpdateGuardrailRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateGuardrailResponse, Guardrails.UpdateGuardrailError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/guardrails/{guardrailIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "guardrailIdentifier", value: request.guardrailIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => guardrailsRequestUpdateGuardrailSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateGuardrailResponseSchema },
        errorFactory: Guardrails.UpdateGuardrailError,
      },
      options,
    );
  }
}

export namespace Guardrails {
  export type CreateGuardrailRequest = {
    body?: GuardrailsRequestCreateGuardrail;
  };

  export class CreateGuardrailError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateGuardrailError> = [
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

  export type CreateGuardrailVersionRequest = {
    /** The unique identifier of the guardrail. This can be an ID or the ARN. */
    guardrailIdentifier: string;
    body?: GuardrailsRequest;
  };

  export class CreateGuardrailVersionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateGuardrailVersionError> = [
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

  export type DeleteGuardrailRequest = {
    /** The unique identifier of the guardrail. This can be an ID or the ARN. */
    guardrailIdentifier: string;
    /** The version of the guardrail. */
    guardrailVersion?: string;
  };

  export class DeleteGuardrailError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteGuardrailError> = [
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

  export type GetGuardrailRequest = {
    /**
     * The unique identifier of the guardrail for which to get details. This can be an ID or the
     * ARN.
     */
    guardrailIdentifier: string;
    /**
     * The version of the guardrail for which to get details. If you don't specify a version, the
     * response returns details for the DRAFT version.
     */
    guardrailVersion?: string;
  };

  export class GetGuardrailError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetGuardrailError> = [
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

  export type ListGuardrailsRequest = {
    /** The unique identifier of the guardrail. This can be an ID or the ARN. */
    guardrailIdentifier?: string;
    /** The maximum number of results to return in the response. */
    maxResults?: number;
    /**
     * If there are more results than were returned in the response, the response returns a
     * nextToken that you can send in another ListGuardrails request to see the next batch of
     * results.
     */
    nextToken?: string;
  };

  export class ListGuardrailsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListGuardrailsError> = [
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

  export type UpdateGuardrailRequest = {
    /** The unique identifier of the guardrail. This can be an ID or the ARN. */
    guardrailIdentifier: string;
    body?: GuardrailsRequestUpdateGuardrail;
  };

  export class UpdateGuardrailError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateGuardrailError> = [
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
