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
  createCustomModelDeploymentResponseSchema,
  type CreateCustomModelDeploymentResponse,
} from "../models/create-custom-model-deployment-response.js";
import {
  createModelCustomizationJobResponseSchema,
  type CreateModelCustomizationJobResponse,
} from "../models/create-model-customization-job-response.js";
import {
  getCustomModelDeploymentResponseSchema,
  type GetCustomModelDeploymentResponse,
} from "../models/get-custom-model-deployment-response.js";
import {
  getModelCustomizationJobResponseSchema,
  type GetModelCustomizationJobResponse,
} from "../models/get-model-customization-job-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listCustomModelDeploymentsResponseSchema,
  type ListCustomModelDeploymentsResponse,
} from "../models/list-custom-model-deployments-response.js";
import {
  listModelCustomizationJobsResponseSchema,
  type ListModelCustomizationJobsResponse,
} from "../models/list-model-customization-jobs-response.js";
import {
  modelCustomizationCustomModelDeploymentsRequestUpdateCustomModelDeploymentSchema,
  type ModelCustomizationCustomModelDeploymentsRequestUpdateCustomModelDeployment,
} from "../models/model-customization-custom-model-deployments-request-update-custom-model-deployment.js";
import {
  modelCustomizationCustomModelDeploymentsRequestSchema,
  type ModelCustomizationCustomModelDeploymentsRequest,
} from "../models/model-customization-custom-model-deployments-request.js";
import {
  modelCustomizationJobsRequestSchema,
  type ModelCustomizationJobsRequest,
} from "../models/model-customization-jobs-request.js";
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
  statusEqualsAmazonBedrockModelCustomizationApiSchema,
  type StatusEqualsAmazonBedrockModelCustomizationApi,
} from "../models/status-equals-amazon-bedrock-model-customization-api.js";
import {
  statusEqualsListModelCustomizationJobsSchema,
  type StatusEqualsListModelCustomizationJobs,
} from "../models/status-equals-list-model-customization-jobs.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateCustomModelDeploymentResponseSchema,
  type UpdateCustomModelDeploymentResponse,
} from "../models/update-custom-model-deployment-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class ModelCustomization {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Custom Model Deployment
   *
   * @remarks
   * Deploys a custom model for on-demand inference in Amazon Bedrock. After you deploy your custom
   * model, you use the deployment's Amazon Resource Name (ARN) as the modelId parameter when you
   * submit prompts and generate responses with model inference. For more information about setting
   * up on-demand inference for custom models, see Set up inference for a custom model. The
   * following actions are related to the CreateCustomModelDeployment operation:
   * GetCustomModelDeployment ListCustomModelDeployments DeleteCustomModelDeployment
   *
   * @returns Success
   *
   * @throws {@link ModelCustomization.CreateCustomModelDeploymentError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCustomModelDeployment(
    request: ModelCustomization.CreateCustomModelDeploymentRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateCustomModelDeploymentResponse, ModelCustomization.CreateCustomModelDeploymentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/model-customization/custom-model-deployments",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => modelCustomizationCustomModelDeploymentsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createCustomModelDeploymentResponseSchema },
        errorFactory: ModelCustomization.CreateCustomModelDeploymentError,
      },
      options,
    );
  }

  /**
   * Create Model Customization Job
   *
   * @remarks
   * Creates a fine-tuning job to customize a base model. You specify the base foundation model and
   * the location of the training data. After the model-customization job completes successfully,
   * your custom model resource will be ready to use. Amazon Bedrock returns validation loss metrics
   * and output generations after the job completes. For information on the format of training and
   * validation data, see Prepare the datasets. Model-customization jobs are asynchronous and the
   * completion time depends on the base model and the training/validation data size. To monitor a
   * job, use the GetModelCustomizationJob operation to retrieve the job status. For more
   * information, see Custom models in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link ModelCustomization.CreateModelCustomizationJobError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createModelCustomizationJob(
    request: ModelCustomization.CreateModelCustomizationJobRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateModelCustomizationJobResponse, ModelCustomization.CreateModelCustomizationJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate:
          this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/model-customization-jobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => modelCustomizationJobsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createModelCustomizationJobResponseSchema },
        errorFactory: ModelCustomization.CreateModelCustomizationJobError,
      },
      options,
    );
  }

  /**
   * Delete Custom Model Deployment
   *
   * @remarks
   * Deletes a custom model deployment. This operation stops the deployment and removes it from your
   * account. After deletion, the deployment ARN can no longer be used for inference requests. The
   * following actions are related to the DeleteCustomModelDeployment operation:
   * CreateCustomModelDeployment GetCustomModelDeployment ListCustomModelDeployments
   *
   * @returns Success
   *
   * @throws {@link ModelCustomization.DeleteCustomModelDeploymentError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCustomModelDeployment(
    request: ModelCustomization.DeleteCustomModelDeploymentRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ModelCustomization.DeleteCustomModelDeploymentError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/model-customization/custom-model-deployments/{customModelDeploymentIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          {
            name: "customModelDeploymentIdentifier",
            value: request.customModelDeploymentIdentifier,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ModelCustomization.DeleteCustomModelDeploymentError,
      },
      options,
    );
  }

  /**
   * Get Custom Model Deployment
   *
   * @remarks
   * Retrieves information about a custom model deployment, including its status, configuration, and
   * metadata. Use this operation to monitor the deployment status and retrieve details needed for
   * inference requests. The following actions are related to the GetCustomModelDeployment
   * operation: CreateCustomModelDeployment ListCustomModelDeployments DeleteCustomModelDeployment
   *
   * @returns Success
   *
   * @throws {@link ModelCustomization.GetCustomModelDeploymentError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCustomModelDeployment(
    request: ModelCustomization.GetCustomModelDeploymentRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCustomModelDeploymentResponse, ModelCustomization.GetCustomModelDeploymentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/model-customization/custom-model-deployments/{customModelDeploymentIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          {
            name: "customModelDeploymentIdentifier",
            value: request.customModelDeploymentIdentifier,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCustomModelDeploymentResponseSchema },
        errorFactory: ModelCustomization.GetCustomModelDeploymentError,
      },
      options,
    );
  }

  /**
   * Get Model Customization Job
   *
   * @remarks
   * Retrieves the properties associated with a model-customization job, including the status of the
   * job. For more information, see Custom models in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link ModelCustomization.GetModelCustomizationJobError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getModelCustomizationJob(
    request: ModelCustomization.GetModelCustomizationJobRequest,
    options?: RequestOptions,
  ): ApiPromise<GetModelCustomizationJobResponse, ModelCustomization.GetModelCustomizationJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/model-customization-jobs/{jobIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "jobIdentifier", value: request.jobIdentifier, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getModelCustomizationJobResponseSchema },
        errorFactory: ModelCustomization.GetModelCustomizationJobError,
      },
      options,
    );
  }

  /**
   * List Custom Model Deployments
   *
   * @remarks
   * Lists custom model deployments in your account. You can filter the results by creation time,
   * name, status, and associated model. Use this operation to manage and monitor your custom model
   * deployments. We recommend using pagination to ensure that the operation returns quickly and
   * successfully. The following actions are related to the ListCustomModelDeployments operation:
   * CreateCustomModelDeployment GetCustomModelDeployment DeleteCustomModelDeployment
   *
   * @returns Success
   *
   * @throws {@link ModelCustomization.ListCustomModelDeploymentsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCustomModelDeployments(
    request: ModelCustomization.ListCustomModelDeploymentsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCustomModelDeploymentsResponse, ModelCustomization.ListCustomModelDeploymentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/model-customization/custom-model-deployments",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "createdBefore", value: request.createdBefore, schema: s.optional(s.dateTime()) },
          { name: "createdAfter", value: request.createdAfter, schema: s.optional(s.dateTime()) },
          { name: "nameContains", value: request.nameContains, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "sortBy", value: request.sortBy, schema: s.optional(s.lazy(() => sortBySchema)) },
          { name: "sortOrder", value: request.sortOrder, schema: s.optional(s.lazy(() => sortOrderSchema)) },
          {
            name: "statusEquals",
            value: request.statusEquals,
            schema: s.optional(s.lazy(() => statusEqualsAmazonBedrockModelCustomizationApiSchema)),
          },
          { name: "modelArnEquals", value: request.modelArnEquals, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCustomModelDeploymentsResponseSchema },
        errorFactory: ModelCustomization.ListCustomModelDeploymentsError,
      },
      options,
    );
  }

  /**
   * List Model Customization Jobs
   *
   * @remarks
   * Returns a list of model customization jobs that you have submitted. You can filter the jobs to
   * return based on one or more criteria. For more information, see Custom models in the Amazon
   * Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link ModelCustomization.ListModelCustomizationJobsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listModelCustomizationJobs(
    request: ModelCustomization.ListModelCustomizationJobsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListModelCustomizationJobsResponse, ModelCustomization.ListModelCustomizationJobsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/model-customization-jobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "creationTimeAfter", value: request.creationTimeAfter, schema: s.optional(s.dateTime()) },
          { name: "creationTimeBefore", value: request.creationTimeBefore, schema: s.optional(s.dateTime()) },
          {
            name: "statusEquals",
            value: request.statusEquals,
            schema: s.optional(s.lazy(() => statusEqualsListModelCustomizationJobsSchema)),
          },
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
        success: { kind: "json", schema: listModelCustomizationJobsResponseSchema },
        errorFactory: ModelCustomization.ListModelCustomizationJobsError,
      },
      options,
    );
  }

  /**
   * Update Custom Model Deployment
   *
   * @remarks
   * Updates a custom model deployment with a new custom model. This allows you to deploy updated
   * models without creating new deployment endpoints.
   *
   * @returns Success
   *
   * @throws {@link ModelCustomization.UpdateCustomModelDeploymentError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCustomModelDeployment(
    request: ModelCustomization.UpdateCustomModelDeploymentRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateCustomModelDeploymentResponse, ModelCustomization.UpdateCustomModelDeploymentError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/model-customization/custom-model-deployments/{customModelDeploymentIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          {
            name: "customModelDeploymentIdentifier",
            value: request.customModelDeploymentIdentifier,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => modelCustomizationCustomModelDeploymentsRequestUpdateCustomModelDeploymentSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: updateCustomModelDeploymentResponseSchema },
        errorFactory: ModelCustomization.UpdateCustomModelDeploymentError,
      },
      options,
    );
  }
}

export namespace ModelCustomization {
  export type CreateCustomModelDeploymentRequest = {
    body?: ModelCustomizationCustomModelDeploymentsRequest;
  };

  export class CreateCustomModelDeploymentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCustomModelDeploymentError> = [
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

  export type CreateModelCustomizationJobRequest = {
    body?: ModelCustomizationJobsRequest;
  };

  export class CreateModelCustomizationJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateModelCustomizationJobError> = [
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

  export type DeleteCustomModelDeploymentRequest = {
    /** The Amazon Resource Name (ARN) or name of the custom model deployment to delete. */
    customModelDeploymentIdentifier: string;
  };

  export class DeleteCustomModelDeploymentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCustomModelDeploymentError> = [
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

  export type GetCustomModelDeploymentRequest = {
    /**
     * The Amazon Resource Name (ARN) or name of the custom model deployment to retrieve information
     * about.
     */
    customModelDeploymentIdentifier: string;
  };

  export class GetCustomModelDeploymentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCustomModelDeploymentError> = [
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

  export type GetModelCustomizationJobRequest = {
    /** Identifier for the customization job. */
    jobIdentifier: string;
  };

  export class GetModelCustomizationJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetModelCustomizationJobError> = [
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

  export type ListCustomModelDeploymentsRequest = {
    /** Filters deployments created before the specified date and time. */
    createdBefore?: Date;
    /** Filters deployments created after the specified date and time. */
    createdAfter?: Date;
    /** Filters deployments whose names contain the specified string. */
    nameContains?: string;
    /** The maximum number of results to return in a single call. */
    maxResults?: number;
    /**
     * The token for the next set of results. Use this token to retrieve additional results when the
     * response is truncated.
     */
    nextToken?: string;
    /** The field to sort the results by. The only supported value is CreationTime. */
    sortBy?: SortBy;
    /**
     * The sort order for the results. Valid values are Ascending and Descending. Default is
     * Descending.
     */
    sortOrder?: SortOrder;
    /** Filters deployments by status. Valid values are CREATING, ACTIVE, and FAILED. */
    statusEquals?: StatusEqualsAmazonBedrockModelCustomizationApi;
    /** Filters deployments by the Amazon Resource Name (ARN) of the associated custom model. */
    modelArnEquals?: string;
  };

  export class ListCustomModelDeploymentsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCustomModelDeploymentsError> = [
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

  export type ListModelCustomizationJobsRequest = {
    /** Return customization jobs created after the specified time. */
    creationTimeAfter?: Date;
    /** Return customization jobs created before the specified time. */
    creationTimeBefore?: Date;
    /** Return customization jobs with the specified status. */
    statusEquals?: StatusEqualsListModelCustomizationJobs;
    /** Return customization jobs only if the job name contains these characters. */
    nameContains?: string;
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
    /** The field to sort by in the returned list of jobs. */
    sortBy?: SortBy;
    /** The sort order of the results. */
    sortOrder?: SortOrder;
  };

  export class ListModelCustomizationJobsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListModelCustomizationJobsError> = [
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

  export type UpdateCustomModelDeploymentRequest = {
    /** Identifier of the custom model deployment to update with the new custom model. */
    customModelDeploymentIdentifier: string;
    body?: ModelCustomizationCustomModelDeploymentsRequestUpdateCustomModelDeployment;
  };

  export class UpdateCustomModelDeploymentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCustomModelDeploymentError> = [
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
