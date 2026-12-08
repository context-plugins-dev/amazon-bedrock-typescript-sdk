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
import {
  createRetrievalInstructionResponseSchema,
  type CreateRetrievalInstructionResponse,
} from "../models/create-retrieval-instruction-response.js";
import {
  deleteRetrievalInstructionResponseSchema,
  type DeleteRetrievalInstructionResponse,
} from "../models/delete-retrieval-instruction-response.js";
import {
  getRetrievalInstructionResponseSchema,
  type GetRetrievalInstructionResponse,
} from "../models/get-retrieval-instruction-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listRetrievalInstructionsResponseSchema,
  type ListRetrievalInstructionsResponse,
} from "../models/list-retrieval-instructions-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  retrievalinstructionsRequestUpdateRetrievalInstructionSchema,
  type RetrievalinstructionsRequestUpdateRetrievalInstruction,
} from "../models/retrievalinstructions-request-update-retrieval-instruction.js";
import {
  retrievalinstructionsRequestSchema,
  type RetrievalinstructionsRequest,
} from "../models/retrievalinstructions-request.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  statusListRetrievalInstructionsSchema,
  type StatusListRetrievalInstructions,
} from "../models/status-list-retrieval-instructions.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateRetrievalInstructionResponseSchema,
  type UpdateRetrievalInstructionResponse,
} from "../models/update-retrieval-instruction-response.js";
import type { Servers } from "../servers.js";

export class Retrievalinstructions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Retrieval Instruction
   *
   * @remarks
   * Creates a new retrieval instruction. The retrieval instruction is usable once its status
   * becomes ACTIVE. Use GetRetrievalInstruction to check whether it is ready.
   *
   * @returns Success
   *
   * @throws {@link Retrievalinstructions.CreateRetrievalInstructionError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRetrievalInstruction(
    request: Retrievalinstructions.CreateRetrievalInstructionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateRetrievalInstructionResponse, Retrievalinstructions.CreateRetrievalInstructionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/retrievalinstructions/"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => retrievalinstructionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createRetrievalInstructionResponseSchema },
        errorFactory: Retrievalinstructions.CreateRetrievalInstructionError,
      },
      options,
    );
  }

  /**
   * Delete Retrieval Instruction
   *
   * @remarks
   * Deletes a retrieval instruction or a single version of it. Omit retrievalInstructionVersion to
   * delete the retrieval instruction itself; the service rejects that request with
   * ConflictException while the retrieval instruction has versions or while lastTransitionStatus is
   * CREATING or UPDATING. Specify retrievalInstructionVersion to delete only that version; the
   * retrieval instruction and its other versions are unaffected.
   *
   * @returns Success
   *
   * @throws {@link Retrievalinstructions.DeleteRetrievalInstructionError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRetrievalInstruction(
    request: Retrievalinstructions.DeleteRetrievalInstructionRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteRetrievalInstructionResponse, Retrievalinstructions.DeleteRetrievalInstructionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/retrievalinstructions/{retrievalInstructionId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "retrievalInstructionId", value: request.retrievalInstructionId, schema: s.string() },
        ],
        query: [
          {
            name: "retrievalInstructionVersion",
            value: request.retrievalInstructionVersion,
            schema: s.optional(s.string()),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteRetrievalInstructionResponseSchema },
        errorFactory: Retrievalinstructions.DeleteRetrievalInstructionError,
      },
      options,
    );
  }

  /**
   * Get Retrieval Instruction
   *
   * @remarks
   * Gets a retrieval instruction. Also used to poll the terminal reporting of an asynchronous
   * create or update.
   *
   * @returns Success
   *
   * @throws {@link Retrievalinstructions.GetRetrievalInstructionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRetrievalInstruction(
    request: Retrievalinstructions.GetRetrievalInstructionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetRetrievalInstructionResponse, Retrievalinstructions.GetRetrievalInstructionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/retrievalinstructions/{retrievalInstructionId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "retrievalInstructionId", value: request.retrievalInstructionId, schema: s.string() },
        ],
        query: [
          {
            name: "retrievalInstructionVersion",
            value: request.retrievalInstructionVersion,
            schema: s.optional(s.string()),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getRetrievalInstructionResponseSchema },
        errorFactory: Retrievalinstructions.GetRetrievalInstructionError,
      },
      options,
    );
  }

  /**
   * List Retrieval Instructions
   *
   * @remarks
   * Lists the retrieval instructions in the caller's account. Results are paginated. Use the
   * nextToken parameter to retrieve additional results.
   *
   * @returns Success
   *
   * @throws {@link Retrievalinstructions.ListRetrievalInstructionsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRetrievalInstructions(
    request: Retrievalinstructions.ListRetrievalInstructionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListRetrievalInstructionsResponse, Retrievalinstructions.ListRetrievalInstructionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/retrievalinstructions/"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListRetrievalInstructionsSchema)),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listRetrievalInstructionsResponseSchema },
        errorFactory: Retrievalinstructions.ListRetrievalInstructionsError,
      },
      options,
    );
  }

  /**
   * Update Retrieval Instruction
   *
   * @remarks
   * Updates the content of a retrieval instruction. The update is processed asynchronously; the
   * stored content is a candidate until content review passes, and the served content does not
   * change while the update is in flight. The service rejects the request with ConflictException
   * while lastTransitionStatus is CREATING or UPDATING.
   *
   * @returns Success
   *
   * @throws {@link Retrievalinstructions.UpdateRetrievalInstructionError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateRetrievalInstruction(
    request: Retrievalinstructions.UpdateRetrievalInstructionRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateRetrievalInstructionResponse, Retrievalinstructions.UpdateRetrievalInstructionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/retrievalinstructions/{retrievalInstructionId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "retrievalInstructionId", value: request.retrievalInstructionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => retrievalinstructionsRequestUpdateRetrievalInstructionSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateRetrievalInstructionResponseSchema },
        errorFactory: Retrievalinstructions.UpdateRetrievalInstructionError,
      },
      options,
    );
  }
}

export namespace Retrievalinstructions {
  export type CreateRetrievalInstructionRequest = {
    body?: RetrievalinstructionsRequest;
  };

  export class CreateRetrievalInstructionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRetrievalInstructionError> = [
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

  export type DeleteRetrievalInstructionRequest = {
    /** The identifier of the retrieval instruction to delete. */
    retrievalInstructionId: string;
    /**
     * The version to delete. Omit this field to delete the retrieval instruction itself, which you
     * can do only when it has no versions; while any version exists the service rejects the request
     * with ConflictException. You cannot delete DRAFT on its own; deleting the retrieval
     * instruction removes it.
     */
    retrievalInstructionVersion?: string;
  };

  export class DeleteRetrievalInstructionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRetrievalInstructionError> = [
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

  export type GetRetrievalInstructionRequest = {
    /** The identifier of the retrieval instruction to get. */
    retrievalInstructionId: string;
    /**
     * The version to return: a version number, or DRAFT for the retrieval instruction's current
     * reviewed content. When omitted, DRAFT is used. This default is permanent: omitting
     * retrievalInstructionVersion will never resolve to a numbered version.
     */
    retrievalInstructionVersion?: string;
  };

  export class GetRetrievalInstructionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRetrievalInstructionError> = [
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

  export type ListRetrievalInstructionsRequest = {
    /** Return only instructions with this availability status. */
    status?: StatusListRetrievalInstructions;
    /**
     * The maximum number of results to return in a single page. The effective upper bound is
     * enforced service-side.
     */
    maxResults?: number;
    /** The pagination token from a previous ListRetrievalInstructions response. */
    nextToken?: string;
  };

  export class ListRetrievalInstructionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRetrievalInstructionsError> = [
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

  export type UpdateRetrievalInstructionRequest = {
    /** The identifier of the retrieval instruction to update. */
    retrievalInstructionId: string;
    body?: RetrievalinstructionsRequestUpdateRetrievalInstruction;
  };

  export class UpdateRetrievalInstructionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRetrievalInstructionError> = [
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
