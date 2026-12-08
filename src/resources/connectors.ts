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
  createPaymentConnectorResponseSchema,
  type CreatePaymentConnectorResponse,
} from "../models/create-payment-connector-response.js";
import {
  deletePaymentConnectorResponseSchema,
  type DeletePaymentConnectorResponse,
} from "../models/delete-payment-connector-response.js";
import {
  getPaymentConnectorResponseSchema,
  type GetPaymentConnectorResponse,
} from "../models/get-payment-connector-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  paymentsManagersConnectorsRequestUpdatePaymentConnectorSchema,
  type PaymentsManagersConnectorsRequestUpdatePaymentConnector,
} from "../models/payments-managers-connectors-request-update-payment-connector.js";
import {
  paymentsManagersConnectorsRequestSchema,
  type PaymentsManagersConnectorsRequest,
} from "../models/payments-managers-connectors-request.js";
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
  updatePaymentConnectorResponseSchema,
  type UpdatePaymentConnectorResponse,
} from "../models/update-payment-connector-response.js";
import type { Servers } from "../servers.js";

export class Connectors {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Payment Connector
   *
   * @remarks
   * Creates a new payment connector for a payment manager. A payment connector integrates with a
   * supported payment provider to enable payment processing capabilities.
   *
   * @returns Success
   *
   * @throws {@link Connectors.CreatePaymentConnectorError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPaymentConnector(
    request: Connectors.CreatePaymentConnectorRequest,
    options?: RequestOptions,
  ): ApiPromise<CreatePaymentConnectorResponse, Connectors.CreatePaymentConnectorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/payments/managers/{paymentManagerId}/connectors",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "paymentManagerId", value: request.paymentManagerId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => paymentsManagersConnectorsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPaymentConnectorResponseSchema },
        errorFactory: Connectors.CreatePaymentConnectorError,
      },
      options,
    );
  }

  /**
   * Delete Payment Connector
   *
   * @remarks
   * Deletes a payment connector.
   *
   * @returns Success
   *
   * @throws {@link Connectors.DeletePaymentConnectorError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePaymentConnector(
    request: Connectors.DeletePaymentConnectorRequest,
    options?: RequestOptions,
  ): ApiPromise<DeletePaymentConnectorResponse, Connectors.DeletePaymentConnectorError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/payments/managers/{paymentManagerId}/connectors/{paymentConnectorId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "paymentManagerId", value: request.paymentManagerId, schema: s.string() },
          { name: "paymentConnectorId", value: request.paymentConnectorId, schema: s.string() },
        ],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deletePaymentConnectorResponseSchema },
        errorFactory: Connectors.DeletePaymentConnectorError,
      },
      options,
    );
  }

  /**
   * Get Payment Connector
   *
   * @remarks
   * Retrieves information about a specific payment connector.
   *
   * @returns Success
   *
   * @throws {@link Connectors.GetPaymentConnectorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPaymentConnector(
    request: Connectors.GetPaymentConnectorRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPaymentConnectorResponse, Connectors.GetPaymentConnectorError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/payments/managers/{paymentManagerId}/connectors/{paymentConnectorId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "paymentManagerId", value: request.paymentManagerId, schema: s.string() },
          { name: "paymentConnectorId", value: request.paymentConnectorId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPaymentConnectorResponseSchema },
        errorFactory: Connectors.GetPaymentConnectorError,
      },
      options,
    );
  }

  /**
   * Update Payment Connector
   *
   * @remarks
   * Updates an existing payment connector. This operation uses PATCH semantics, so you only need to
   * specify the fields you want to change.
   *
   * @returns Success
   *
   * @throws {@link Connectors.UpdatePaymentConnectorError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updatePaymentConnector(
    request: Connectors.UpdatePaymentConnectorRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdatePaymentConnectorResponse, Connectors.UpdatePaymentConnectorError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/payments/managers/{paymentManagerId}/connectors/{paymentConnectorId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "paymentManagerId", value: request.paymentManagerId, schema: s.string() },
          { name: "paymentConnectorId", value: request.paymentConnectorId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => paymentsManagersConnectorsRequestUpdatePaymentConnectorSchema)),
        },
      },
      {
        success: { kind: "json", schema: updatePaymentConnectorResponseSchema },
        errorFactory: Connectors.UpdatePaymentConnectorError,
      },
      options,
    );
  }
}

export namespace Connectors {
  export type CreatePaymentConnectorRequest = {
    /** The unique identifier of the payment manager to create the connector for. */
    paymentManagerId: string;
    body?: PaymentsManagersConnectorsRequest;
  };

  export class CreatePaymentConnectorError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePaymentConnectorError> = [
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

  export type DeletePaymentConnectorRequest = {
    /** The unique identifier of the parent payment manager. */
    paymentManagerId: string;
    /** The unique identifier of the payment connector to delete. */
    paymentConnectorId: string;
    /**
     * A unique, case-sensitive identifier to ensure that the API request completes no more than one
     * time. If you don't specify this field, a value is randomly generated for you. If this token
     * matches a previous request, the service ignores the request, but doesn't return an error. For
     * more information, see Ensuring idempotency.
     */
    clientToken?: string;
  };

  export class DeletePaymentConnectorError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePaymentConnectorError> = [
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
    ];
  }

  export type GetPaymentConnectorRequest = {
    /** The unique identifier of the parent payment manager. */
    paymentManagerId: string;
    /** The unique identifier of the payment connector to retrieve. */
    paymentConnectorId: string;
  };

  export class GetPaymentConnectorError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPaymentConnectorError> = [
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

  export type UpdatePaymentConnectorRequest = {
    /** The unique identifier of the parent payment manager. */
    paymentManagerId: string;
    /** The unique identifier of the payment connector to update. */
    paymentConnectorId: string;
    body?: PaymentsManagersConnectorsRequestUpdatePaymentConnector;
  };

  export class UpdatePaymentConnectorError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePaymentConnectorError> = [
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
