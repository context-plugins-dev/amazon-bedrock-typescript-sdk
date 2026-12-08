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
  dataAutomationLibrariesLibraryIngestionJobsRequestListDataAutomationLibraryIngestionJobsSchema,
  type DataAutomationLibrariesLibraryIngestionJobsRequestListDataAutomationLibraryIngestionJobs,
} from "../models/data-automation-libraries-library-ingestion-jobs-request-list-data-automation-library-ingestion-jobs.js";
import {
  dataAutomationLibrariesLibraryIngestionJobsRequestSchema,
  type DataAutomationLibrariesLibraryIngestionJobsRequest,
} from "../models/data-automation-libraries-library-ingestion-jobs-request.js";
import {
  getDataAutomationLibraryIngestionJobResponseSchema,
  type GetDataAutomationLibraryIngestionJobResponse,
} from "../models/get-data-automation-library-ingestion-job-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  invokeDataAutomationLibraryIngestionJobResponseSchema,
  type InvokeDataAutomationLibraryIngestionJobResponse,
} from "../models/invoke-data-automation-library-ingestion-job-response.js";
import {
  listDataAutomationLibraryIngestionJobsResponseSchema,
  type ListDataAutomationLibraryIngestionJobsResponse,
} from "../models/list-data-automation-library-ingestion-jobs-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class LibraryIngestionJobs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Data Automation Library Ingestion Job
   *
   * @remarks
   * API used to get status of data automation library ingestion job
   *
   * @returns Success
   *
   * @throws {@link LibraryIngestionJobs.GetDataAutomationLibraryIngestionJobError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDataAutomationLibraryIngestionJob(
    request: LibraryIngestionJobs.GetDataAutomationLibraryIngestionJobRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetDataAutomationLibraryIngestionJobResponse,
    LibraryIngestionJobs.GetDataAutomationLibraryIngestionJobError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBlueprintsApi(
          "/data-automation-libraries/{libraryArn}/library-ingestion-jobs/{jobArn}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "libraryArn", value: request.libraryArn, schema: s.string() },
          { name: "jobArn", value: request.jobArn, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDataAutomationLibraryIngestionJobResponseSchema },
        errorFactory: LibraryIngestionJobs.GetDataAutomationLibraryIngestionJobError,
      },
      options,
    );
  }

  /**
   * Invoke Data Automation Library Ingestion Job
   *
   * @remarks
   * Async API: Invoke data automation library ingestion job
   *
   * @returns Success
   *
   * @throws {@link LibraryIngestionJobs.InvokeDataAutomationLibraryIngestionJobError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  invokeDataAutomationLibraryIngestionJob(
    request: LibraryIngestionJobs.InvokeDataAutomationLibraryIngestionJobRequest,
    options?: RequestOptions,
  ): ApiPromise<
    InvokeDataAutomationLibraryIngestionJobResponse,
    LibraryIngestionJobs.InvokeDataAutomationLibraryIngestionJobError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockBlueprintsApi(
          "/data-automation-libraries/{libraryArn}/library-ingestion-jobs/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "libraryArn", value: request.libraryArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dataAutomationLibrariesLibraryIngestionJobsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: invokeDataAutomationLibraryIngestionJobResponseSchema },
        errorFactory: LibraryIngestionJobs.InvokeDataAutomationLibraryIngestionJobError,
      },
      options,
    );
  }

  /**
   * List Data Automation Library Ingestion Jobs
   *
   * @remarks
   * Lists all data automation library ingestion jobs
   *
   * @returns Success
   *
   * @throws {@link LibraryIngestionJobs.ListDataAutomationLibraryIngestionJobsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDataAutomationLibraryIngestionJobs(
    request: LibraryIngestionJobs.ListDataAutomationLibraryIngestionJobsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListDataAutomationLibraryIngestionJobsResponse,
    LibraryIngestionJobs.ListDataAutomationLibraryIngestionJobsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBlueprintsApi(
          "/data-automation-libraries/{libraryArn}/library-ingestion-jobs/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "libraryArn", value: request.libraryArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() =>
              dataAutomationLibrariesLibraryIngestionJobsRequestListDataAutomationLibraryIngestionJobsSchema,
            ),
          ),
        },
      },
      {
        success: { kind: "json", schema: listDataAutomationLibraryIngestionJobsResponseSchema },
        errorFactory: LibraryIngestionJobs.ListDataAutomationLibraryIngestionJobsError,
      },
      options,
    );
  }
}

export namespace LibraryIngestionJobs {
  export type GetDataAutomationLibraryIngestionJobRequest = {
    /** ARN generated at the server side when a DataAutomationLibrary is created */
    libraryArn: string;
    /** ARN of the DataAutomationLibraryIngestionJob */
    jobArn: string;
  };

  export class GetDataAutomationLibraryIngestionJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockDataAutomationValidationException", BedrockDataAutomationValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDataAutomationLibraryIngestionJobError> = [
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

  export type InvokeDataAutomationLibraryIngestionJobRequest = {
    /** ARN generated at the server side when a DataAutomationLibrary is created */
    libraryArn: string;
    body?: DataAutomationLibrariesLibraryIngestionJobsRequest;
  };

  export class InvokeDataAutomationLibraryIngestionJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockDataAutomationValidationException", BedrockDataAutomationValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<InvokeDataAutomationLibraryIngestionJobError> = [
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

  export type ListDataAutomationLibraryIngestionJobsRequest = {
    /** ARN generated at the server side when a DataAutomationLibrary is created */
    libraryArn: string;
    body?: DataAutomationLibrariesLibraryIngestionJobsRequestListDataAutomationLibraryIngestionJobs;
  };

  export class ListDataAutomationLibraryIngestionJobsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockDataAutomationValidationException", BedrockDataAutomationValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDataAutomationLibraryIngestionJobsError> = [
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
}
