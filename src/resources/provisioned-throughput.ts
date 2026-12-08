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
  createProvisionedModelThroughputResponseSchema,
  type CreateProvisionedModelThroughputResponse,
} from "../models/create-provisioned-model-throughput-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listProvisionedModelThroughputsResponseSchema,
  type ListProvisionedModelThroughputsResponse,
} from "../models/list-provisioned-model-throughputs-response.js";
import {
  provisionedModelThroughputRequestSchema,
  type ProvisionedModelThroughputRequest,
} from "../models/provisioned-model-throughput-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { sortBySchema, type SortBy } from "../models/sort-by.js";
import { sortOrderSchema, type SortOrder } from "../models/sort-order.js";
import {
  statusEqualsAmazonBedrockProvisionedModelThroughputApiSchema,
  type StatusEqualsAmazonBedrockProvisionedModelThroughputApi,
} from "../models/status-equals-amazon-bedrock-provisioned-model-throughput-api.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class ProvisionedThroughput {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Provisioned Model Throughput
   *
   * @remarks
   * Creates dedicated throughput for a base or custom model with the model units and for the
   * duration that you specify. For pricing details, see Amazon Bedrock Pricing. For more
   * information, see Provisioned Throughput in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link ProvisionedThroughput.CreateProvisionedModelThroughput2Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createProvisionedModelThroughput2(
    request: ProvisionedThroughput.CreateProvisionedModelThroughput2Request = {},
    options?: RequestOptions,
  ): ApiPromise<
    CreateProvisionedModelThroughputResponse,
    ProvisionedThroughput.CreateProvisionedModelThroughput2Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/provisioned-model-throughput",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => provisionedModelThroughputRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createProvisionedModelThroughputResponseSchema },
        errorFactory: ProvisionedThroughput.CreateProvisionedModelThroughput2Error,
      },
      options,
    );
  }

  /**
   * List Provisioned Model Throughputs
   *
   * @remarks
   * Lists the Provisioned Throughputs in the account. For more information, see Provisioned
   * Throughput in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link ProvisionedThroughput.ListProvisionedModelThroughputs2Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listProvisionedModelThroughputs2(
    request: ProvisionedThroughput.ListProvisionedModelThroughputs2Request = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListProvisionedModelThroughputsResponse,
    ProvisionedThroughput.ListProvisionedModelThroughputs2Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/provisioned-model-throughputs",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "creationTimeAfter", value: request.creationTimeAfter, schema: s.optional(s.dateTime()) },
          { name: "creationTimeBefore", value: request.creationTimeBefore, schema: s.optional(s.dateTime()) },
          {
            name: "statusEquals",
            value: request.statusEquals,
            schema: s.optional(s.lazy(() => statusEqualsAmazonBedrockProvisionedModelThroughputApiSchema)),
          },
          { name: "modelArnEquals", value: request.modelArnEquals, schema: s.optional(s.string()) },
          { name: "nameContains", value: request.nameContains, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "sortBy", value: request.sortBy, schema: s.optional(s.lazy(() => sortBySchema)) },
          { name: "sortOrder", value: request.sortOrder, schema: s.optional(s.lazy(() => sortOrderSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listProvisionedModelThroughputsResponseSchema },
        errorFactory: ProvisionedThroughput.ListProvisionedModelThroughputs2Error,
      },
      options,
    );
  }
}

export namespace ProvisionedThroughput {
  export type CreateProvisionedModelThroughput2Request = {
    body?: ProvisionedModelThroughputRequest;
  };

  export class CreateProvisionedModelThroughput2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateProvisionedModelThroughput2Error> = [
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
      {
        on: 400,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListProvisionedModelThroughputs2Request = {
    /** A filter that returns Provisioned Throughputs created after the specified time. */
    creationTimeAfter?: Date;
    /** A filter that returns Provisioned Throughputs created before the specified time. */
    creationTimeBefore?: Date;
    /**
     * A filter that returns Provisioned Throughputs if their statuses matches the value that you
     * specify.
     */
    statusEquals?: StatusEqualsAmazonBedrockProvisionedModelThroughputApi;
    /**
     * A filter that returns Provisioned Throughputs whose model Amazon Resource Name (ARN) is equal
     * to the value that you specify.
     */
    modelArnEquals?: string;
    /**
     * A filter that returns Provisioned Throughputs if their name contains the expression that you
     * specify.
     */
    nameContains?: string;
    /**
     * THe maximum number of results to return in the response. If there are more results than the
     * number you specified, the response returns a nextToken value. To see the next batch of
     * results, send the nextToken value in another list request.
     */
    maxResults?: number;
    /**
     * If there are more results than the number you specified in the maxResults field, the response
     * returns a nextToken value. To see the next batch of results, specify the nextToken value in
     * this field.
     */
    nextToken?: string;
    /** The field by which to sort the returned list of Provisioned Throughputs. */
    sortBy?: SortBy;
    /** The sort order of the results. */
    sortOrder?: SortOrder;
  };

  export class ListProvisionedModelThroughputs2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProvisionedModelThroughputs2Error> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
