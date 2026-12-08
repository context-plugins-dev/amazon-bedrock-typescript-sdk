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
import { badGatewayExceptionSchema, type BadGatewayException } from "../models/bad-gateway-exception.js";
import {
  bedrockAgentRuntimeInternalServerExceptionSchema,
  type BedrockAgentRuntimeInternalServerException,
} from "../models/bedrock-agent-runtime-internal-server-exception.js";
import {
  bedrockAgentValidationExceptionSchema,
  type BedrockAgentValidationException,
} from "../models/bedrock-agent-validation-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createFlowAliasResponseSchema,
  type CreateFlowAliasResponse,
} from "../models/create-flow-alias-response.js";
import {
  deleteFlowAliasResponseSchema,
  type DeleteFlowAliasResponse,
} from "../models/delete-flow-alias-response.js";
import {
  dependencyFailedExceptionSchema,
  type DependencyFailedException,
} from "../models/dependency-failed-exception.js";
import {
  flowsAliasesRequestInvokeFlowSchema,
  type FlowsAliasesRequestInvokeFlow,
} from "../models/flows-aliases-request-invoke-flow.js";
import {
  flowsAliasesRequestUpdateFlowAliasSchema,
  type FlowsAliasesRequestUpdateFlowAlias,
} from "../models/flows-aliases-request-update-flow-alias.js";
import { flowsAliasesRequestSchema, type FlowsAliasesRequest } from "../models/flows-aliases-request.js";
import { getFlowAliasResponseSchema, type GetFlowAliasResponse } from "../models/get-flow-alias-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { invokeFlowResponseSchema, type InvokeFlowResponse } from "../models/invoke-flow-response.js";
import {
  listFlowAliasesResponseSchema,
  type ListFlowAliasesResponse,
} from "../models/list-flow-aliases-response.js";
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
  updateFlowAliasResponseSchema,
  type UpdateFlowAliasResponse,
} from "../models/update-flow-alias-response.js";
import type { Servers } from "../servers.js";

export class Aliases {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Flow Alias
   *
   * @remarks
   * Creates an alias of a flow for deployment. For more information, see Deploy a flow in Amazon
   * Bedrock in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link Aliases.CreateFlowAliasError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createFlowAlias(
    request: Aliases.CreateFlowAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateFlowAliasResponse, Aliases.CreateFlowAliasError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/flows/{flowIdentifier}/aliases"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "flowIdentifier", value: request.flowIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => flowsAliasesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createFlowAliasResponseSchema },
        errorFactory: Aliases.CreateFlowAliasError,
      },
      options,
    );
  }

  /**
   * Delete Flow Alias
   *
   * @remarks
   * Deletes an alias of a flow.
   *
   * @returns Success
   *
   * @throws {@link Aliases.DeleteFlowAliasError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteFlowAlias(
    request: Aliases.DeleteFlowAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteFlowAliasResponse, Aliases.DeleteFlowAliasError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/flows/{flowIdentifier}/aliases/{aliasIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "flowIdentifier", value: request.flowIdentifier, schema: s.string() },
          { name: "aliasIdentifier", value: request.aliasIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteFlowAliasResponseSchema },
        errorFactory: Aliases.DeleteFlowAliasError,
      },
      options,
    );
  }

  /**
   * Get Flow Alias
   *
   * @remarks
   * Retrieves information about a flow. For more information, see Deploy a flow in Amazon Bedrock
   * in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link Aliases.GetFlowAliasError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getFlowAlias(
    request: Aliases.GetFlowAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<GetFlowAliasResponse, Aliases.GetFlowAliasError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/flows/{flowIdentifier}/aliases/{aliasIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "flowIdentifier", value: request.flowIdentifier, schema: s.string() },
          { name: "aliasIdentifier", value: request.aliasIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getFlowAliasResponseSchema },
        errorFactory: Aliases.GetFlowAliasError,
      },
      options,
    );
  }

  /**
   * Invoke Flow
   *
   * @remarks
   * Invokes an alias of a flow to run the inputs that you specify and return the output of each
   * node as a stream. If there's an error, the error is returned. For more information, see Test a
   * flow in Amazon Bedrock in the Amazon Bedrock User Guide. The CLI doesn't support streaming
   * operations in Amazon Bedrock, including InvokeFlow.
   *
   * @returns Success
   *
   * @throws {@link Aliases.InvokeFlowError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  invokeFlow(
    request: Aliases.InvokeFlowRequest,
    options?: RequestOptions,
  ): ApiPromise<InvokeFlowResponse, Aliases.InvokeFlowError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/flows/{flowIdentifier}/aliases/{flowAliasIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "flowIdentifier", value: request.flowIdentifier, schema: s.string() },
          { name: "flowAliasIdentifier", value: request.flowAliasIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => flowsAliasesRequestInvokeFlowSchema)),
        },
      },
      {
        success: { kind: "json", schema: invokeFlowResponseSchema },
        errorFactory: Aliases.InvokeFlowError,
      },
      options,
    );
  }

  /**
   * List Flow Aliases
   *
   * @remarks
   * Returns a list of aliases for a flow.
   *
   * @returns Success
   *
   * @throws {@link Aliases.ListFlowAliasesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listFlowAliases(
    request: Aliases.ListFlowAliasesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListFlowAliasesResponse, Aliases.ListFlowAliasesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/flows/{flowIdentifier}/aliases"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "flowIdentifier", value: request.flowIdentifier, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listFlowAliasesResponseSchema },
        errorFactory: Aliases.ListFlowAliasesError,
      },
      options,
    );
  }

  /**
   * Update Flow Alias
   *
   * @remarks
   * Modifies the alias of a flow. Include both fields that you want to keep and ones that you want
   * to change. For more information, see Deploy a flow in Amazon Bedrock in the Amazon Bedrock User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Aliases.UpdateFlowAliasError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateFlowAlias(
    request: Aliases.UpdateFlowAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateFlowAliasResponse, Aliases.UpdateFlowAliasError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/flows/{flowIdentifier}/aliases/{aliasIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "flowIdentifier", value: request.flowIdentifier, schema: s.string() },
          { name: "aliasIdentifier", value: request.aliasIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => flowsAliasesRequestUpdateFlowAliasSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateFlowAliasResponseSchema },
        errorFactory: Aliases.UpdateFlowAliasError,
      },
      options,
    );
  }
}

export namespace Aliases {
  export type CreateFlowAliasRequest = {
    /** The unique identifier of the flow for which to create an alias. */
    flowIdentifier: string;
    body?: FlowsAliasesRequest;
  };

  export class CreateFlowAliasError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateFlowAliasError> = [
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

  export type DeleteFlowAliasRequest = {
    /** The unique identifier of the flow that the alias belongs to. */
    flowIdentifier: string;
    /** The unique identifier of the alias to be deleted. */
    aliasIdentifier: string;
  };

  export class DeleteFlowAliasError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFlowAliasError> = [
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

  export type GetFlowAliasRequest = {
    /** The unique identifier of the flow that the alias belongs to. */
    flowIdentifier: string;
    /** The unique identifier of the alias for which to retrieve information. */
    aliasIdentifier: string;
  };

  export class GetFlowAliasError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFlowAliasError> = [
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

  export type InvokeFlowRequest = {
    /** The unique identifier of the flow. */
    flowIdentifier: string;
    /** The unique identifier of the flow alias. */
    flowAliasIdentifier: string;
    body?: FlowsAliasesRequestInvokeFlow;
  };

  export class InvokeFlowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"conflictException", ConflictException>
      | Declared<"dependencyFailedException", DependencyFailedException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<InvokeFlowError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 502, kind: "badGatewayException", decode: { kind: "json", schema: badGatewayExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 424,
        kind: "dependencyFailedException",
        decode: { kind: "json", schema: dependencyFailedExceptionSchema },
      },
      {
        on: 500,
        kind: "bedrockAgentRuntimeInternalServerException",
        decode: { kind: "json", schema: bedrockAgentRuntimeInternalServerExceptionSchema },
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

  export type ListFlowAliasesRequest = {
    /** The unique identifier of the flow for which aliases are being returned. */
    flowIdentifier: string;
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

  export class ListFlowAliasesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFlowAliasesError> = [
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

  export type UpdateFlowAliasRequest = {
    /** The unique identifier of the flow. */
    flowIdentifier: string;
    /** The unique identifier of the alias. */
    aliasIdentifier: string;
    body?: FlowsAliasesRequestUpdateFlowAlias;
  };

  export class UpdateFlowAliasError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFlowAliasError> = [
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
