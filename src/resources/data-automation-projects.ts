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
  createDataAutomationProjectResponseSchema,
  type CreateDataAutomationProjectResponse,
} from "../models/create-data-automation-project-response.js";
import {
  dataAutomationProjectsRequestGetDataAutomationProjectSchema,
  type DataAutomationProjectsRequestGetDataAutomationProject,
} from "../models/data-automation-projects-request-get-data-automation-project.js";
import {
  dataAutomationProjectsRequestListDataAutomationProjectsSchema,
  type DataAutomationProjectsRequestListDataAutomationProjects,
} from "../models/data-automation-projects-request-list-data-automation-projects.js";
import {
  dataAutomationProjectsRequestUpdateDataAutomationProjectSchema,
  type DataAutomationProjectsRequestUpdateDataAutomationProject,
} from "../models/data-automation-projects-request-update-data-automation-project.js";
import {
  dataAutomationProjectsRequestSchema,
  type DataAutomationProjectsRequest,
} from "../models/data-automation-projects-request.js";
import {
  deleteDataAutomationProjectResponseSchema,
  type DeleteDataAutomationProjectResponse,
} from "../models/delete-data-automation-project-response.js";
import {
  getDataAutomationProjectResponseSchema,
  type GetDataAutomationProjectResponse,
} from "../models/get-data-automation-project-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listDataAutomationProjectsResponseSchema,
  type ListDataAutomationProjectsResponse,
} from "../models/list-data-automation-projects-response.js";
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
  updateDataAutomationProjectResponseSchema,
  type UpdateDataAutomationProjectResponse,
} from "../models/update-data-automation-project-response.js";
import type { Servers } from "../servers.js";

export class DataAutomationProjects {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Data Automation Project
   *
   * @remarks
   * Creates an Amazon Bedrock Data Automation Project
   *
   * @returns Success
   *
   * @throws {@link DataAutomationProjects.CreateDataAutomationProjectError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDataAutomationProject(
    request: DataAutomationProjects.CreateDataAutomationProjectRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    CreateDataAutomationProjectResponse,
    DataAutomationProjects.CreateDataAutomationProjectError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockBlueprintsApi("/data-automation-projects/"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dataAutomationProjectsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDataAutomationProjectResponseSchema },
        errorFactory: DataAutomationProjects.CreateDataAutomationProjectError,
      },
      options,
    );
  }

  /**
   * Delete Data Automation Project
   *
   * @remarks
   * Deletes an existing Amazon Bedrock Data Automation Project
   *
   * @returns Success
   *
   * @throws {@link DataAutomationProjects.DeleteDataAutomationProjectError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDataAutomationProject(
    request: DataAutomationProjects.DeleteDataAutomationProjectRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DeleteDataAutomationProjectResponse,
    DataAutomationProjects.DeleteDataAutomationProjectError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockBlueprintsApi(
          "/data-automation-projects/{projectArn}/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "projectArn", value: request.projectArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteDataAutomationProjectResponseSchema },
        errorFactory: DataAutomationProjects.DeleteDataAutomationProjectError,
      },
      options,
    );
  }

  /**
   * Get Data Automation Project
   *
   * @remarks
   * Gets an existing Amazon Bedrock Data Automation Project
   *
   * @returns Success
   *
   * @throws {@link DataAutomationProjects.GetDataAutomationProjectError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDataAutomationProject(
    request: DataAutomationProjects.GetDataAutomationProjectRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDataAutomationProjectResponse, DataAutomationProjects.GetDataAutomationProjectError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBlueprintsApi(
          "/data-automation-projects/{projectArn}/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "projectArn", value: request.projectArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dataAutomationProjectsRequestGetDataAutomationProjectSchema)),
        },
      },
      {
        success: { kind: "json", schema: getDataAutomationProjectResponseSchema },
        errorFactory: DataAutomationProjects.GetDataAutomationProjectError,
      },
      options,
    );
  }

  /**
   * List Data Automation Projects
   *
   * @remarks
   * Lists all existing Amazon Bedrock Data Automation Projects
   *
   * @returns Success
   *
   * @throws {@link DataAutomationProjects.ListDataAutomationProjectsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDataAutomationProjects(
    request: DataAutomationProjects.ListDataAutomationProjectsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListDataAutomationProjectsResponse, DataAutomationProjects.ListDataAutomationProjectsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBlueprintsApi("/data-automation-projects/"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dataAutomationProjectsRequestListDataAutomationProjectsSchema)),
        },
      },
      {
        success: { kind: "json", schema: listDataAutomationProjectsResponseSchema },
        errorFactory: DataAutomationProjects.ListDataAutomationProjectsError,
      },
      options,
    );
  }

  /**
   * Update Data Automation Project
   *
   * @remarks
   * Updates an existing Amazon Bedrock Data Automation Project
   *
   * @returns Success
   *
   * @throws {@link DataAutomationProjects.UpdateDataAutomationProjectError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDataAutomationProject(
    request: DataAutomationProjects.UpdateDataAutomationProjectRequest,
    options?: RequestOptions,
  ): ApiPromise<
    UpdateDataAutomationProjectResponse,
    DataAutomationProjects.UpdateDataAutomationProjectError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockBlueprintsApi(
          "/data-automation-projects/{projectArn}/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "projectArn", value: request.projectArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dataAutomationProjectsRequestUpdateDataAutomationProjectSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateDataAutomationProjectResponseSchema },
        errorFactory: DataAutomationProjects.UpdateDataAutomationProjectError,
      },
      options,
    );
  }
}

export namespace DataAutomationProjects {
  export type CreateDataAutomationProjectRequest = {
    body?: DataAutomationProjectsRequest;
  };

  export class CreateDataAutomationProjectError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockDataAutomationValidationException", BedrockDataAutomationValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDataAutomationProjectError> = [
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

  export type DeleteDataAutomationProjectRequest = {
    /** ARN generated at the server side when a DataAutomationProject is created */
    projectArn: string;
  };

  export class DeleteDataAutomationProjectError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockDataAutomationValidationException", BedrockDataAutomationValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDataAutomationProjectError> = [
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

  export type GetDataAutomationProjectRequest = {
    /** ARN generated at the server side when a DataAutomationProject is created */
    projectArn: string;
    body?: DataAutomationProjectsRequestGetDataAutomationProject;
  };

  export class GetDataAutomationProjectError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockDataAutomationValidationException", BedrockDataAutomationValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDataAutomationProjectError> = [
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

  export type ListDataAutomationProjectsRequest = {
    body?: DataAutomationProjectsRequestListDataAutomationProjects;
  };

  export class ListDataAutomationProjectsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockDataAutomationValidationException", BedrockDataAutomationValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDataAutomationProjectsError> = [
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

  export type UpdateDataAutomationProjectRequest = {
    /** ARN generated at the server side when a DataAutomationProject is created */
    projectArn: string;
    body?: DataAutomationProjectsRequestUpdateDataAutomationProject;
  };

  export class UpdateDataAutomationProjectError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockDataAutomationValidationException", BedrockDataAutomationValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDataAutomationProjectError> = [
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
        kind: "bedrockDataAutomationValidationException",
        decode: { kind: "json", schema: bedrockDataAutomationValidationExceptionSchema },
      },
    ];
  }
}
