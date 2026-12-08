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
import {
  createRegistryRecordResponseSchema,
  type CreateRegistryRecordResponse,
} from "../models/create-registry-record-response.js";
import {
  descriptorTypeListRegistryRecordsSchema,
  type DescriptorTypeListRegistryRecords,
} from "../models/descriptor-type-list-registry-records.js";
import {
  getRegistryRecordResponseSchema,
  type GetRegistryRecordResponse,
} from "../models/get-registry-record-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listRegistryRecordsResponseSchema,
  type ListRegistryRecordsResponse,
} from "../models/list-registry-records-response.js";
import {
  registriesRecordsRequestUpdateRegistryRecordSchema,
  type RegistriesRecordsRequestUpdateRegistryRecord,
} from "../models/registries-records-request-update-registry-record.js";
import {
  registriesRecordsRequestSchema,
  type RegistriesRecordsRequest,
} from "../models/registries-records-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  statusListRegistryRecordsSchema,
  type StatusListRegistryRecords,
} from "../models/status-list-registry-records.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateRegistryRecordResponseSchema,
  type UpdateRegistryRecordResponse,
} from "../models/update-registry-record-response.js";
import type { Servers } from "../servers.js";

export class Records {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Registry Record
   *
   * @remarks
   * Creates a new registry record within the specified registry. A registry record represents an
   * individual AI resource's metadata in the registry. This could be an MCP server (and associated
   * tools), A2A agent, agent skill, or a custom resource with a custom schema. The record is
   * processed asynchronously and returns HTTP 202 Accepted.
   *
   * @returns Success
   *
   * @throws {@link Records.CreateRegistryRecordError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRegistryRecord(
    request: Records.CreateRegistryRecordRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateRegistryRecordResponse, Records.CreateRegistryRecordError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/registries/{registryId}/records"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "registryId", value: request.registryId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => registriesRecordsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createRegistryRecordResponseSchema },
        errorFactory: Records.CreateRegistryRecordError,
      },
      options,
    );
  }

  /**
   * Delete Registry Record
   *
   * @remarks
   * Deletes a registry record. The record's status transitions to DELETING and the record is
   * removed asynchronously.
   *
   * @returns Success
   *
   * @throws {@link Records.DeleteRegistryRecordError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRegistryRecord(
    request: Records.DeleteRegistryRecordRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Records.DeleteRegistryRecordError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/registries/{registryId}/records/{recordId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "registryId", value: request.registryId, schema: s.string() },
          { name: "recordId", value: request.recordId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Records.DeleteRegistryRecordError,
      },
      options,
    );
  }

  /**
   * Get Registry Record
   *
   * @remarks
   * Retrieves information about a specific registry record.
   *
   * @returns Success
   *
   * @throws {@link Records.GetRegistryRecordError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRegistryRecord(
    request: Records.GetRegistryRecordRequest,
    options?: RequestOptions,
  ): ApiPromise<GetRegistryRecordResponse, Records.GetRegistryRecordError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/registries/{registryId}/records/{recordId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "registryId", value: request.registryId, schema: s.string() },
          { name: "recordId", value: request.recordId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getRegistryRecordResponseSchema },
        errorFactory: Records.GetRegistryRecordError,
      },
      options,
    );
  }

  /**
   * List Registry Records
   *
   * @remarks
   * Lists registry records within a registry. You can optionally filter results using the name,
   * status, and descriptorType parameters. When multiple filters are specified, they are combined
   * using AND logic.
   *
   * @returns Success
   *
   * @throws {@link Records.ListRegistryRecordsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRegistryRecords(
    request: Records.ListRegistryRecordsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListRegistryRecordsResponse, Records.ListRegistryRecordsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/registries/{registryId}/records"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "registryId", value: request.registryId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "name", value: request.name, schema: s.optional(s.string()) },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListRegistryRecordsSchema)),
          },
          {
            name: "descriptorType",
            value: request.descriptorType,
            schema: s.optional(s.lazy(() => descriptorTypeListRegistryRecordsSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listRegistryRecordsResponseSchema },
        errorFactory: Records.ListRegistryRecordsError,
      },
      options,
    );
  }

  /**
   * Update Registry Record
   *
   * @remarks
   * Updates an existing registry record. This operation uses PATCH semantics, so you only need to
   * specify the fields you want to change. The update is processed asynchronously and returns HTTP
   * 202 Accepted.
   *
   * @returns Success
   *
   * @throws {@link Records.UpdateRegistryRecordError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateRegistryRecord(
    request: Records.UpdateRegistryRecordRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateRegistryRecordResponse, Records.UpdateRegistryRecordError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/registries/{registryId}/records/{recordId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "registryId", value: request.registryId, schema: s.string() },
          { name: "recordId", value: request.recordId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => registriesRecordsRequestUpdateRegistryRecordSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateRegistryRecordResponseSchema },
        errorFactory: Records.UpdateRegistryRecordError,
      },
      options,
    );
  }
}

export namespace Records {
  export type CreateRegistryRecordRequest = {
    /**
     * The identifier of the registry where the record will be created. You can specify either the
     * Amazon Resource Name (ARN) or the ID of the registry.
     */
    registryId: string;
    body?: RegistriesRecordsRequest;
  };

  export class CreateRegistryRecordError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRegistryRecordError> = [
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

  export type DeleteRegistryRecordRequest = {
    /**
     * The identifier of the registry containing the record. You can specify either the Amazon
     * Resource Name (ARN) or the ID of the registry.
     */
    registryId: string;
    /**
     * The identifier of the registry record to delete. You can specify either the Amazon Resource
     * Name (ARN) or the ID of the record.
     */
    recordId: string;
  };

  export class DeleteRegistryRecordError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRegistryRecordError> = [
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

  export type GetRegistryRecordRequest = {
    /**
     * The identifier of the registry containing the record. You can specify either the Amazon
     * Resource Name (ARN) or the ID of the registry.
     */
    registryId: string;
    /**
     * The identifier of the registry record to retrieve. You can specify either the Amazon Resource
     * Name (ARN) or the ID of the record.
     */
    recordId: string;
  };

  export class GetRegistryRecordError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRegistryRecordError> = [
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

  export type ListRegistryRecordsRequest = {
    /**
     * The identifier of the registry to list records from. You can specify either the Amazon
     * Resource Name (ARN) or the ID of the registry.
     */
    registryId: string;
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
    /** Filter registry records by name. */
    name?: string;
    /**
     * Filter registry records by their current status. Possible values include CREATING, DRAFT,
     * APPROVED, PENDING_APPROVAL, REJECTED, DEPRECATED, UPDATING, CREATE_FAILED, and UPDATE_FAILED.
     */
    status?: StatusListRegistryRecords;
    /**
     * Filter registry records by their descriptor type. Possible values are MCP, A2A, CUSTOM, and
     * AGENT_SKILLS.
     */
    descriptorType?: DescriptorTypeListRegistryRecords;
  };

  export class ListRegistryRecordsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRegistryRecordsError> = [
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

  export type UpdateRegistryRecordRequest = {
    /**
     * The identifier of the registry containing the record. You can specify either the Amazon
     * Resource Name (ARN) or the ID of the registry.
     */
    registryId: string;
    /**
     * The identifier of the registry record to update. You can specify either the Amazon Resource
     * Name (ARN) or the ID of the record.
     */
    recordId: string;
    body?: RegistriesRecordsRequestUpdateRegistryRecord;
  };

  export class UpdateRegistryRecordError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRegistryRecordError> = [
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
}
