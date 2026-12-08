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
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createDataAutomationLibraryResponseSchema,
  type CreateDataAutomationLibraryResponse,
} from "../models/create-data-automation-library-response.js";
import {
  dataAutomationLibrariesRequestListDataAutomationLibrariesSchema,
  type DataAutomationLibrariesRequestListDataAutomationLibraries,
} from "../models/data-automation-libraries-request-list-data-automation-libraries.js";
import {
  dataAutomationLibrariesRequestUpdateDataAutomationLibrarySchema,
  type DataAutomationLibrariesRequestUpdateDataAutomationLibrary,
} from "../models/data-automation-libraries-request-update-data-automation-library.js";
import {
  dataAutomationLibrariesRequestSchema,
  type DataAutomationLibrariesRequest,
} from "../models/data-automation-libraries-request.js";
import {
  deleteDataAutomationLibraryResponseSchema,
  type DeleteDataAutomationLibraryResponse,
} from "../models/delete-data-automation-library-response.js";
import {
  getDataAutomationLibraryResponseSchema,
  type GetDataAutomationLibraryResponse,
} from "../models/get-data-automation-library-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listDataAutomationLibrariesResponseSchema,
  type ListDataAutomationLibrariesResponse,
} from "../models/list-data-automation-libraries-response.js";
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
  updateDataAutomationLibraryResponseSchema,
  type UpdateDataAutomationLibraryResponse,
} from "../models/update-data-automation-library-response.js";
import type { Servers } from "../servers.js";

export class DataAutomationLibraries {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Data Automation Library
   *
   * @remarks
   * Creates an Amazon Bedrock Data Automation Library
   *
   * @returns Success
   *
   * @throws {@link DataAutomationLibraries.CreateDataAutomationLibraryError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDataAutomationLibrary(
    request: DataAutomationLibraries.CreateDataAutomationLibraryRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    CreateDataAutomationLibraryResponse,
    DataAutomationLibraries.CreateDataAutomationLibraryError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockBlueprintsApi("/data-automation-libraries/"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dataAutomationLibrariesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDataAutomationLibraryResponseSchema },
        errorFactory: DataAutomationLibraries.CreateDataAutomationLibraryError,
      },
      options,
    );
  }

  /**
   * Delete Data Automation Library
   *
   * @remarks
   * Deletes an existing Amazon Bedrock Data Automation Library
   *
   * @returns Success
   *
   * @throws {@link DataAutomationLibraries.DeleteDataAutomationLibraryError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDataAutomationLibrary(
    request: DataAutomationLibraries.DeleteDataAutomationLibraryRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DeleteDataAutomationLibraryResponse,
    DataAutomationLibraries.DeleteDataAutomationLibraryError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockBlueprintsApi(
          "/data-automation-libraries/{libraryArn}/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "libraryArn", value: request.libraryArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteDataAutomationLibraryResponseSchema },
        errorFactory: DataAutomationLibraries.DeleteDataAutomationLibraryError,
      },
      options,
    );
  }

  /**
   * Get Data Automation Library
   *
   * @remarks
   * Gets an existing Amazon Bedrock Data Automation Library
   *
   * @returns Success
   *
   * @throws {@link DataAutomationLibraries.GetDataAutomationLibraryError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDataAutomationLibrary(
    request: DataAutomationLibraries.GetDataAutomationLibraryRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDataAutomationLibraryResponse, DataAutomationLibraries.GetDataAutomationLibraryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBlueprintsApi(
          "/data-automation-libraries/{libraryArn}/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "libraryArn", value: request.libraryArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDataAutomationLibraryResponseSchema },
        errorFactory: DataAutomationLibraries.GetDataAutomationLibraryError,
      },
      options,
    );
  }

  /**
   * List Data Automation Libraries
   *
   * @remarks
   * Lists all existing Amazon Bedrock Data Automation Libraries
   *
   * @returns Success
   *
   * @throws {@link DataAutomationLibraries.ListDataAutomationLibrariesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDataAutomationLibraries(
    request: DataAutomationLibraries.ListDataAutomationLibrariesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListDataAutomationLibrariesResponse,
    DataAutomationLibraries.ListDataAutomationLibrariesError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBlueprintsApi("/data-automation-libraries/"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dataAutomationLibrariesRequestListDataAutomationLibrariesSchema)),
        },
      },
      {
        success: { kind: "json", schema: listDataAutomationLibrariesResponseSchema },
        errorFactory: DataAutomationLibraries.ListDataAutomationLibrariesError,
      },
      options,
    );
  }

  /**
   * Update Data Automation Library
   *
   * @remarks
   * Updates an existing Amazon Bedrock Data Automation Library
   *
   * @returns Success
   *
   * @throws {@link DataAutomationLibraries.UpdateDataAutomationLibraryError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDataAutomationLibrary(
    request: DataAutomationLibraries.UpdateDataAutomationLibraryRequest,
    options?: RequestOptions,
  ): ApiPromise<
    UpdateDataAutomationLibraryResponse,
    DataAutomationLibraries.UpdateDataAutomationLibraryError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockBlueprintsApi(
          "/data-automation-libraries/{libraryArn}/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "libraryArn", value: request.libraryArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dataAutomationLibrariesRequestUpdateDataAutomationLibrarySchema)),
        },
      },
      {
        success: { kind: "json", schema: updateDataAutomationLibraryResponseSchema },
        errorFactory: DataAutomationLibraries.UpdateDataAutomationLibraryError,
      },
      options,
    );
  }
}

export namespace DataAutomationLibraries {
  export type CreateDataAutomationLibraryRequest = {
    body?: DataAutomationLibrariesRequest;
  };

  export class CreateDataAutomationLibraryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockDataAutomationValidationException", BedrockDataAutomationValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDataAutomationLibraryError> = [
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

  export type DeleteDataAutomationLibraryRequest = {
    /** ARN generated at the server side when a DataAutomationLibrary is created */
    libraryArn: string;
  };

  export class DeleteDataAutomationLibraryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockDataAutomationValidationException", BedrockDataAutomationValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDataAutomationLibraryError> = [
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

  export type GetDataAutomationLibraryRequest = {
    /** ARN generated at the server side when a DataAutomationLibrary is created */
    libraryArn: string;
  };

  export class GetDataAutomationLibraryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockDataAutomationValidationException", BedrockDataAutomationValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDataAutomationLibraryError> = [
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

  export type ListDataAutomationLibrariesRequest = {
    body?: DataAutomationLibrariesRequestListDataAutomationLibraries;
  };

  export class ListDataAutomationLibrariesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockDataAutomationValidationException", BedrockDataAutomationValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDataAutomationLibrariesError> = [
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
        kind: "bedrockDataAutomationValidationException",
        decode: { kind: "json", schema: bedrockDataAutomationValidationExceptionSchema },
      },
    ];
  }

  export type UpdateDataAutomationLibraryRequest = {
    /** ARN generated at the server side when a DataAutomationLibrary is created */
    libraryArn: string;
    body?: DataAutomationLibrariesRequestUpdateDataAutomationLibrary;
  };

  export class UpdateDataAutomationLibraryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockDataAutomationValidationException", BedrockDataAutomationValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDataAutomationLibraryError> = [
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
