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
  browserProfilesRequestListBrowserProfilesSchema,
  type BrowserProfilesRequestListBrowserProfiles,
} from "../models/browser-profiles-request-list-browser-profiles.js";
import {
  browserProfilesRequestSchema,
  type BrowserProfilesRequest,
} from "../models/browser-profiles-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createBrowserProfileResponseSchema,
  type CreateBrowserProfileResponse,
} from "../models/create-browser-profile-response.js";
import {
  deleteBrowserProfileResponseSchema,
  type DeleteBrowserProfileResponse,
} from "../models/delete-browser-profile-response.js";
import {
  getBrowserProfileResponseSchema,
  type GetBrowserProfileResponse,
} from "../models/get-browser-profile-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listBrowserProfilesResponseSchema,
  type ListBrowserProfilesResponse,
} from "../models/list-browser-profiles-response.js";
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

export class BrowserProfiles {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Browser Profile
   *
   * @remarks
   * Creates a browser profile in Amazon Bedrock AgentCore. A browser profile stores persistent
   * browser data such as cookies, local storage, session storage, and browsing history that can be
   * saved from browser sessions and reused in subsequent sessions.
   *
   * @returns Success
   *
   * @throws {@link BrowserProfiles.CreateBrowserProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createBrowserProfile(
    request: BrowserProfiles.CreateBrowserProfileRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateBrowserProfileResponse, BrowserProfiles.CreateBrowserProfileError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/browser-profiles"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => browserProfilesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createBrowserProfileResponseSchema },
        errorFactory: BrowserProfiles.CreateBrowserProfileError,
      },
      options,
    );
  }

  /**
   * Delete Browser Profile
   *
   * @remarks
   * Deletes a browser profile.
   *
   * @returns Success
   *
   * @throws {@link BrowserProfiles.DeleteBrowserProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteBrowserProfile(
    request: BrowserProfiles.DeleteBrowserProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteBrowserProfileResponse, BrowserProfiles.DeleteBrowserProfileError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/browser-profiles/{profileId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "profileId", value: request.profileId, schema: s.string() }],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteBrowserProfileResponseSchema },
        errorFactory: BrowserProfiles.DeleteBrowserProfileError,
      },
      options,
    );
  }

  /**
   * Get Browser Profile
   *
   * @remarks
   * Gets information about a browser profile.
   *
   * @returns Success
   *
   * @throws {@link BrowserProfiles.GetBrowserProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBrowserProfile(
    request: BrowserProfiles.GetBrowserProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<GetBrowserProfileResponse, BrowserProfiles.GetBrowserProfileError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/browser-profiles/{profileId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "profileId", value: request.profileId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getBrowserProfileResponseSchema },
        errorFactory: BrowserProfiles.GetBrowserProfileError,
      },
      options,
    );
  }

  /**
   * List Browser Profiles
   *
   * @remarks
   * Lists all browser profiles in your account.
   *
   * @returns Success
   *
   * @throws {@link BrowserProfiles.ListBrowserProfilesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listBrowserProfiles(
    request: BrowserProfiles.ListBrowserProfilesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListBrowserProfilesResponse, BrowserProfiles.ListBrowserProfilesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/browser-profiles"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => browserProfilesRequestListBrowserProfilesSchema)),
        },
      },
      {
        success: { kind: "json", schema: listBrowserProfilesResponseSchema },
        errorFactory: BrowserProfiles.ListBrowserProfilesError,
      },
      options,
    );
  }
}

export namespace BrowserProfiles {
  export type CreateBrowserProfileRequest = {
    body?: BrowserProfilesRequest;
  };

  export class CreateBrowserProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateBrowserProfileError> = [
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

  export type DeleteBrowserProfileRequest = {
    /** The unique identifier of the browser profile to delete. */
    profileId: string;
    /** A unique, case-sensitive identifier to ensure idempotency of the request. */
    clientToken?: string;
  };

  export class DeleteBrowserProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBrowserProfileError> = [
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

  export type GetBrowserProfileRequest = {
    /** The unique identifier of the browser profile to retrieve. */
    profileId: string;
  };

  export class GetBrowserProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBrowserProfileError> = [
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

  export type ListBrowserProfilesRequest = {
    /** The maximum number of results to return in the response. */
    maxResults?: number;
    /** A token to retrieve the next page of results. */
    nextToken?: string;
    body?: BrowserProfilesRequestListBrowserProfiles;
  };

  export class ListBrowserProfilesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBrowserProfilesError> = [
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
}
