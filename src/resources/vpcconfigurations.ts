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
  createVpcConfigurationResponseSchema,
  type CreateVpcConfigurationResponse,
} from "../models/create-vpc-configuration-response.js";
import {
  deleteVpcConfigurationResponseSchema,
  type DeleteVpcConfigurationResponse,
} from "../models/delete-vpc-configuration-response.js";
import {
  getVpcConfigurationResponseSchema,
  type GetVpcConfigurationResponse,
} from "../models/get-vpc-configuration-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  knowledgebasesVpcconfigurationsRequestSchema,
  type KnowledgebasesVpcconfigurationsRequest,
} from "../models/knowledgebases-vpcconfigurations-request.js";
import {
  listVpcConfigurationsResponseSchema,
  type ListVpcConfigurationsResponse,
} from "../models/list-vpc-configurations-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  statusListVpcConfigurationsSchema,
  type StatusListVpcConfigurations,
} from "../models/status-list-vpc-configurations.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class Vpcconfigurations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Vpc Configuration
   *
   * @remarks
   * Creates a VPC configuration that lets a knowledge base connect to a resource in your private
   * VPC. This operation is asynchronous: it returns a vpcConfigurationId with status CREATING. Poll
   * GetVpcConfiguration until the status becomes CREATED or CREATE_FAILED.
   *
   * @returns Success
   *
   * @throws {@link Vpcconfigurations.CreateVpcConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createVpcConfiguration(
    request: Vpcconfigurations.CreateVpcConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateVpcConfigurationResponse, Vpcconfigurations.CreateVpcConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/knowledgebases/{knowledgeBaseId}/vpcconfigurations/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "knowledgeBaseId", value: request.knowledgeBaseId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => knowledgebasesVpcconfigurationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createVpcConfigurationResponseSchema },
        errorFactory: Vpcconfigurations.CreateVpcConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Vpc Configuration
   *
   * @remarks
   * Deletes a VPC configuration. This operation is asynchronous: it returns status DELETING. Poll
   * GetVpcConfiguration until it returns a ResourceNotFoundException, indicating the configuration
   * is deleted. Delete requests are idempotent and safe to retry.
   *
   * @returns Success
   *
   * @throws {@link Vpcconfigurations.DeleteVpcConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteVpcConfiguration(
    request: Vpcconfigurations.DeleteVpcConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteVpcConfigurationResponse, Vpcconfigurations.DeleteVpcConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/knowledgebases/{knowledgeBaseId}/vpcconfigurations/{vpcConfigurationId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "knowledgeBaseId", value: request.knowledgeBaseId, schema: s.string() },
          { name: "vpcConfigurationId", value: request.vpcConfigurationId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteVpcConfigurationResponseSchema },
        errorFactory: Vpcconfigurations.DeleteVpcConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Vpc Configuration
   *
   * @remarks
   * Returns the details and current status of a single VPC configuration. Use this operation to
   * poll for the outcome of an asynchronous create or delete.
   *
   * @returns Success
   *
   * @throws {@link Vpcconfigurations.GetVpcConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getVpcConfiguration(
    request: Vpcconfigurations.GetVpcConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetVpcConfigurationResponse, Vpcconfigurations.GetVpcConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/knowledgebases/{knowledgeBaseId}/vpcconfigurations/{vpcConfigurationId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "knowledgeBaseId", value: request.knowledgeBaseId, schema: s.string() },
          { name: "vpcConfigurationId", value: request.vpcConfigurationId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getVpcConfigurationResponseSchema },
        errorFactory: Vpcconfigurations.GetVpcConfigurationError,
      },
      options,
    );
  }

  /**
   * List Vpc Configurations
   *
   * @remarks
   * Returns a paginated list of the VPC configurations for a knowledge base. You can optionally
   * filter by status. Use the nextToken parameter to retrieve additional results.
   *
   * @returns Success
   *
   * @throws {@link Vpcconfigurations.ListVpcConfigurationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listVpcConfigurations(
    request: Vpcconfigurations.ListVpcConfigurationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListVpcConfigurationsResponse, Vpcconfigurations.ListVpcConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/knowledgebases/{knowledgeBaseId}/vpcconfigurations/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "knowledgeBaseId", value: request.knowledgeBaseId, schema: s.string() }],
        query: [
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListVpcConfigurationsSchema)),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listVpcConfigurationsResponseSchema },
        errorFactory: Vpcconfigurations.ListVpcConfigurationsError,
      },
      options,
    );
  }
}

export namespace Vpcconfigurations {
  export type CreateVpcConfigurationRequest = {
    /** The unique identifier of the knowledge base to associate this VPC configuration with. */
    knowledgeBaseId: string;
    body?: KnowledgebasesVpcconfigurationsRequest;
  };

  export class CreateVpcConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateVpcConfigurationError> = [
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

  export type DeleteVpcConfigurationRequest = {
    /** The unique identifier of the knowledge base that owns the VPC configuration. */
    knowledgeBaseId: string;
    /** The unique identifier of the VPC configuration to delete. */
    vpcConfigurationId: string;
  };

  export class DeleteVpcConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteVpcConfigurationError> = [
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

  export type GetVpcConfigurationRequest = {
    /** The unique identifier of the knowledge base that owns the VPC configuration. */
    knowledgeBaseId: string;
    /** The unique identifier of the VPC configuration to retrieve. */
    vpcConfigurationId: string;
  };

  export class GetVpcConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetVpcConfigurationError> = [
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

  export type ListVpcConfigurationsRequest = {
    /** The unique identifier of the knowledge base whose VPC configurations you want to list. */
    knowledgeBaseId: string;
    /**
     * The status to filter the results by. Only VPC configurations with the specified status are
     * returned.
     */
    status?: StatusListVpcConfigurations;
    /**
     * The maximum number of results to return in the response. If more results are available, the
     * response returns a nextToken.
     */
    maxResults?: number;
    /**
     * A pagination token to retrieve the next page of results, returned in a previous response when
     * more results are available.
     */
    nextToken?: string;
  };

  export class ListVpcConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListVpcConfigurationsError> = [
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
}
