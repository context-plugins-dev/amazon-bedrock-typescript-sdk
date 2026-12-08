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
  getIngestionJobResponseSchema,
  type GetIngestionJobResponse,
} from "../models/get-ingestion-job-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  knowledgebasesDatasourcesIngestionjobsRequestStartIngestionJobSchema,
  type KnowledgebasesDatasourcesIngestionjobsRequestStartIngestionJob,
} from "../models/knowledgebases-datasources-ingestionjobs-request-start-ingestion-job.js";
import {
  knowledgebasesDatasourcesIngestionjobsRequestSchema,
  type KnowledgebasesDatasourcesIngestionjobsRequest,
} from "../models/knowledgebases-datasources-ingestionjobs-request.js";
import {
  listIngestionJobsResponseSchema,
  type ListIngestionJobsResponse,
} from "../models/list-ingestion-jobs-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  startIngestionJobResponseSchema,
  type StartIngestionJobResponse,
} from "../models/start-ingestion-job-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class Ingestionjobs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Ingestion Job
   *
   * @remarks
   * Gets information about a data ingestion job. Data sources are ingested into your knowledge base
   * so that Large Language Models (LLMs) can use your data.
   *
   * @returns Success
   *
   * @throws {@link Ingestionjobs.GetIngestionJobError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIngestionJob(
    request: Ingestionjobs.GetIngestionJobRequest,
    options?: RequestOptions,
  ): ApiPromise<GetIngestionJobResponse, Ingestionjobs.GetIngestionJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/knowledgebases/{knowledgeBaseId}/datasources/{dataSourceId}/ingestionjobs/{ingestionJobId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "knowledgeBaseId", value: request.knowledgeBaseId, schema: s.string() },
          { name: "dataSourceId", value: request.dataSourceId, schema: s.string() },
          { name: "ingestionJobId", value: request.ingestionJobId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getIngestionJobResponseSchema },
        errorFactory: Ingestionjobs.GetIngestionJobError,
      },
      options,
    );
  }

  /**
   * List Ingestion Jobs
   *
   * @remarks
   * Lists the data ingestion jobs for a data source. The list also includes information about each
   * job.
   *
   * @returns Success
   *
   * @throws {@link Ingestionjobs.ListIngestionJobsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listIngestionJobs(
    request: Ingestionjobs.ListIngestionJobsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListIngestionJobsResponse, Ingestionjobs.ListIngestionJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/knowledgebases/{knowledgeBaseId}/datasources/{dataSourceId}/ingestionjobs/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "knowledgeBaseId", value: request.knowledgeBaseId, schema: s.string() },
          { name: "dataSourceId", value: request.dataSourceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => knowledgebasesDatasourcesIngestionjobsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listIngestionJobsResponseSchema },
        errorFactory: Ingestionjobs.ListIngestionJobsError,
      },
      options,
    );
  }

  /**
   * Start Ingestion Job
   *
   * @remarks
   * Begins a data ingestion job. Data sources are ingested into your knowledge base so that Large
   * Language Models (LLMs) can use your data.
   *
   * @returns Success
   *
   * @throws {@link Ingestionjobs.StartIngestionJobError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startIngestionJob(
    request: Ingestionjobs.StartIngestionJobRequest,
    options?: RequestOptions,
  ): ApiPromise<StartIngestionJobResponse, Ingestionjobs.StartIngestionJobError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/knowledgebases/{knowledgeBaseId}/datasources/{dataSourceId}/ingestionjobs/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "knowledgeBaseId", value: request.knowledgeBaseId, schema: s.string() },
          { name: "dataSourceId", value: request.dataSourceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => knowledgebasesDatasourcesIngestionjobsRequestStartIngestionJobSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: startIngestionJobResponseSchema },
        errorFactory: Ingestionjobs.StartIngestionJobError,
      },
      options,
    );
  }
}

export namespace Ingestionjobs {
  export type GetIngestionJobRequest = {
    /**
     * The unique identifier of the knowledge base for the data ingestion job you want to get
     * information on.
     */
    knowledgeBaseId: string;
    /**
     * The unique identifier of the data source for the data ingestion job you want to get
     * information on.
     */
    dataSourceId: string;
    /** The unique identifier of the data ingestion job you want to get information on. */
    ingestionJobId: string;
  };

  export class GetIngestionJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIngestionJobError> = [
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

  export type ListIngestionJobsRequest = {
    /** The unique identifier of the knowledge base for the list of data ingestion jobs. */
    knowledgeBaseId: string;
    /** The unique identifier of the data source for the list of data ingestion jobs. */
    dataSourceId: string;
    body?: KnowledgebasesDatasourcesIngestionjobsRequest;
  };

  export class ListIngestionJobsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIngestionJobsError> = [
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

  export type StartIngestionJobRequest = {
    /** The unique identifier of the knowledge base for the data ingestion job. */
    knowledgeBaseId: string;
    /** The unique identifier of the data source you want to ingest into your knowledge base. */
    dataSourceId: string;
    body?: KnowledgebasesDatasourcesIngestionjobsRequestStartIngestionJob;
  };

  export class StartIngestionJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartIngestionJobError> = [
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
