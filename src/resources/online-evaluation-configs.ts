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
  bedrockAgentcoreControlValidationExceptionSchema,
  type BedrockAgentcoreControlValidationException,
} from "../models/bedrock-agentcore-control-validation-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createOnlineEvaluationConfigResponseSchema,
  type CreateOnlineEvaluationConfigResponse,
} from "../models/create-online-evaluation-config-response.js";
import {
  deleteOnlineEvaluationConfigResponseSchema,
  type DeleteOnlineEvaluationConfigResponse,
} from "../models/delete-online-evaluation-config-response.js";
import {
  getOnlineEvaluationConfigResponseSchema,
  type GetOnlineEvaluationConfigResponse,
} from "../models/get-online-evaluation-config-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listOnlineEvaluationConfigsResponseSchema,
  type ListOnlineEvaluationConfigsResponse,
} from "../models/list-online-evaluation-configs-response.js";
import {
  onlineEvaluationConfigsCreateRequestSchema,
  type OnlineEvaluationConfigsCreateRequest,
} from "../models/online-evaluation-configs-create-request.js";
import {
  onlineEvaluationConfigsRequestSchema,
  type OnlineEvaluationConfigsRequest,
} from "../models/online-evaluation-configs-request.js";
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
  updateOnlineEvaluationConfigResponseSchema,
  type UpdateOnlineEvaluationConfigResponse,
} from "../models/update-online-evaluation-config-response.js";
import type { Servers } from "../servers.js";

export class OnlineEvaluationConfigs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Online Evaluation Config
   *
   * @remarks
   * Creates an online evaluation configuration for continuous monitoring of agent performance.
   * Online evaluation automatically samples live traffic from CloudWatch logs at specified rates
   * and applies evaluators to assess agent quality in production.
   *
   * @returns Success
   *
   * @throws {@link OnlineEvaluationConfigs.CreateOnlineEvaluationConfigError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createOnlineEvaluationConfig(
    request: OnlineEvaluationConfigs.CreateOnlineEvaluationConfigRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    CreateOnlineEvaluationConfigResponse,
    OnlineEvaluationConfigs.CreateOnlineEvaluationConfigError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/online-evaluation-configs/create",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => onlineEvaluationConfigsCreateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createOnlineEvaluationConfigResponseSchema },
        errorFactory: OnlineEvaluationConfigs.CreateOnlineEvaluationConfigError,
      },
      options,
    );
  }

  /**
   * Delete Online Evaluation Config
   *
   * @remarks
   * Deletes an online evaluation configuration and stops any ongoing evaluation processes
   * associated with it.
   *
   * @returns Success
   *
   * @throws {@link OnlineEvaluationConfigs.DeleteOnlineEvaluationConfigError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteOnlineEvaluationConfig(
    request: OnlineEvaluationConfigs.DeleteOnlineEvaluationConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DeleteOnlineEvaluationConfigResponse,
    OnlineEvaluationConfigs.DeleteOnlineEvaluationConfigError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/online-evaluation-configs/{onlineEvaluationConfigId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "onlineEvaluationConfigId", value: request.onlineEvaluationConfigId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteOnlineEvaluationConfigResponseSchema },
        errorFactory: OnlineEvaluationConfigs.DeleteOnlineEvaluationConfigError,
      },
      options,
    );
  }

  /**
   * Get Online Evaluation Config
   *
   * @remarks
   * Retrieves detailed information about an online evaluation configuration, including its rules,
   * data sources, evaluators, and execution status.
   *
   * @returns Success
   *
   * @throws {@link OnlineEvaluationConfigs.GetOnlineEvaluationConfigError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOnlineEvaluationConfig(
    request: OnlineEvaluationConfigs.GetOnlineEvaluationConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<GetOnlineEvaluationConfigResponse, OnlineEvaluationConfigs.GetOnlineEvaluationConfigError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/online-evaluation-configs/{onlineEvaluationConfigId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "onlineEvaluationConfigId", value: request.onlineEvaluationConfigId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getOnlineEvaluationConfigResponseSchema },
        errorFactory: OnlineEvaluationConfigs.GetOnlineEvaluationConfigError,
      },
      options,
    );
  }

  /**
   * List Online Evaluation Configs
   *
   * @remarks
   * Lists all online evaluation configurations in the account, providing summary information about
   * each configuration's status and settings.
   *
   * @returns Success
   *
   * @throws {@link OnlineEvaluationConfigs.ListOnlineEvaluationConfigsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listOnlineEvaluationConfigs(
    request: OnlineEvaluationConfigs.ListOnlineEvaluationConfigsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListOnlineEvaluationConfigsResponse,
    OnlineEvaluationConfigs.ListOnlineEvaluationConfigsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/online-evaluation-configs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listOnlineEvaluationConfigsResponseSchema },
        errorFactory: OnlineEvaluationConfigs.ListOnlineEvaluationConfigsError,
      },
      options,
    );
  }

  /**
   * Update Online Evaluation Config
   *
   * @remarks
   * Updates an online evaluation configuration's settings, including rules, data sources,
   * evaluators, and execution status. Changes take effect immediately for ongoing evaluations.
   *
   * @returns Success
   *
   * @throws {@link OnlineEvaluationConfigs.UpdateOnlineEvaluationConfigError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateOnlineEvaluationConfig(
    request: OnlineEvaluationConfigs.UpdateOnlineEvaluationConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<
    UpdateOnlineEvaluationConfigResponse,
    OnlineEvaluationConfigs.UpdateOnlineEvaluationConfigError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/online-evaluation-configs/{onlineEvaluationConfigId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "onlineEvaluationConfigId", value: request.onlineEvaluationConfigId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => onlineEvaluationConfigsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateOnlineEvaluationConfigResponseSchema },
        errorFactory: OnlineEvaluationConfigs.UpdateOnlineEvaluationConfigError,
      },
      options,
    );
  }
}

export namespace OnlineEvaluationConfigs {
  export type CreateOnlineEvaluationConfigRequest = {
    body?: OnlineEvaluationConfigsCreateRequest;
  };

  export class CreateOnlineEvaluationConfigError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateOnlineEvaluationConfigError> = [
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
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type DeleteOnlineEvaluationConfigRequest = {
    /** The unique identifier of the online evaluation configuration to delete. */
    onlineEvaluationConfigId: string;
  };

  export class DeleteOnlineEvaluationConfigError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteOnlineEvaluationConfigError> = [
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
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type GetOnlineEvaluationConfigRequest = {
    /** The unique identifier of the online evaluation configuration to retrieve. */
    onlineEvaluationConfigId: string;
  };

  export class GetOnlineEvaluationConfigError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOnlineEvaluationConfigError> = [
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
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type ListOnlineEvaluationConfigsRequest = {
    /** The pagination token from a previous request to retrieve the next page of results. */
    nextToken?: string;
    /** The maximum number of online evaluation configurations to return in a single response. */
    maxResults?: number;
  };

  export class ListOnlineEvaluationConfigsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListOnlineEvaluationConfigsError> = [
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
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type UpdateOnlineEvaluationConfigRequest = {
    /** The unique identifier of the online evaluation configuration to update. */
    onlineEvaluationConfigId: string;
    body?: OnlineEvaluationConfigsRequest;
  };

  export class UpdateOnlineEvaluationConfigError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateOnlineEvaluationConfigError> = [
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
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }
}
