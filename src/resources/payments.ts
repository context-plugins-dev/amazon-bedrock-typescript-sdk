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
  bedrockAgentcoreValidationExceptionSchema,
  type BedrockAgentcoreValidationException,
} from "../models/bedrock-agentcore-validation-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createPaymentInstrumentResponseSchema,
  type CreatePaymentInstrumentResponse,
} from "../models/create-payment-instrument-response.js";
import {
  createPaymentManagerResponseSchema,
  type CreatePaymentManagerResponse,
} from "../models/create-payment-manager-response.js";
import {
  createPaymentSessionResponseSchema,
  type CreatePaymentSessionResponse,
} from "../models/create-payment-session-response.js";
import {
  deletePaymentInstrumentResponseSchema,
  type DeletePaymentInstrumentResponse,
} from "../models/delete-payment-instrument-response.js";
import {
  deletePaymentManagerResponseSchema,
  type DeletePaymentManagerResponse,
} from "../models/delete-payment-manager-response.js";
import {
  deletePaymentSessionResponseSchema,
  type DeletePaymentSessionResponse,
} from "../models/delete-payment-session-response.js";
import {
  getPaymentInstrumentBalanceResponseSchema,
  type GetPaymentInstrumentBalanceResponse,
} from "../models/get-payment-instrument-balance-response.js";
import {
  getPaymentInstrumentResponseSchema,
  type GetPaymentInstrumentResponse,
} from "../models/get-payment-instrument-response.js";
import {
  getPaymentManagerResponseSchema,
  type GetPaymentManagerResponse,
} from "../models/get-payment-manager-response.js";
import {
  getPaymentSessionResponseSchema,
  type GetPaymentSessionResponse,
} from "../models/get-payment-session-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listPaymentInstrumentsResponseSchema,
  type ListPaymentInstrumentsResponse,
} from "../models/list-payment-instruments-response.js";
import {
  listPaymentManagersResponseSchema,
  type ListPaymentManagersResponse,
} from "../models/list-payment-managers-response.js";
import {
  listPaymentSessionsResponseSchema,
  type ListPaymentSessionsResponse,
} from "../models/list-payment-sessions-response.js";
import {
  paymentsCreatePaymentInstrumentRequestSchema,
  type PaymentsCreatePaymentInstrumentRequest,
} from "../models/payments-create-payment-instrument-request.js";
import {
  paymentsCreatePaymentSessionRequestSchema,
  type PaymentsCreatePaymentSessionRequest,
} from "../models/payments-create-payment-session-request.js";
import {
  paymentsDeletePaymentInstrumentRequestSchema,
  type PaymentsDeletePaymentInstrumentRequest,
} from "../models/payments-delete-payment-instrument-request.js";
import {
  paymentsDeletePaymentSessionRequestSchema,
  type PaymentsDeletePaymentSessionRequest,
} from "../models/payments-delete-payment-session-request.js";
import {
  paymentsGetPaymentInstrumentBalanceRequestSchema,
  type PaymentsGetPaymentInstrumentBalanceRequest,
} from "../models/payments-get-payment-instrument-balance-request.js";
import {
  paymentsGetPaymentInstrumentRequestSchema,
  type PaymentsGetPaymentInstrumentRequest,
} from "../models/payments-get-payment-instrument-request.js";
import {
  paymentsGetPaymentSessionRequestSchema,
  type PaymentsGetPaymentSessionRequest,
} from "../models/payments-get-payment-session-request.js";
import {
  paymentsListPaymentInstrumentsRequestSchema,
  type PaymentsListPaymentInstrumentsRequest,
} from "../models/payments-list-payment-instruments-request.js";
import {
  paymentsListPaymentSessionsRequestSchema,
  type PaymentsListPaymentSessionsRequest,
} from "../models/payments-list-payment-sessions-request.js";
import {
  paymentsManagersRequestUpdatePaymentManagerSchema,
  type PaymentsManagersRequestUpdatePaymentManager,
} from "../models/payments-managers-request-update-payment-manager.js";
import {
  paymentsManagersRequestSchema,
  type PaymentsManagersRequest,
} from "../models/payments-managers-request.js";
import {
  paymentsProcessPaymentRequestSchema,
  type PaymentsProcessPaymentRequest,
} from "../models/payments-process-payment-request.js";
import {
  processPaymentResponseSchema,
  type ProcessPaymentResponse,
} from "../models/process-payment-response.js";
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
  updatePaymentManagerResponseSchema,
  type UpdatePaymentManagerResponse,
} from "../models/update-payment-manager-response.js";
import type { Servers } from "../servers.js";

export class Payments {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Payment Instrument
   *
   * @remarks
   * Create a new payment instrument for a connector.
   *
   * @returns Success
   *
   * @throws {@link Payments.CreatePaymentInstrumentError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPaymentInstrument(
    request: Payments.CreatePaymentInstrumentRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreatePaymentInstrumentResponse, Payments.CreatePaymentInstrumentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/payments/createPaymentInstrument"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
            value: request.xAmznBedrockAgentCorePaymentsUserId,
            schema: s.optional(s.string()),
          },
          {
            name: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
            value: request.xAmznBedrockAgentCorePaymentsAgentName,
            schema: s.optional(s.string()),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => paymentsCreatePaymentInstrumentRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPaymentInstrumentResponseSchema },
        errorFactory: Payments.CreatePaymentInstrumentError,
      },
      options,
    );
  }

  /**
   * Create Payment Manager
   *
   * @remarks
   * Creates a new payment manager in your Amazon Web Services account. A payment manager serves as
   * the top-level resource for managing payment processing capabilities, including payment
   * connectors that integrate with supported payment providers. If you specify CUSTOM_JWT as the
   * authorizerType, you must provide an authorizerConfiguration.
   *
   * @returns Success
   *
   * @throws {@link Payments.CreatePaymentManagerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPaymentManager(
    request: Payments.CreatePaymentManagerRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreatePaymentManagerResponse, Payments.CreatePaymentManagerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/payments/managers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => paymentsManagersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPaymentManagerResponseSchema },
        errorFactory: Payments.CreatePaymentManagerError,
      },
      options,
    );
  }

  /**
   * Create Payment Session
   *
   * @remarks
   * Create a new payment session.
   *
   * @returns Success
   *
   * @throws {@link Payments.CreatePaymentSessionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPaymentSession(
    request: Payments.CreatePaymentSessionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreatePaymentSessionResponse, Payments.CreatePaymentSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/payments/createPaymentSession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
            value: request.xAmznBedrockAgentCorePaymentsUserId,
            schema: s.optional(s.string()),
          },
          {
            name: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
            value: request.xAmznBedrockAgentCorePaymentsAgentName,
            schema: s.optional(s.string()),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => paymentsCreatePaymentSessionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPaymentSessionResponseSchema },
        errorFactory: Payments.CreatePaymentSessionError,
      },
      options,
    );
  }

  /**
   * Delete Payment Instrument
   *
   * @remarks
   * Deletes a payment instrument. This is a soft delete operation that preserves the record for
   * audit and compliance purposes.
   *
   * @returns Success
   *
   * @throws {@link Payments.DeletePaymentInstrumentError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePaymentInstrument(
    request: Payments.DeletePaymentInstrumentRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DeletePaymentInstrumentResponse, Payments.DeletePaymentInstrumentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/payments/deletePaymentInstrument"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
            value: request.xAmznBedrockAgentCorePaymentsUserId,
            schema: s.optional(s.string()),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => paymentsDeletePaymentInstrumentRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: deletePaymentInstrumentResponseSchema },
        errorFactory: Payments.DeletePaymentInstrumentError,
      },
      options,
    );
  }

  /**
   * Delete Payment Manager
   *
   * @remarks
   * Deletes a payment manager. All payment connectors associated with the payment manager must be
   * deleted before the payment manager can be deleted. This operation initiates the deletion
   * process asynchronously.
   *
   * @returns Success
   *
   * @throws {@link Payments.DeletePaymentManagerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePaymentManager(
    request: Payments.DeletePaymentManagerRequest,
    options?: RequestOptions,
  ): ApiPromise<DeletePaymentManagerResponse, Payments.DeletePaymentManagerError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/payments/managers/{paymentManagerId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "paymentManagerId", value: request.paymentManagerId, schema: s.string() }],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deletePaymentManagerResponseSchema },
        errorFactory: Payments.DeletePaymentManagerError,
      },
      options,
    );
  }

  /**
   * Delete Payment Session
   *
   * @remarks
   * Deletes a payment session. This permanently removes the payment session record.
   *
   * @returns Success
   *
   * @throws {@link Payments.DeletePaymentSessionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePaymentSession(
    request: Payments.DeletePaymentSessionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DeletePaymentSessionResponse, Payments.DeletePaymentSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/payments/deletePaymentSession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
            value: request.xAmznBedrockAgentCorePaymentsUserId,
            schema: s.optional(s.string()),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => paymentsDeletePaymentSessionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: deletePaymentSessionResponseSchema },
        errorFactory: Payments.DeletePaymentSessionError,
      },
      options,
    );
  }

  /**
   * Get Payment Instrument
   *
   * @remarks
   * Get a payment instrument by ID.
   *
   * @returns Success
   *
   * @throws {@link Payments.GetPaymentInstrumentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPaymentInstrument(
    request: Payments.GetPaymentInstrumentRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetPaymentInstrumentResponse, Payments.GetPaymentInstrumentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/payments/getPaymentInstrument"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
            value: request.xAmznBedrockAgentCorePaymentsUserId,
            schema: s.optional(s.string()),
          },
          {
            name: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
            value: request.xAmznBedrockAgentCorePaymentsAgentName,
            schema: s.optional(s.string()),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => paymentsGetPaymentInstrumentRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getPaymentInstrumentResponseSchema },
        errorFactory: Payments.GetPaymentInstrumentError,
      },
      options,
    );
  }

  /**
   * Get Payment Instrument Balance
   *
   * @remarks
   * Get the balance of a payment instrument.
   *
   * @returns Success
   *
   * @throws {@link Payments.GetPaymentInstrumentBalanceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPaymentInstrumentBalance(
    request: Payments.GetPaymentInstrumentBalanceRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetPaymentInstrumentBalanceResponse, Payments.GetPaymentInstrumentBalanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/payments/getPaymentInstrumentBalance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
            value: request.xAmznBedrockAgentCorePaymentsUserId,
            schema: s.optional(s.string()),
          },
          {
            name: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
            value: request.xAmznBedrockAgentCorePaymentsAgentName,
            schema: s.optional(s.string()),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => paymentsGetPaymentInstrumentBalanceRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getPaymentInstrumentBalanceResponseSchema },
        errorFactory: Payments.GetPaymentInstrumentBalanceError,
      },
      options,
    );
  }

  /**
   * Get Payment Manager
   *
   * @remarks
   * Retrieves information about a specific payment manager.
   *
   * @returns Success
   *
   * @throws {@link Payments.GetPaymentManagerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPaymentManager(
    request: Payments.GetPaymentManagerRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPaymentManagerResponse, Payments.GetPaymentManagerError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/payments/managers/{paymentManagerId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "paymentManagerId", value: request.paymentManagerId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPaymentManagerResponseSchema },
        errorFactory: Payments.GetPaymentManagerError,
      },
      options,
    );
  }

  /**
   * Get Payment Session
   *
   * @remarks
   * Get a payment session.
   *
   * @returns Success
   *
   * @throws {@link Payments.GetPaymentSessionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPaymentSession(
    request: Payments.GetPaymentSessionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetPaymentSessionResponse, Payments.GetPaymentSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/payments/getPaymentSession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
            value: request.xAmznBedrockAgentCorePaymentsUserId,
            schema: s.optional(s.string()),
          },
          {
            name: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
            value: request.xAmznBedrockAgentCorePaymentsAgentName,
            schema: s.optional(s.string()),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => paymentsGetPaymentSessionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getPaymentSessionResponseSchema },
        errorFactory: Payments.GetPaymentSessionError,
      },
      options,
    );
  }

  /**
   * List Payment Instruments
   *
   * @remarks
   * List payment instruments for a manager.
   *
   * @returns Success
   *
   * @throws {@link Payments.ListPaymentInstrumentsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPaymentInstruments(
    request: Payments.ListPaymentInstrumentsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListPaymentInstrumentsResponse, Payments.ListPaymentInstrumentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/payments/listPaymentInstruments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
            value: request.xAmznBedrockAgentCorePaymentsUserId,
            schema: s.optional(s.string()),
          },
          {
            name: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
            value: request.xAmznBedrockAgentCorePaymentsAgentName,
            schema: s.optional(s.string()),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => paymentsListPaymentInstrumentsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listPaymentInstrumentsResponseSchema },
        errorFactory: Payments.ListPaymentInstrumentsError,
      },
      options,
    );
  }

  /**
   * List Payment Managers
   *
   * @remarks
   * Lists all payment managers in the account.
   *
   * @returns Success
   *
   * @throws {@link Payments.ListPaymentManagersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPaymentManagers(
    request: Payments.ListPaymentManagersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListPaymentManagersResponse, Payments.ListPaymentManagersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/payments/managers-list"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPaymentManagersResponseSchema },
        errorFactory: Payments.ListPaymentManagersError,
      },
      options,
    );
  }

  /**
   * List Payment Sessions
   *
   * @remarks
   * List payment sessions.
   *
   * @returns Success
   *
   * @throws {@link Payments.ListPaymentSessionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPaymentSessions(
    request: Payments.ListPaymentSessionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListPaymentSessionsResponse, Payments.ListPaymentSessionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/payments/listPaymentSessions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
            value: request.xAmznBedrockAgentCorePaymentsUserId,
            schema: s.optional(s.string()),
          },
          {
            name: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
            value: request.xAmznBedrockAgentCorePaymentsAgentName,
            schema: s.optional(s.string()),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => paymentsListPaymentSessionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listPaymentSessionsResponseSchema },
        errorFactory: Payments.ListPaymentSessionsError,
      },
      options,
    );
  }

  /**
   * Process Payment
   *
   * @remarks
   * Processes a payment using a payment instrument within a payment session.
   *
   * @returns Success
   *
   * @throws {@link Payments.ProcessPaymentError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  processPayment(
    request: Payments.ProcessPaymentRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ProcessPaymentResponse, Payments.ProcessPaymentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/payments/processPayment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amzn-Bedrock-AgentCore-Payments-User-Id",
            value: request.xAmznBedrockAgentCorePaymentsUserId,
            schema: s.optional(s.string()),
          },
          {
            name: "X-Amzn-Bedrock-AgentCore-Payments-Agent-Name",
            value: request.xAmznBedrockAgentCorePaymentsAgentName,
            schema: s.optional(s.string()),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => paymentsProcessPaymentRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: processPaymentResponseSchema },
        errorFactory: Payments.ProcessPaymentError,
      },
      options,
    );
  }

  /**
   * Update Payment Manager
   *
   * @remarks
   * Updates an existing payment manager. This operation uses PATCH semantics, so you only need to
   * specify the fields you want to change.
   *
   * @returns Success
   *
   * @throws {@link Payments.UpdatePaymentManagerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updatePaymentManager(
    request: Payments.UpdatePaymentManagerRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdatePaymentManagerResponse, Payments.UpdatePaymentManagerError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/payments/managers/{paymentManagerId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "paymentManagerId", value: request.paymentManagerId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => paymentsManagersRequestUpdatePaymentManagerSchema)),
        },
      },
      {
        success: { kind: "json", schema: updatePaymentManagerResponseSchema },
        errorFactory: Payments.UpdatePaymentManagerError,
      },
      options,
    );
  }
}

export namespace Payments {
  export type CreatePaymentInstrumentRequest = {
    /** The user ID associated with this payment instrument. */
    xAmznBedrockAgentCorePaymentsUserId?: string;
    /** The agent name associated with this request, used for observability. */
    xAmznBedrockAgentCorePaymentsAgentName?: string;
    body?: PaymentsCreatePaymentInstrumentRequest;
  };

  export class CreatePaymentInstrumentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePaymentInstrumentError> = [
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
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type CreatePaymentManagerRequest = {
    body?: PaymentsManagersRequest;
  };

  export class CreatePaymentManagerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePaymentManagerError> = [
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

  export type CreatePaymentSessionRequest = {
    /** The user ID associated with this payment session. */
    xAmznBedrockAgentCorePaymentsUserId?: string;
    /** The agent name associated with this request, used for observability. */
    xAmznBedrockAgentCorePaymentsAgentName?: string;
    body?: PaymentsCreatePaymentSessionRequest;
  };

  export class CreatePaymentSessionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePaymentSessionError> = [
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
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type DeletePaymentInstrumentRequest = {
    /** The user ID making the delete request. Must match the instrument's userId. */
    xAmznBedrockAgentCorePaymentsUserId?: string;
    body?: PaymentsDeletePaymentInstrumentRequest;
  };

  export class DeletePaymentInstrumentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePaymentInstrumentError> = [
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
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type DeletePaymentManagerRequest = {
    /** The unique identifier of the payment manager to delete. */
    paymentManagerId: string;
    /**
     * A unique, case-sensitive identifier to ensure that the API request completes no more than one
     * time. If you don't specify this field, a value is randomly generated for you. If this token
     * matches a previous request, the service ignores the request, but doesn't return an error. For
     * more information, see Ensuring idempotency.
     */
    clientToken?: string;
  };

  export class DeletePaymentManagerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePaymentManagerError> = [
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

  export type DeletePaymentSessionRequest = {
    /** The user ID making the delete request. Must match the session's userId. */
    xAmznBedrockAgentCorePaymentsUserId?: string;
    body?: PaymentsDeletePaymentSessionRequest;
  };

  export class DeletePaymentSessionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePaymentSessionError> = [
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
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type GetPaymentInstrumentRequest = {
    /** The user ID associated with this payment instrument. */
    xAmznBedrockAgentCorePaymentsUserId?: string;
    /** The agent name associated with this request, used for observability. */
    xAmznBedrockAgentCorePaymentsAgentName?: string;
    body?: PaymentsGetPaymentInstrumentRequest;
  };

  export class GetPaymentInstrumentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPaymentInstrumentError> = [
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
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type GetPaymentInstrumentBalanceRequest = {
    /** The user ID associated with this payment instrument. */
    xAmznBedrockAgentCorePaymentsUserId?: string;
    /** The agent name associated with this request, used for observability. */
    xAmznBedrockAgentCorePaymentsAgentName?: string;
    body?: PaymentsGetPaymentInstrumentBalanceRequest;
  };

  export class GetPaymentInstrumentBalanceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPaymentInstrumentBalanceError> = [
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
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type GetPaymentManagerRequest = {
    /** The unique identifier of the payment manager to retrieve. */
    paymentManagerId: string;
  };

  export class GetPaymentManagerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPaymentManagerError> = [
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

  export type GetPaymentSessionRequest = {
    /** The user ID associated with this payment session. */
    xAmznBedrockAgentCorePaymentsUserId?: string;
    /** The agent name associated with this request, used for observability. */
    xAmznBedrockAgentCorePaymentsAgentName?: string;
    body?: PaymentsGetPaymentSessionRequest;
  };

  export class GetPaymentSessionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPaymentSessionError> = [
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
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type ListPaymentInstrumentsRequest = {
    /** The user ID associated with the payment instruments. */
    xAmznBedrockAgentCorePaymentsUserId?: string;
    /** The agent name associated with this request, used for observability. */
    xAmznBedrockAgentCorePaymentsAgentName?: string;
    body?: PaymentsListPaymentInstrumentsRequest;
  };

  export class ListPaymentInstrumentsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPaymentInstrumentsError> = [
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
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type ListPaymentManagersRequest = {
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

  export class ListPaymentManagersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPaymentManagersError> = [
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

  export type ListPaymentSessionsRequest = {
    /** The user ID associated with the payment sessions. */
    xAmznBedrockAgentCorePaymentsUserId?: string;
    /** The agent name associated with this request, used for observability. */
    xAmznBedrockAgentCorePaymentsAgentName?: string;
    body?: PaymentsListPaymentSessionsRequest;
  };

  export class ListPaymentSessionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPaymentSessionsError> = [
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
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type ProcessPaymentRequest = {
    /** The user ID associated with this payment. */
    xAmznBedrockAgentCorePaymentsUserId?: string;
    /** The agent name associated with this request, used for observability. */
    xAmznBedrockAgentCorePaymentsAgentName?: string;
    body?: PaymentsProcessPaymentRequest;
  };

  export class ProcessPaymentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ProcessPaymentError> = [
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
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type UpdatePaymentManagerRequest = {
    /** The unique identifier of the payment manager to update. */
    paymentManagerId: string;
    body?: PaymentsManagersRequestUpdatePaymentManager;
  };

  export class UpdatePaymentManagerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePaymentManagerError> = [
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
