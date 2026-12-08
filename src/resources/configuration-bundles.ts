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
import {
  configurationBundlesCreateRequestSchema,
  type ConfigurationBundlesCreateRequest,
} from "../models/configuration-bundles-create-request.js";
import {
  configurationBundlesRequestSchema,
  type ConfigurationBundlesRequest,
} from "../models/configuration-bundles-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createConfigurationBundleResponseSchema,
  type CreateConfigurationBundleResponse,
} from "../models/create-configuration-bundle-response.js";
import {
  deleteConfigurationBundleResponseSchema,
  type DeleteConfigurationBundleResponse,
} from "../models/delete-configuration-bundle-response.js";
import {
  getConfigurationBundleResponseSchema,
  type GetConfigurationBundleResponse,
} from "../models/get-configuration-bundle-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listConfigurationBundlesResponseSchema,
  type ListConfigurationBundlesResponse,
} from "../models/list-configuration-bundles-response.js";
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
  updateConfigurationBundleResponseSchema,
  type UpdateConfigurationBundleResponse,
} from "../models/update-configuration-bundle-response.js";
import type { Servers } from "../servers.js";

export class ConfigurationBundles {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Configuration Bundle
   *
   * @remarks
   * Creates a new configuration bundle resource. A configuration bundle stores versioned component
   * configurations for agent evaluation workflows.
   *
   * @returns Success
   *
   * @throws {@link ConfigurationBundles.CreateConfigurationBundleError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createConfigurationBundle(
    request: ConfigurationBundles.CreateConfigurationBundleRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateConfigurationBundleResponse, ConfigurationBundles.CreateConfigurationBundleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/configuration-bundles/create"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => configurationBundlesCreateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createConfigurationBundleResponseSchema },
        errorFactory: ConfigurationBundles.CreateConfigurationBundleError,
      },
      options,
    );
  }

  /**
   * Delete Configuration Bundle
   *
   * @remarks
   * Deletes a configuration bundle and all of its versions.
   *
   * @returns Success
   *
   * @throws {@link ConfigurationBundles.DeleteConfigurationBundleError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteConfigurationBundle(
    request: ConfigurationBundles.DeleteConfigurationBundleRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteConfigurationBundleResponse, ConfigurationBundles.DeleteConfigurationBundleError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/configuration-bundles/{bundleId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "bundleId", value: request.bundleId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteConfigurationBundleResponseSchema },
        errorFactory: ConfigurationBundles.DeleteConfigurationBundleError,
      },
      options,
    );
  }

  /**
   * Get Configuration Bundle
   *
   * @remarks
   * Gets the latest version of a configuration bundle. By default, returns the latest version on
   * the mainline branch. Use GetConfigurationBundleVersion to retrieve a specific historical
   * version.
   *
   * @returns Success
   *
   * @throws {@link ConfigurationBundles.GetConfigurationBundleError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getConfigurationBundle(
    request: ConfigurationBundles.GetConfigurationBundleRequest,
    options?: RequestOptions,
  ): ApiPromise<GetConfigurationBundleResponse, ConfigurationBundles.GetConfigurationBundleError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/configuration-bundles/{bundleId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "bundleId", value: request.bundleId, schema: s.string() }],
        query: [{ name: "branchName", value: request.branchName, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getConfigurationBundleResponseSchema },
        errorFactory: ConfigurationBundles.GetConfigurationBundleError,
      },
      options,
    );
  }

  /**
   * List Configuration Bundles
   *
   * @remarks
   * Lists all configuration bundles in the account.
   *
   * @returns Success
   *
   * @throws {@link ConfigurationBundles.ListConfigurationBundlesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listConfigurationBundles(
    request: ConfigurationBundles.ListConfigurationBundlesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListConfigurationBundlesResponse, ConfigurationBundles.ListConfigurationBundlesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/configuration-bundles"),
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
        success: { kind: "json", schema: listConfigurationBundlesResponseSchema },
        errorFactory: ConfigurationBundles.ListConfigurationBundlesError,
      },
      options,
    );
  }

  /**
   * Update Configuration Bundle
   *
   * @remarks
   * Updates a configuration bundle by creating a new version with the specified changes. Each
   * update creates a new version in the version history.
   *
   * @returns Success
   *
   * @throws {@link ConfigurationBundles.UpdateConfigurationBundleError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateConfigurationBundle(
    request: ConfigurationBundles.UpdateConfigurationBundleRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateConfigurationBundleResponse, ConfigurationBundles.UpdateConfigurationBundleError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/configuration-bundles/{bundleId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "bundleId", value: request.bundleId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => configurationBundlesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateConfigurationBundleResponseSchema },
        errorFactory: ConfigurationBundles.UpdateConfigurationBundleError,
      },
      options,
    );
  }
}

export namespace ConfigurationBundles {
  export type CreateConfigurationBundleRequest = {
    body?: ConfigurationBundlesCreateRequest;
  };

  export class CreateConfigurationBundleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateConfigurationBundleError> = [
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

  export type DeleteConfigurationBundleRequest = {
    /** The unique identifier of the configuration bundle to delete. */
    bundleId: string;
  };

  export class DeleteConfigurationBundleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConfigurationBundleError> = [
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

  export type GetConfigurationBundleRequest = {
    /** The unique identifier of the configuration bundle to retrieve. */
    bundleId: string;
    /**
     * The branch name to get the latest version from. If not specified, returns the latest version
     * on the mainline branch.
     */
    branchName?: string;
  };

  export class GetConfigurationBundleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetConfigurationBundleError> = [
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

  export type ListConfigurationBundlesRequest = {
    /**
     * If the total number of results is greater than the maxResults value provided in the request,
     * enter the token returned in the nextToken field in the response in this field to return the
     * next batch of results.
     */
    nextToken?: string;
    /**
     * The maximum number of results to return in the response. If the total number of results is
     * greater than this value, use the token returned in the response in the nextToken field when
     * making another request to return the next batch of results.
     */
    maxResults?: number;
  };

  export class ListConfigurationBundlesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListConfigurationBundlesError> = [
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

  export type UpdateConfigurationBundleRequest = {
    /** The unique identifier of the configuration bundle to update. */
    bundleId: string;
    body?: ConfigurationBundlesRequest;
  };

  export class UpdateConfigurationBundleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateConfigurationBundleError> = [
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
}
