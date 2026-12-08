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
  bedrockAgentValidationExceptionSchema,
  type BedrockAgentValidationException,
} from "../models/bedrock-agent-validation-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { createPromptResponseSchema, type CreatePromptResponse } from "../models/create-prompt-response.js";
import { deletePromptResponseSchema, type DeletePromptResponse } from "../models/delete-prompt-response.js";
import { getPromptResponseSchema, type GetPromptResponse } from "../models/get-prompt-response.js";
import { includedDataSchema, type IncludedData } from "../models/included-data.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listPromptsResponseSchema, type ListPromptsResponse } from "../models/list-prompts-response.js";
import {
  promptsRequestUpdatePromptSchema,
  type PromptsRequestUpdatePrompt,
} from "../models/prompts-request-update-prompt.js";
import { promptsRequestSchema, type PromptsRequest } from "../models/prompts-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { updatePromptResponseSchema, type UpdatePromptResponse } from "../models/update-prompt-response.js";
import type { Servers } from "../servers.js";

export class Prompts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Prompt
   *
   * @remarks
   * Creates a prompt in your prompt library that you can add to a flow. For more information, see
   * Prompt management in Amazon Bedrock, Create a prompt using Prompt management and Prompt flows
   * in Amazon Bedrock in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link Prompts.CreatePromptError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPrompt(
    request: Prompts.CreatePromptRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreatePromptResponse, Prompts.CreatePromptError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/prompts/"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => promptsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createPromptResponseSchema },
        errorFactory: Prompts.CreatePromptError,
      },
      options,
    );
  }

  /**
   * Delete Prompt
   *
   * @remarks
   * Deletes a prompt or a version of it, depending on whether you include the promptVersion field
   * or not. For more information, see Delete prompts from the Prompt management tool and Delete a
   * version of a prompt from the Prompt management tool in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link Prompts.DeletePromptError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePrompt(
    request: Prompts.DeletePromptRequest,
    options?: RequestOptions,
  ): ApiPromise<DeletePromptResponse, Prompts.DeletePromptError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/prompts/{promptIdentifier}/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "promptIdentifier", value: request.promptIdentifier, schema: s.string() }],
        query: [{ name: "promptVersion", value: request.promptVersion, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deletePromptResponseSchema },
        errorFactory: Prompts.DeletePromptError,
      },
      options,
    );
  }

  /**
   * Get Prompt
   *
   * @remarks
   * Retrieves information about the working draft (DRAFT version) of a prompt or a version of it,
   * depending on whether you include the promptVersion field or not. For more information, see View
   * information about prompts using Prompt management and View information about a version of your
   * prompt in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link Prompts.GetPromptError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPrompt(
    request: Prompts.GetPromptRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPromptResponse, Prompts.GetPromptError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/prompts/{promptIdentifier}/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "promptIdentifier", value: request.promptIdentifier, schema: s.string() }],
        query: [
          { name: "promptVersion", value: request.promptVersion, schema: s.optional(s.string()) },
          {
            name: "includedData",
            value: request.includedData,
            schema: s.optional(s.lazy(() => includedDataSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPromptResponseSchema },
        errorFactory: Prompts.GetPromptError,
      },
      options,
    );
  }

  /**
   * List Prompts
   *
   * @remarks
   * Returns either information about the working draft (DRAFT version) of each prompt in an
   * account, or information about of all versions of a prompt, depending on whether you include the
   * promptIdentifier field or not. For more information, see View information about prompts using
   * Prompt management in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link Prompts.ListPromptsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPrompts(
    request: Prompts.ListPromptsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListPromptsResponse, Prompts.ListPromptsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/prompts/"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "promptIdentifier", value: request.promptIdentifier, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPromptsResponseSchema },
        errorFactory: Prompts.ListPromptsError,
      },
      options,
    );
  }

  /**
   * Update Prompt
   *
   * @remarks
   * Modifies a prompt in your prompt library. Include both fields that you want to keep and fields
   * that you want to replace. For more information, see Prompt management in Amazon Bedrock and
   * Edit prompts in your prompt library in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link Prompts.UpdatePromptError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updatePrompt(
    request: Prompts.UpdatePromptRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdatePromptResponse, Prompts.UpdatePromptError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/prompts/{promptIdentifier}/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "promptIdentifier", value: request.promptIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => promptsRequestUpdatePromptSchema)),
        },
      },
      {
        success: { kind: "json", schema: updatePromptResponseSchema },
        errorFactory: Prompts.UpdatePromptError,
      },
      options,
    );
  }
}

export namespace Prompts {
  export type CreatePromptRequest = {
    body?: PromptsRequest;
  };

  export class CreatePromptError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePromptError> = [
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

  export type DeletePromptRequest = {
    /** The unique identifier of the prompt. */
    promptIdentifier: string;
    /** The version of the prompt to delete. To delete the prompt, omit this field. */
    promptVersion?: string;
  };

  export class DeletePromptError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePromptError> = [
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

  export type GetPromptRequest = {
    /** The unique identifier of the prompt. */
    promptIdentifier: string;
    /**
     * The version of the prompt about which you want to retrieve information. Omit this field to
     * return information about the working draft of the prompt.
     */
    promptVersion?: string;
    /**
     * Controls the scope of data returned. Set to METADATA_ONLY to return only resource metadata.
     * Set to ALL_DATA or omit this field to return the full response.
     */
    includedData?: IncludedData;
  };

  export class GetPromptError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPromptError> = [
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

  export type ListPromptsRequest = {
    /**
     * The unique identifier of the prompt for whose versions you want to return information. Omit
     * this field to list information about all prompts in an account.
     */
    promptIdentifier?: string;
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
  };

  export class ListPromptsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPromptsError> = [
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

  export type UpdatePromptRequest = {
    /** The unique identifier of the prompt. */
    promptIdentifier: string;
    body?: PromptsRequestUpdatePrompt;
  };

  export class UpdatePromptError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePromptError> = [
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
