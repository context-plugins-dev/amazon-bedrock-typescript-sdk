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
  createGatewayRuleResponseSchema,
  type CreateGatewayRuleResponse,
} from "../models/create-gateway-rule-response.js";
import {
  deleteGatewayRuleResponseSchema,
  type DeleteGatewayRuleResponse,
} from "../models/delete-gateway-rule-response.js";
import {
  gatewaysRulesRequestUpdateGatewayRuleSchema,
  type GatewaysRulesRequestUpdateGatewayRule,
} from "../models/gateways-rules-request-update-gateway-rule.js";
import { gatewaysRulesRequestSchema, type GatewaysRulesRequest } from "../models/gateways-rules-request.js";
import {
  getGatewayRuleResponseSchema,
  type GetGatewayRuleResponse,
} from "../models/get-gateway-rule-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listGatewayRulesResponseSchema,
  type ListGatewayRulesResponse,
} from "../models/list-gateway-rules-response.js";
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
  updateGatewayRuleResponseSchema,
  type UpdateGatewayRuleResponse,
} from "../models/update-gateway-rule-response.js";
import type { Servers } from "../servers.js";

export class Rules {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Gateway Rule
   *
   * @remarks
   * Creates a rule for a gateway. Rules define conditions and actions that control how requests are
   * routed and processed through the gateway, including principal-based access control and
   * path-based routing.
   *
   * @returns Success
   *
   * @throws {@link Rules.CreateGatewayRuleError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createGatewayRule(
    request: Rules.CreateGatewayRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateGatewayRuleResponse, Rules.CreateGatewayRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/gateways/{gatewayIdentifier}/rules",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "gatewayIdentifier", value: request.gatewayIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => gatewaysRulesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createGatewayRuleResponseSchema },
        errorFactory: Rules.CreateGatewayRuleError,
      },
      options,
    );
  }

  /**
   * Delete Gateway Rule
   *
   * @remarks
   * Deletes a gateway rule.
   *
   * @returns Success
   *
   * @throws {@link Rules.DeleteGatewayRuleError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteGatewayRule(
    request: Rules.DeleteGatewayRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteGatewayRuleResponse, Rules.DeleteGatewayRuleError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/gateways/{gatewayIdentifier}/rules/{ruleId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "gatewayIdentifier", value: request.gatewayIdentifier, schema: s.string() },
          { name: "ruleId", value: request.ruleId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteGatewayRuleResponseSchema },
        errorFactory: Rules.DeleteGatewayRuleError,
      },
      options,
    );
  }

  /**
   * Get Gateway Rule
   *
   * @remarks
   * Retrieves detailed information about a specific gateway rule.
   *
   * @returns Success
   *
   * @throws {@link Rules.GetGatewayRuleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getGatewayRule(
    request: Rules.GetGatewayRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<GetGatewayRuleResponse, Rules.GetGatewayRuleError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/gateways/{gatewayIdentifier}/rules/{ruleId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "gatewayIdentifier", value: request.gatewayIdentifier, schema: s.string() },
          { name: "ruleId", value: request.ruleId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getGatewayRuleResponseSchema },
        errorFactory: Rules.GetGatewayRuleError,
      },
      options,
    );
  }

  /**
   * List Gateway Rules
   *
   * @remarks
   * Lists all rules for a gateway.
   *
   * @returns Success
   *
   * @throws {@link Rules.ListGatewayRulesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listGatewayRules(
    request: Rules.ListGatewayRulesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListGatewayRulesResponse, Rules.ListGatewayRulesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/gateways/{gatewayIdentifier}/rules",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "gatewayIdentifier", value: request.gatewayIdentifier, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listGatewayRulesResponseSchema },
        errorFactory: Rules.ListGatewayRulesError,
      },
      options,
    );
  }

  /**
   * Update Gateway Rule
   *
   * @remarks
   * Updates a gateway rule's priority, conditions, actions, or description.
   *
   * @returns Success
   *
   * @throws {@link Rules.UpdateGatewayRuleError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateGatewayRule(
    request: Rules.UpdateGatewayRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateGatewayRuleResponse, Rules.UpdateGatewayRuleError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/gateways/{gatewayIdentifier}/rules/{ruleId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "gatewayIdentifier", value: request.gatewayIdentifier, schema: s.string() },
          { name: "ruleId", value: request.ruleId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => gatewaysRulesRequestUpdateGatewayRuleSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateGatewayRuleResponseSchema },
        errorFactory: Rules.UpdateGatewayRuleError,
      },
      options,
    );
  }
}

export namespace Rules {
  export type CreateGatewayRuleRequest = {
    /** The identifier of the gateway to create a rule for. */
    gatewayIdentifier: string;
    body?: GatewaysRulesRequest;
  };

  export class CreateGatewayRuleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateGatewayRuleError> = [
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

  export type DeleteGatewayRuleRequest = {
    /** The identifier of the gateway containing the rule. */
    gatewayIdentifier: string;
    /** The unique identifier of the rule to delete. */
    ruleId: string;
  };

  export class DeleteGatewayRuleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteGatewayRuleError> = [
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

  export type GetGatewayRuleRequest = {
    /** The identifier of the gateway containing the rule. */
    gatewayIdentifier: string;
    /** The unique identifier of the rule to retrieve. */
    ruleId: string;
  };

  export class GetGatewayRuleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetGatewayRuleError> = [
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

  export type ListGatewayRulesRequest = {
    /** The identifier of the gateway to list rules for. */
    gatewayIdentifier: string;
    /**
     * The maximum number of results to return in the response. If the total number of results is
     * greater than this value, use the token returned in the response in the nextToken field when
     * making another request to return the next batch of results.
     */
    maxResults?: number;
    /** The pagination token from a previous request. */
    nextToken?: string;
  };

  export class ListGatewayRulesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListGatewayRulesError> = [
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

  export type UpdateGatewayRuleRequest = {
    /** The identifier of the gateway containing the rule. */
    gatewayIdentifier: string;
    /** The unique identifier of the rule to update. */
    ruleId: string;
    body?: GatewaysRulesRequestUpdateGatewayRule;
  };

  export class UpdateGatewayRuleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateGatewayRuleError> = [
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
