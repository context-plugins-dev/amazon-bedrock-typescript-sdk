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
import { createFlowResponseSchema, type CreateFlowResponse } from "../models/create-flow-response.js";
import { deleteFlowResponseSchema, type DeleteFlowResponse } from "../models/delete-flow-response.js";
import {
  flowsRequestCreateFlowSchema,
  type FlowsRequestCreateFlow,
} from "../models/flows-request-create-flow.js";
import { flowsRequestSchema, type FlowsRequest } from "../models/flows-request.js";
import { getFlowResponseSchema, type GetFlowResponse } from "../models/get-flow-response.js";
import { includedDataSchema, type IncludedData } from "../models/included-data.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listFlowsResponseSchema, type ListFlowsResponse } from "../models/list-flows-response.js";
import {
  loopFlowNodeConfigurationSchema,
  type LoopFlowNodeConfiguration,
} from "../models/loop-flow-node-configuration.js";
import { prepareFlowResponseSchema, type PrepareFlowResponse } from "../models/prepare-flow-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { updateFlowResponseSchema, type UpdateFlowResponse } from "../models/update-flow-response.js";
import {
  validateFlowDefinitionResponseSchema,
  type ValidateFlowDefinitionResponse,
} from "../models/validate-flow-definition-response.js";
import type { Servers } from "../servers.js";

export class Flows {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Flow
   *
   * @remarks
   * Creates a prompt flow that you can use to send an input through various steps to yield an
   * output. Configure nodes, each of which corresponds to a step of the flow, and create
   * connections between the nodes to create paths to different outputs. For more information, see
   * How it works and Create a flow in Amazon Bedrock in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link Flows.CreateFlowError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createFlow(
    request: Flows.CreateFlowRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateFlowResponse, Flows.CreateFlowError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/flows/"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => flowsRequestCreateFlowSchema)),
        },
      },
      {
        success: { kind: "json", schema: createFlowResponseSchema },
        errorFactory: Flows.CreateFlowError,
      },
      options,
    );
  }

  /**
   * Delete Flow
   *
   * @remarks
   * Deletes a flow.
   *
   * @returns Success
   *
   * @throws {@link Flows.DeleteFlowError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteFlow(
    request: Flows.DeleteFlowRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteFlowResponse, Flows.DeleteFlowError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/flows/{flowIdentifier}/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "flowIdentifier", value: request.flowIdentifier, schema: s.string() }],
        query: [
          {
            name: "skipResourceInUseCheck",
            value: request.skipResourceInUseCheck,
            schema: s.optional(s.boolean()),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteFlowResponseSchema },
        errorFactory: Flows.DeleteFlowError,
      },
      options,
    );
  }

  /**
   * Get Flow
   *
   * @remarks
   * Retrieves information about a flow. For more information, see Manage a flow in Amazon Bedrock
   * in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link Flows.GetFlowError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getFlow(
    request: Flows.GetFlowRequest,
    options?: RequestOptions,
  ): ApiPromise<GetFlowResponse, Flows.GetFlowError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/flows/{flowIdentifier}/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "flowIdentifier", value: request.flowIdentifier, schema: s.string() }],
        query: [
          {
            name: "includedData",
            value: request.includedData,
            schema: s.optional(s.lazy(() => includedDataSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getFlowResponseSchema },
        errorFactory: Flows.GetFlowError,
      },
      options,
    );
  }

  /**
   * List Flows
   *
   * @remarks
   * Returns a list of flows and information about each flow. For more information, see Manage a
   * flow in Amazon Bedrock in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link Flows.ListFlowsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listFlows(
    request: Flows.ListFlowsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListFlowsResponse, Flows.ListFlowsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/flows/"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listFlowsResponseSchema },
        errorFactory: Flows.ListFlowsError,
      },
      options,
    );
  }

  /**
   * Prepare Flow
   *
   * @remarks
   * Prepares the DRAFT version of a flow so that it can be invoked. For more information, see Test
   * a flow in Amazon Bedrock in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link Flows.PrepareFlowError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  prepareFlow(
    request: Flows.PrepareFlowRequest,
    options?: RequestOptions,
  ): ApiPromise<PrepareFlowResponse, Flows.PrepareFlowError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/flows/{flowIdentifier}/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "flowIdentifier", value: request.flowIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: prepareFlowResponseSchema },
        errorFactory: Flows.PrepareFlowError,
      },
      options,
    );
  }

  /**
   * Update Flow
   *
   * @remarks
   * Modifies a flow. Include both fields that you want to keep and fields that you want to change.
   * For more information, see How it works and Create a flow in Amazon Bedrock in the Amazon
   * Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link Flows.UpdateFlowError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateFlow(
    request: Flows.UpdateFlowRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateFlowResponse, Flows.UpdateFlowError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/flows/{flowIdentifier}/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "flowIdentifier", value: request.flowIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => flowsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: updateFlowResponseSchema },
        errorFactory: Flows.UpdateFlowError,
      },
      options,
    );
  }

  /**
   * Validate Flow Definition
   *
   * @remarks
   * Validates the definition of a flow.
   *
   * @returns Success
   *
   * @throws {@link Flows.ValidateFlowDefinitionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  validateFlowDefinition(
    request: Flows.ValidateFlowDefinitionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ValidateFlowDefinitionResponse, Flows.ValidateFlowDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/flows/validate-definition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => loopFlowNodeConfigurationSchema)),
        },
      },
      {
        success: { kind: "json", schema: validateFlowDefinitionResponseSchema },
        errorFactory: Flows.ValidateFlowDefinitionError,
      },
      options,
    );
  }
}

export namespace Flows {
  export type CreateFlowRequest = {
    body?: FlowsRequestCreateFlow;
  };

  export class CreateFlowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateFlowError> = [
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
        kind: "bedrockAgentValidationException",
        decode: { kind: "json", schema: bedrockAgentValidationExceptionSchema },
      },
    ];
  }

  export type DeleteFlowRequest = {
    /** The unique identifier of the flow. */
    flowIdentifier: string;
    /**
     * By default, this value is false and deletion is stopped if the resource is in use. If you set
     * it to true, the resource will be deleted even if the resource is in use.
     */
    skipResourceInUseCheck?: boolean;
  };

  export class DeleteFlowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFlowError> = [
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
        kind: "bedrockAgentValidationException",
        decode: { kind: "json", schema: bedrockAgentValidationExceptionSchema },
      },
    ];
  }

  export type GetFlowRequest = {
    /** The unique identifier of the flow. */
    flowIdentifier: string;
    /**
     * Controls the scope of data returned. Set to METADATA_ONLY to return only resource metadata.
     * Set to ALL_DATA or omit this field to return the full response.
     */
    includedData?: IncludedData;
  };

  export class GetFlowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFlowError> = [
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

  export type ListFlowsRequest = {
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
  };

  export class ListFlowsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFlowsError> = [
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
        kind: "bedrockAgentValidationException",
        decode: { kind: "json", schema: bedrockAgentValidationExceptionSchema },
      },
    ];
  }

  export type PrepareFlowRequest = {
    /** The unique identifier of the flow. */
    flowIdentifier: string;
  };

  export class PrepareFlowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PrepareFlowError> = [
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

  export type UpdateFlowRequest = {
    /** The unique identifier of the flow. */
    flowIdentifier: string;
    body?: FlowsRequest;
  };

  export class UpdateFlowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFlowError> = [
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

  export type ValidateFlowDefinitionRequest = {
    body?: LoopFlowNodeConfiguration;
  };

  export class ValidateFlowDefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ValidateFlowDefinitionError> = [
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
        kind: "bedrockAgentValidationException",
        decode: { kind: "json", schema: bedrockAgentValidationExceptionSchema },
      },
    ];
  }
}
