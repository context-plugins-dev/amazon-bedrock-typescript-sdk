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
  batchCreateMemoryRecordsOutputSchema,
  type BatchCreateMemoryRecordsOutput,
} from "../models/batch-create-memory-records-output.js";
import {
  batchDeleteMemoryRecordsOutputSchema,
  type BatchDeleteMemoryRecordsOutput,
} from "../models/batch-delete-memory-records-output.js";
import {
  batchUpdateMemoryRecordsOutputSchema,
  type BatchUpdateMemoryRecordsOutput,
} from "../models/batch-update-memory-records-output.js";
import {
  bedrockAgentcoreValidationExceptionSchema,
  type BedrockAgentcoreValidationException,
} from "../models/bedrock-agentcore-validation-exception.js";
import {
  deleteMemoryRecordOutputSchema,
  type DeleteMemoryRecordOutput,
} from "../models/delete-memory-record-output.js";
import {
  getMemoryRecordOutputSchema,
  type GetMemoryRecordOutput,
} from "../models/get-memory-record-output.js";
import {
  invalidInputExceptionSchema,
  type InvalidInputException,
} from "../models/invalid-input-exception.js";
import {
  listMemoryRecordsOutputSchema,
  type ListMemoryRecordsOutput,
} from "../models/list-memory-records-output.js";
import {
  memoriesMemoryRecordsBatchCreateRequestSchema,
  type MemoriesMemoryRecordsBatchCreateRequest,
} from "../models/memories-memory-records-batch-create-request.js";
import {
  memoriesMemoryRecordsBatchDeleteRequestSchema,
  type MemoriesMemoryRecordsBatchDeleteRequest,
} from "../models/memories-memory-records-batch-delete-request.js";
import {
  memoriesMemoryRecordsBatchUpdateRequestSchema,
  type MemoriesMemoryRecordsBatchUpdateRequest,
} from "../models/memories-memory-records-batch-update-request.js";
import {
  memoriesMemoryRecordsRequestSchema,
  type MemoriesMemoryRecordsRequest,
} from "../models/memories-memory-records-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { serviceExceptionSchema, type ServiceException } from "../models/service-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttledExceptionSchema, type ThrottledException } from "../models/throttled-exception.js";
import type { Servers } from "../servers.js";

export class Memoryrecords {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Create Memory Records
   *
   * @remarks
   * Creates multiple memory records in a single batch operation for the specified memory with
   * custom content.
   *
   * @returns Success
   *
   * @throws {@link Memoryrecords.BatchCreateMemoryRecordsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchCreateMemoryRecords(
    request: Memoryrecords.BatchCreateMemoryRecordsRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchCreateMemoryRecordsOutput, Memoryrecords.BatchCreateMemoryRecordsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/memories/{memoryId}/memoryRecords/batchCreate"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "memoryId", value: request.memoryId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => memoriesMemoryRecordsBatchCreateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchCreateMemoryRecordsOutputSchema },
        errorFactory: Memoryrecords.BatchCreateMemoryRecordsError,
      },
      options,
    );
  }

  /**
   * Batch Delete Memory Records
   *
   * @remarks
   * Deletes multiple memory records in a single batch operation from the specified memory.
   *
   * @returns Success
   *
   * @throws {@link Memoryrecords.BatchDeleteMemoryRecordsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchDeleteMemoryRecords(
    request: Memoryrecords.BatchDeleteMemoryRecordsRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchDeleteMemoryRecordsOutput, Memoryrecords.BatchDeleteMemoryRecordsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/memories/{memoryId}/memoryRecords/batchDelete"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "memoryId", value: request.memoryId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => memoriesMemoryRecordsBatchDeleteRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchDeleteMemoryRecordsOutputSchema },
        errorFactory: Memoryrecords.BatchDeleteMemoryRecordsError,
      },
      options,
    );
  }

  /**
   * Batch Update Memory Records
   *
   * @remarks
   * Updates multiple memory records with custom content in a single batch operation within the
   * specified memory.
   *
   * @returns Success
   *
   * @throws {@link Memoryrecords.BatchUpdateMemoryRecordsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchUpdateMemoryRecords(
    request: Memoryrecords.BatchUpdateMemoryRecordsRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchUpdateMemoryRecordsOutput, Memoryrecords.BatchUpdateMemoryRecordsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/memories/{memoryId}/memoryRecords/batchUpdate"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "memoryId", value: request.memoryId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => memoriesMemoryRecordsBatchUpdateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchUpdateMemoryRecordsOutputSchema },
        errorFactory: Memoryrecords.BatchUpdateMemoryRecordsError,
      },
      options,
    );
  }

  /**
   * Delete Memory Record
   *
   * @remarks
   * Deletes a memory record from an AgentCore Memory resource. When you delete a memory record, it
   * is permanently removed. To use this operation, you must have the
   * bedrock-agentcore:DeleteMemoryRecord permission.
   *
   * @returns Success
   *
   * @throws {@link Memoryrecords.DeleteMemoryRecordError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteMemoryRecord(
    request: Memoryrecords.DeleteMemoryRecordRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteMemoryRecordOutput, Memoryrecords.DeleteMemoryRecordError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/memories/{memoryId}/memoryRecords/{memoryRecordId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "memoryId", value: request.memoryId, schema: s.string() },
          { name: "memoryRecordId", value: request.memoryRecordId, schema: s.string() },
        ],
        query: [{ name: "namespace", value: request.namespace, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteMemoryRecordOutputSchema },
        errorFactory: Memoryrecords.DeleteMemoryRecordError,
      },
      options,
    );
  }

  /**
   * Get Memory Record
   *
   * @remarks
   * Retrieves a specific memory record from an AgentCore Memory resource. To use this operation,
   * you must have the bedrock-agentcore:GetMemoryRecord permission.
   *
   * @returns Success
   *
   * @throws {@link Memoryrecords.GetMemoryRecordError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMemoryRecord(
    request: Memoryrecords.GetMemoryRecordRequest,
    options?: RequestOptions,
  ): ApiPromise<GetMemoryRecordOutput, Memoryrecords.GetMemoryRecordError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/memories/{memoryId}/memoryRecord/{memoryRecordId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "memoryId", value: request.memoryId, schema: s.string() },
          { name: "memoryRecordId", value: request.memoryRecordId, schema: s.string() },
        ],
        query: [{ name: "namespace", value: request.namespace, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getMemoryRecordOutputSchema },
        errorFactory: Memoryrecords.GetMemoryRecordError,
      },
      options,
    );
  }

  /**
   * List Memory Records
   *
   * @remarks
   * Lists memory records in an AgentCore Memory resource based on specified criteria. We recommend
   * using pagination to ensure that the operation returns quickly and successfully. To use this
   * operation, you must have the bedrock-agentcore:ListMemoryRecords permission.
   *
   * @returns Success
   *
   * @throws {@link Memoryrecords.ListMemoryRecordsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listMemoryRecords(
    request: Memoryrecords.ListMemoryRecordsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListMemoryRecordsOutput, Memoryrecords.ListMemoryRecordsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/memories/{memoryId}/memoryRecords"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "memoryId", value: request.memoryId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => memoriesMemoryRecordsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listMemoryRecordsOutputSchema },
        errorFactory: Memoryrecords.ListMemoryRecordsError,
      },
      options,
    );
  }
}

export namespace Memoryrecords {
  export type BatchCreateMemoryRecordsRequest = {
    /** The unique ID of the memory resource where records will be created. */
    memoryId: string;
    body?: MemoriesMemoryRecordsBatchCreateRequest;
  };

  export class BatchCreateMemoryRecordsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttledException", ThrottledException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchCreateMemoryRecordsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 500, kind: "serviceException", decode: { kind: "json", schema: serviceExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttledException", decode: { kind: "json", schema: throttledExceptionSchema } },
      {
        on: 400,
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type BatchDeleteMemoryRecordsRequest = {
    /** The unique ID of the memory resource where records will be deleted. */
    memoryId: string;
    body?: MemoriesMemoryRecordsBatchDeleteRequest;
  };

  export class BatchDeleteMemoryRecordsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttledException", ThrottledException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchDeleteMemoryRecordsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 500, kind: "serviceException", decode: { kind: "json", schema: serviceExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttledException", decode: { kind: "json", schema: throttledExceptionSchema } },
      {
        on: 400,
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type BatchUpdateMemoryRecordsRequest = {
    /** The unique ID of the memory resource where records will be updated. */
    memoryId: string;
    body?: MemoriesMemoryRecordsBatchUpdateRequest;
  };

  export class BatchUpdateMemoryRecordsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttledException", ThrottledException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchUpdateMemoryRecordsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 500, kind: "serviceException", decode: { kind: "json", schema: serviceExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttledException", decode: { kind: "json", schema: throttledExceptionSchema } },
      {
        on: 400,
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type DeleteMemoryRecordRequest = {
    /** The identifier of the AgentCore Memory resource from which to delete the memory record. */
    memoryId: string;
    /** The identifier of the memory record to delete. */
    memoryRecordId: string;
    /**
     * The namespace of the memory record to delete. This value is used for IAM condition key
     * authorization.
     */
    namespace?: string;
  };

  export class DeleteMemoryRecordError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"invalidInputException", InvalidInputException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttledException", ThrottledException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMemoryRecordError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidInputException",
        decode: { kind: "json", schema: invalidInputExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 500, kind: "serviceException", decode: { kind: "json", schema: serviceExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttledException", decode: { kind: "json", schema: throttledExceptionSchema } },
    ];
  }

  export type GetMemoryRecordRequest = {
    /** The identifier of the AgentCore Memory resource containing the memory record. */
    memoryId: string;
    /** The identifier of the memory record to retrieve. */
    memoryRecordId: string;
    /**
     * The namespace of the memory record to retrieve. This value is used for IAM condition key
     * authorization.
     */
    namespace?: string;
  };

  export class GetMemoryRecordError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"invalidInputException", InvalidInputException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttledException", ThrottledException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMemoryRecordError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidInputException",
        decode: { kind: "json", schema: invalidInputExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 500, kind: "serviceException", decode: { kind: "json", schema: serviceExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttledException", decode: { kind: "json", schema: throttledExceptionSchema } },
    ];
  }

  export type ListMemoryRecordsRequest = {
    /** The identifier of the AgentCore Memory resource for which to list memory records. */
    memoryId: string;
    body?: MemoriesMemoryRecordsRequest;
  };

  export class ListMemoryRecordsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"invalidInputException", InvalidInputException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttledException", ThrottledException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMemoryRecordsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidInputException",
        decode: { kind: "json", schema: invalidInputExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 500, kind: "serviceException", decode: { kind: "json", schema: serviceExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttledException", decode: { kind: "json", schema: throttledExceptionSchema } },
    ];
  }
}
