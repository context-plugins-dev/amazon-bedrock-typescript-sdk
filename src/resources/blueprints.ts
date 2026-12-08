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
  bedrockDataAutomationValidationExceptionSchema,
  type BedrockDataAutomationValidationException,
} from "../models/bedrock-data-automation-validation-exception.js";
import {
  blueprintsRequestGetBlueprintSchema,
  type BlueprintsRequestGetBlueprint,
} from "../models/blueprints-request-get-blueprint.js";
import {
  blueprintsRequestListBlueprintsSchema,
  type BlueprintsRequestListBlueprints,
} from "../models/blueprints-request-list-blueprints.js";
import {
  blueprintsRequestUpdateBlueprintSchema,
  type BlueprintsRequestUpdateBlueprint,
} from "../models/blueprints-request-update-blueprint.js";
import { blueprintsRequestSchema, type BlueprintsRequest } from "../models/blueprints-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createBlueprintResponseSchema,
  type CreateBlueprintResponse,
} from "../models/create-blueprint-response.js";
import { getBlueprintResponseSchema, type GetBlueprintResponse } from "../models/get-blueprint-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listBlueprintsResponseSchema,
  type ListBlueprintsResponse,
} from "../models/list-blueprints-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateBlueprintResponseSchema,
  type UpdateBlueprintResponse,
} from "../models/update-blueprint-response.js";
import type { Servers } from "../servers.js";

export class Blueprints {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Blueprint
   *
   * @remarks
   * Creates an Amazon Bedrock Data Automation Blueprint
   *
   * @returns Success
   *
   * @throws {@link Blueprints.CreateBlueprintError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createBlueprint(
    request: Blueprints.CreateBlueprintRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateBlueprintResponse, Blueprints.CreateBlueprintError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockBlueprintsApi("/blueprints/"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => blueprintsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createBlueprintResponseSchema },
        errorFactory: Blueprints.CreateBlueprintError,
      },
      options,
    );
  }

  /**
   * Delete Blueprint
   *
   * @remarks
   * Deletes an existing Amazon Bedrock Data Automation Blueprint
   *
   * @returns Success
   *
   * @throws {@link Blueprints.DeleteBlueprintError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteBlueprint(
    request: Blueprints.DeleteBlueprintRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Blueprints.DeleteBlueprintError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockBlueprintsApi("/blueprints/{blueprintArn}/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "blueprintArn", value: request.blueprintArn, schema: s.string() }],
        query: [
          { name: "blueprintVersion", value: request.blueprintVersion, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Blueprints.DeleteBlueprintError,
      },
      options,
    );
  }

  /**
   * Get Blueprint
   *
   * @remarks
   * Gets an existing Amazon Bedrock Data Automation Blueprint
   *
   * @returns Success
   *
   * @throws {@link Blueprints.GetBlueprintError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBlueprint(
    request: Blueprints.GetBlueprintRequest,
    options?: RequestOptions,
  ): ApiPromise<GetBlueprintResponse, Blueprints.GetBlueprintError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBlueprintsApi("/blueprints/{blueprintArn}/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "blueprintArn", value: request.blueprintArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => blueprintsRequestGetBlueprintSchema)),
        },
      },
      {
        success: { kind: "json", schema: getBlueprintResponseSchema },
        errorFactory: Blueprints.GetBlueprintError,
      },
      options,
    );
  }

  /**
   * List Blueprints
   *
   * @remarks
   * Lists all existing Amazon Bedrock Data Automation Blueprints
   *
   * @returns Success
   *
   * @throws {@link Blueprints.ListBlueprintsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listBlueprints(
    request: Blueprints.ListBlueprintsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListBlueprintsResponse, Blueprints.ListBlueprintsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBlueprintsApi("/blueprints/"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => blueprintsRequestListBlueprintsSchema)),
        },
      },
      {
        success: { kind: "json", schema: listBlueprintsResponseSchema },
        errorFactory: Blueprints.ListBlueprintsError,
      },
      options,
    );
  }

  /**
   * Update Blueprint
   *
   * @remarks
   * Updates an existing Amazon Bedrock Data Automation Blueprint
   *
   * @returns Success
   *
   * @throws {@link Blueprints.UpdateBlueprintError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateBlueprint(
    request: Blueprints.UpdateBlueprintRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateBlueprintResponse, Blueprints.UpdateBlueprintError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockBlueprintsApi("/blueprints/{blueprintArn}/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "blueprintArn", value: request.blueprintArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => blueprintsRequestUpdateBlueprintSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateBlueprintResponseSchema },
        errorFactory: Blueprints.UpdateBlueprintError,
      },
      options,
    );
  }
}

export namespace Blueprints {
  export type CreateBlueprintRequest = {
    body?: BlueprintsRequest;
  };

  export class CreateBlueprintError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockDataAutomationValidationException", BedrockDataAutomationValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateBlueprintError> = [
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
        kind: "bedrockDataAutomationValidationException",
        decode: { kind: "json", schema: bedrockDataAutomationValidationExceptionSchema },
      },
    ];
  }

  export type DeleteBlueprintRequest = {
    /** ARN generated at the server side when a Blueprint is created */
    blueprintArn: string;
    /** Optional field to delete a specific Blueprint version */
    blueprintVersion?: string;
  };

  export class DeleteBlueprintError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockDataAutomationValidationException", BedrockDataAutomationValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBlueprintError> = [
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
        kind: "bedrockDataAutomationValidationException",
        decode: { kind: "json", schema: bedrockDataAutomationValidationExceptionSchema },
      },
    ];
  }

  export type GetBlueprintRequest = {
    /** ARN generated at the server side when a Blueprint is created */
    blueprintArn: string;
    body?: BlueprintsRequestGetBlueprint;
  };

  export class GetBlueprintError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockDataAutomationValidationException", BedrockDataAutomationValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBlueprintError> = [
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
        kind: "bedrockDataAutomationValidationException",
        decode: { kind: "json", schema: bedrockDataAutomationValidationExceptionSchema },
      },
    ];
  }

  export type ListBlueprintsRequest = {
    body?: BlueprintsRequestListBlueprints;
  };

  export class ListBlueprintsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockDataAutomationValidationException", BedrockDataAutomationValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBlueprintsError> = [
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
        kind: "bedrockDataAutomationValidationException",
        decode: { kind: "json", schema: bedrockDataAutomationValidationExceptionSchema },
      },
    ];
  }

  export type UpdateBlueprintRequest = {
    /** ARN generated at the server side when a Blueprint is created */
    blueprintArn: string;
    body?: BlueprintsRequestUpdateBlueprint;
  };

  export class UpdateBlueprintError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockDataAutomationValidationException", BedrockDataAutomationValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBlueprintError> = [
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
        kind: "bedrockDataAutomationValidationException",
        decode: { kind: "json", schema: bedrockDataAutomationValidationExceptionSchema },
      },
    ];
  }
}
