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
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createProvisionedModelThroughputResponseSchema,
  type CreateProvisionedModelThroughputResponse,
} from "../models/create-provisioned-model-throughput-response.js";
import {
  getProvisionedModelThroughputResponseSchema,
  type GetProvisionedModelThroughputResponse,
} from "../models/get-provisioned-model-throughput-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listProvisionedModelThroughputsResponseSchema,
  type ListProvisionedModelThroughputsResponse,
} from "../models/list-provisioned-model-throughputs-response.js";
import {
  provisionedModelThroughputRequestUpdateProvisionedModelThroughputSchema,
  type ProvisionedModelThroughputRequestUpdateProvisionedModelThroughput,
} from "../models/provisioned-model-throughput-request-update-provisioned-model-throughput.js";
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

export class ProvisionedModelThroughput {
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
   * @throws {@link ProvisionedModelThroughput.CreateProvisionedModelThroughputError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createProvisionedModelThroughput(
    request: ProvisionedModelThroughput.CreateProvisionedModelThroughputRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    CreateProvisionedModelThroughputResponse,
    ProvisionedModelThroughput.CreateProvisionedModelThroughputError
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
        errorFactory: ProvisionedModelThroughput.CreateProvisionedModelThroughputError,
      },
      options,
    );
  }

  /**
   * Delete Provisioned Model Throughput
   *
   * @remarks
   * Deletes a Provisioned Throughput. You can't delete a Provisioned Throughput before the
   * commitment term is over. For more information, see Provisioned Throughput in the Amazon Bedrock
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link ProvisionedModelThroughput.DeleteProvisionedModelThroughputError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteProvisionedModelThroughput(
    request: ProvisionedModelThroughput.DeleteProvisionedModelThroughputRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ProvisionedModelThroughput.DeleteProvisionedModelThroughputError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/provisioned-model-throughput/{provisionedModelId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "provisionedModelId", value: request.provisionedModelId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ProvisionedModelThroughput.DeleteProvisionedModelThroughputError,
      },
      options,
    );
  }

  /**
   * Get Provisioned Model Throughput
   *
   * @remarks
   * Returns details for a Provisioned Throughput. For more information, see Provisioned Throughput
   * in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link ProvisionedModelThroughput.GetProvisionedModelThroughputError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getProvisionedModelThroughput(
    request: ProvisionedModelThroughput.GetProvisionedModelThroughputRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetProvisionedModelThroughputResponse,
    ProvisionedModelThroughput.GetProvisionedModelThroughputError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/provisioned-model-throughput/{provisionedModelId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "provisionedModelId", value: request.provisionedModelId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getProvisionedModelThroughputResponseSchema },
        errorFactory: ProvisionedModelThroughput.GetProvisionedModelThroughputError,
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
   * @throws {@link ProvisionedModelThroughput.ListProvisionedModelThroughputsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listProvisionedModelThroughputs(
    request: ProvisionedModelThroughput.ListProvisionedModelThroughputsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListProvisionedModelThroughputsResponse,
    ProvisionedModelThroughput.ListProvisionedModelThroughputsError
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
        errorFactory: ProvisionedModelThroughput.ListProvisionedModelThroughputsError,
      },
      options,
    );
  }

  /**
   * Update Provisioned Model Throughput
   *
   * @remarks
   * Updates the name or associated model for a Provisioned Throughput. For more information, see
   * Provisioned Throughput in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link ProvisionedModelThroughput.UpdateProvisionedModelThroughputError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateProvisionedModelThroughput(
    request: ProvisionedModelThroughput.UpdateProvisionedModelThroughputRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ProvisionedModelThroughput.UpdateProvisionedModelThroughputError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/provisioned-model-throughput/{provisionedModelId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "provisionedModelId", value: request.provisionedModelId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => provisionedModelThroughputRequestUpdateProvisionedModelThroughputSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ProvisionedModelThroughput.UpdateProvisionedModelThroughputError,
      },
      options,
    );
  }
}

export namespace ProvisionedModelThroughput {
  export type CreateProvisionedModelThroughputRequest = {
    body?: ProvisionedModelThroughputRequest;
  };

  export class CreateProvisionedModelThroughputError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateProvisionedModelThroughputError> = [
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

  export type DeleteProvisionedModelThroughputRequest = {
    /** The Amazon Resource Name (ARN) or name of the Provisioned Throughput. */
    provisionedModelId: string;
  };

  export class DeleteProvisionedModelThroughputError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteProvisionedModelThroughputError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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
    ];
  }

  export type GetProvisionedModelThroughputRequest = {
    /** The Amazon Resource Name (ARN) or name of the Provisioned Throughput. */
    provisionedModelId: string;
  };

  export class GetProvisionedModelThroughputError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetProvisionedModelThroughputError> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListProvisionedModelThroughputsRequest = {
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

  export class ListProvisionedModelThroughputsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProvisionedModelThroughputsError> = [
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

  export type UpdateProvisionedModelThroughputRequest = {
    /** The Amazon Resource Name (ARN) or name of the Provisioned Throughput to update. */
    provisionedModelId: string;
    body?: ProvisionedModelThroughputRequestUpdateProvisionedModelThroughput;
  };

  export class UpdateProvisionedModelThroughputError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateProvisionedModelThroughputError> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
