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
  getPolicyGenerationResponseSchema,
  type GetPolicyGenerationResponse,
} from "../models/get-policy-generation-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listPolicyGenerationsResponseSchema,
  type ListPolicyGenerationsResponse,
} from "../models/list-policy-generations-response.js";
import {
  policyEnginesPolicyGenerationsRequestSchema,
  type PolicyEnginesPolicyGenerationsRequest,
} from "../models/policy-engines-policy-generations-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  startPolicyGenerationResponseSchema,
  type StartPolicyGenerationResponse,
} from "../models/start-policy-generation-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class PolicyGenerations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Policy Generation
   *
   * @remarks
   * Retrieves information about a policy generation request within the AgentCore Policy system.
   * Policy generation converts natural language descriptions into Dogwood policy statements using
   * AI-powered translation, enabling non-technical users to create policies.
   *
   * @returns Success
   *
   * @throws {@link PolicyGenerations.GetPolicyGenerationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPolicyGeneration(
    request: PolicyGenerations.GetPolicyGenerationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPolicyGenerationResponse, PolicyGenerations.GetPolicyGenerationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/policy-engines/{policyEngineId}/policy-generations/{policyGenerationId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "policyGenerationId", value: request.policyGenerationId, schema: s.string() },
          { name: "policyEngineId", value: request.policyEngineId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPolicyGenerationResponseSchema },
        errorFactory: PolicyGenerations.GetPolicyGenerationError,
      },
      options,
    );
  }

  /**
   * List Policy Generations
   *
   * @remarks
   * Retrieves a list of policy generation requests within the AgentCore Policy system. This
   * operation supports pagination and filtering to help track and manage AI-powered policy
   * generation operations.
   *
   * @returns Success
   *
   * @throws {@link PolicyGenerations.ListPolicyGenerationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPolicyGenerations(
    request: PolicyGenerations.ListPolicyGenerationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPolicyGenerationsResponse, PolicyGenerations.ListPolicyGenerationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/policy-engines/{policyEngineId}/policy-generations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "policyEngineId", value: request.policyEngineId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPolicyGenerationsResponseSchema },
        errorFactory: PolicyGenerations.ListPolicyGenerationsError,
      },
      options,
    );
  }

  /**
   * Start Policy Generation
   *
   * @remarks
   * Initiates the AI-powered generation of Dogwood policies from natural language descriptions
   * within the AgentCore Policy system. This feature enables both technical and non-technical users
   * to create policies by describing their authorization requirements in plain English, which is
   * then automatically translated into formal Dogwood policy statements. The generation process
   * analyzes the natural language input along with the Gateway's tool context to produce validated
   * policy options. Generated policy assets are automatically deleted after 7 days, so you should
   * review and create policies from the generated assets within this timeframe. Once created,
   * policies are permanent and not subject to this expiration. Generated policies should be
   * reviewed and tested in log-only mode before deploying to production. Use this when you want to
   * describe policy intent naturally rather than learning Dogwood syntax, though generated policies
   * may require refinement for complex scenarios.
   *
   * @returns Success
   *
   * @throws {@link PolicyGenerations.StartPolicyGenerationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startPolicyGeneration(
    request: PolicyGenerations.StartPolicyGenerationRequest,
    options?: RequestOptions,
  ): ApiPromise<StartPolicyGenerationResponse, PolicyGenerations.StartPolicyGenerationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/policy-engines/{policyEngineId}/policy-generations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "policyEngineId", value: request.policyEngineId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => policyEnginesPolicyGenerationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startPolicyGenerationResponseSchema },
        errorFactory: PolicyGenerations.StartPolicyGenerationError,
      },
      options,
    );
  }
}

export namespace PolicyGenerations {
  export type GetPolicyGenerationRequest = {
    /**
     * The unique identifier of the policy generation request to be retrieved. This must be a valid
     * generation ID from a previous StartPolicyGeneration call.
     */
    policyGenerationId: string;
    /**
     * The identifier of the policy engine associated with the policy generation request. This
     * provides the context for the generation operation and schema validation.
     */
    policyEngineId: string;
  };

  export class GetPolicyGenerationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPolicyGenerationError> = [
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

  export type ListPolicyGenerationsRequest = {
    /** The identifier of the policy engine whose policy generations to retrieve. */
    policyEngineId: string;
    /**
     * A pagination token for retrieving additional policy generations when results are paginated.
     */
    nextToken?: string;
    /** The maximum number of policy generations to return in a single response. */
    maxResults?: number;
  };

  export class ListPolicyGenerationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPolicyGenerationsError> = [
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

  export type StartPolicyGenerationRequest = {
    /**
     * The identifier of the policy engine that provides the context for policy generation. This
     * engine's schema and tool context are used to ensure generated policies are valid and
     * applicable.
     */
    policyEngineId: string;
    body?: PolicyEnginesPolicyGenerationsRequest;
  };

  export class StartPolicyGenerationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartPolicyGenerationError> = [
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
