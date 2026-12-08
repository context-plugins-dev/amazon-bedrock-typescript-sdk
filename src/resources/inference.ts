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
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { invokeModelResponseSchema, type InvokeModelResponse } from "../models/invoke-model-response.js";
import {
  invokeModelWithResponseStreamResponseSchema,
  type InvokeModelWithResponseStreamResponse,
} from "../models/invoke-model-with-response-stream-response.js";
import { modelErrorExceptionSchema, type ModelErrorException } from "../models/model-error-exception.js";
import {
  modelNotReadyExceptionSchema,
  type ModelNotReadyException,
} from "../models/model-not-ready-exception.js";
import {
  modelTimeoutExceptionSchema,
  type ModelTimeoutException,
} from "../models/model-timeout-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  xAmznBedrockPerformanceConfigLatencySchema,
  type XAmznBedrockPerformanceConfigLatency,
} from "../models/xamzn-bedrock-performance-config-latency.js";
import {
  xAmznBedrockServiceTierSchema,
  type XAmznBedrockServiceTier,
} from "../models/xamzn-bedrock-service-tier.js";
import { xAmznBedrockTraceSchema, type XAmznBedrockTrace } from "../models/xamzn-bedrock-trace.js";
import type { Servers } from "../servers.js";

export class Inference {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Invoke Model
   *
   * @remarks
   * Invokes the specified Amazon Bedrock model to run inference using the prompt and inference
   * parameters provided in the request body. You use model inference to generate text, images, and
   * embeddings. For example code, see Invoke model code examples in the Amazon Bedrock User Guide.
   * This operation requires permission for the bedrock:InvokeModel action. To deny all inference
   * access to resources that you specify in the modelId field, you need to deny access to the
   * bedrock:InvokeModel and bedrock:InvokeModelWithResponseStream actions. Doing this also denies
   * access to the resource through the Converse API actions (Converse and ConverseStream). For more
   * information see Deny access for inference on specific models. For troubleshooting some of the
   * common errors you might encounter when using the InvokeModel API, see Troubleshooting Amazon
   * Bedrock API Error Codes in the Amazon Bedrock User Guide
   *
   * @returns Success
   *
   * @throws {@link Inference.InvokeModelError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  invokeModel(
    request: Inference.InvokeModelRequest,
    options?: RequestOptions,
  ): ApiPromise<InvokeModelResponse, Inference.InvokeModelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAsyncInvokeApi("/model/{modelId}/invoke"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "modelId", value: request.modelId, schema: s.string() }],
        query: [],
        headers: [
          { name: "Accept", value: request.accept, schema: s.optional(s.string()) },
          {
            name: "X-Amzn-Bedrock-Trace",
            value: request.xAmznBedrockTrace,
            schema: s.optional(s.lazy(() => xAmznBedrockTraceSchema)),
          },
          {
            name: "X-Amzn-Bedrock-GuardrailIdentifier",
            value: request.xAmznBedrockGuardrailIdentifier,
            schema: s.optional(s.string()),
          },
          {
            name: "X-Amzn-Bedrock-GuardrailVersion",
            value: request.xAmznBedrockGuardrailVersion,
            schema: s.optional(s.string()),
          },
          {
            name: "X-Amzn-Bedrock-PerformanceConfig-Latency",
            value: request.xAmznBedrockPerformanceConfigLatency,
            schema: s.optional(s.lazy(() => xAmznBedrockPerformanceConfigLatencySchema)),
          },
          {
            name: "X-Amzn-Bedrock-Service-Tier",
            value: request.xAmznBedrockServiceTier,
            schema: s.optional(s.lazy(() => xAmznBedrockServiceTierSchema)),
          },
          {
            name: "X-Amzn-Bedrock-Request-Metadata",
            value: request.xAmznBedrockRequestMetadata,
            schema: s.optional(s.string()),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: s.optional(s.string()) },
      },
      {
        success: { kind: "json", schema: invokeModelResponseSchema },
        errorFactory: Inference.InvokeModelError,
      },
      options,
    );
  }

  /**
   * Invoke Model With Response Stream
   *
   * @remarks
   * Invoke the specified Amazon Bedrock model to run inference using the prompt and inference
   * parameters provided in the request body. The response is returned in a stream. To see if a
   * model supports streaming, call GetFoundationModel and check the responseStreamingSupported
   * field in the response. The CLI doesn't support streaming operations in Amazon Bedrock,
   * including InvokeModelWithResponseStream. For example code, see Invoke model with streaming code
   * example in the Amazon Bedrock User Guide. This operation requires permissions to perform the
   * bedrock:InvokeModelWithResponseStream action. To deny all inference access to resources that
   * you specify in the modelId field, you need to deny access to the bedrock:InvokeModel and
   * bedrock:InvokeModelWithResponseStream actions. Doing this also denies access to the resource
   * through the Converse API actions (Converse and ConverseStream). For more information see Deny
   * access for inference on specific models. For troubleshooting some of the common errors you
   * might encounter when using the InvokeModelWithResponseStream API, see Troubleshooting Amazon
   * Bedrock API Error Codes in the Amazon Bedrock User Guide
   *
   * @returns Success
   *
   * @throws {@link Inference.InvokeModelWithResponseStreamError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  invokeModelWithResponseStream(
    request: Inference.InvokeModelWithResponseStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<InvokeModelWithResponseStreamResponse, Inference.InvokeModelWithResponseStreamError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAsyncInvokeApi(
          "/model/{modelId}/invoke-with-response-stream",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "modelId", value: request.modelId, schema: s.string() }],
        query: [],
        headers: [
          {
            name: "X-Amzn-Bedrock-Accept",
            value: request.xAmznBedrockAccept,
            schema: s.optional(s.string()),
          },
          {
            name: "X-Amzn-Bedrock-Trace",
            value: request.xAmznBedrockTrace,
            schema: s.optional(s.lazy(() => xAmznBedrockTraceSchema)),
          },
          {
            name: "X-Amzn-Bedrock-GuardrailIdentifier",
            value: request.xAmznBedrockGuardrailIdentifier,
            schema: s.optional(s.string()),
          },
          {
            name: "X-Amzn-Bedrock-GuardrailVersion",
            value: request.xAmznBedrockGuardrailVersion,
            schema: s.optional(s.string()),
          },
          {
            name: "X-Amzn-Bedrock-PerformanceConfig-Latency",
            value: request.xAmznBedrockPerformanceConfigLatency,
            schema: s.optional(s.lazy(() => xAmznBedrockPerformanceConfigLatencySchema)),
          },
          {
            name: "X-Amzn-Bedrock-Service-Tier",
            value: request.xAmznBedrockServiceTier,
            schema: s.optional(s.lazy(() => xAmznBedrockServiceTierSchema)),
          },
          {
            name: "X-Amzn-Bedrock-Request-Metadata",
            value: request.xAmznBedrockRequestMetadata,
            schema: s.optional(s.string()),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: s.optional(s.string()) },
      },
      {
        success: { kind: "json", schema: invokeModelWithResponseStreamResponseSchema },
        errorFactory: Inference.InvokeModelWithResponseStreamError,
      },
      options,
    );
  }
}

export namespace Inference {
  export type InvokeModelRequest = {
    /**
     * The unique identifier of the model to invoke to run inference. The modelId to provide depends
     * on the type of model or throughput that you use: If you use a base model, specify the model
     * ID or its ARN. For a list of model IDs for base models, see Amazon Bedrock base model IDs
     * (on-demand throughput) in the Amazon Bedrock User Guide. If you use an inference profile,
     * specify the inference profile ID or its ARN. For a list of inference profile IDs, see
     * Supported Regions and models for cross-region inference in the Amazon Bedrock User Guide. If
     * you use a provisioned model, specify the ARN of the Pro
     */
    modelId: string;
    /**
     * The desired MIME type of the inference body in the response. The default value is
     * application/json.
     */
    accept?: string;
    /**
     * Specifies whether to enable or disable the Bedrock trace. If enabled, you can see the full
     * Bedrock trace.
     */
    xAmznBedrockTrace?: XAmznBedrockTrace;
    /**
     * The unique identifier of the guardrail that you want to use. If you don't provide a value, no
     * guardrail is applied to the invocation. An error will be thrown in the following situations.
     * You don't provide a guardrail identifier but you specify the amazon-bedrock-guardrailConfig
     * field in the request body. You enable the guardrail but the contentType isn't
     * application/json. You provide a guardrail identifier, but guardrailVersion isn't specified.
     */
    xAmznBedrockGuardrailIdentifier?: string;
    /** The version number for the guardrail. The value can also be DRAFT. */
    xAmznBedrockGuardrailVersion?: string;
    /** Model performance settings for the request. */
    xAmznBedrockPerformanceConfigLatency?: XAmznBedrockPerformanceConfigLatency;
    /** Specifies the processing tier type used for serving the request. */
    xAmznBedrockServiceTier?: XAmznBedrockServiceTier;
    /** Key-value pairs that you can use to filter invocation logs. */
    xAmznBedrockRequestMetadata?: string;
    body?: string;
  };

  export class InvokeModelError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"modelErrorException", ModelErrorException>
      | Declared<"modelNotReadyException", ModelNotReadyException>
      | Declared<"modelTimeoutException", ModelTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<InvokeModelError> = [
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
      { on: 424, kind: "modelErrorException", decode: { kind: "json", schema: modelErrorExceptionSchema } },
      {
        on: 429,
        kind: "modelNotReadyException",
        decode: { kind: "json", schema: modelNotReadyExceptionSchema },
      },
      {
        on: 408,
        kind: "modelTimeoutException",
        decode: { kind: "json", schema: modelTimeoutExceptionSchema },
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
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
    ];
  }

  export type InvokeModelWithResponseStreamRequest = {
    /**
     * The unique identifier of the model to invoke to run inference. The modelId to provide depends
     * on the type of model or throughput that you use: If you use a base model, specify the model
     * ID or its ARN. For a list of model IDs for base models, see Amazon Bedrock base model IDs
     * (on-demand throughput) in the Amazon Bedrock User Guide. If you use an inference profile,
     * specify the inference profile ID or its ARN. For a list of inference profile IDs, see
     * Supported Regions and models for cross-region inference in the Amazon Bedrock User Guide. If
     * you use a provisioned model, specify the ARN of the Pro
     */
    modelId: string;
    /**
     * The desired MIME type of the inference body in the response. The default value is
     * application/json.
     */
    xAmznBedrockAccept?: string;
    /**
     * Specifies whether to enable or disable the Bedrock trace. If enabled, you can see the full
     * Bedrock trace.
     */
    xAmznBedrockTrace?: XAmznBedrockTrace;
    /**
     * The unique identifier of the guardrail that you want to use. If you don't provide a value, no
     * guardrail is applied to the invocation. An error is thrown in the following situations. You
     * don't provide a guardrail identifier but you specify the amazon-bedrock-guardrailConfig field
     * in the request body. You enable the guardrail but the contentType isn't application/json. You
     * provide a guardrail identifier, but guardrailVersion isn't specified.
     */
    xAmznBedrockGuardrailIdentifier?: string;
    /** The version number for the guardrail. The value can also be DRAFT. */
    xAmznBedrockGuardrailVersion?: string;
    /** Model performance settings for the request. */
    xAmznBedrockPerformanceConfigLatency?: XAmznBedrockPerformanceConfigLatency;
    /** Specifies the processing tier type used for serving the request. */
    xAmznBedrockServiceTier?: XAmznBedrockServiceTier;
    /** Key-value pairs that you can use to filter invocation logs. */
    xAmznBedrockRequestMetadata?: string;
    body?: string;
  };

  export class InvokeModelWithResponseStreamError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"modelErrorException", ModelErrorException>
      | Declared<"modelNotReadyException", ModelNotReadyException>
      | Declared<"modelTimeoutException", ModelTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<InvokeModelWithResponseStreamError> = [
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
      { on: 424, kind: "modelErrorException", decode: { kind: "json", schema: modelErrorExceptionSchema } },
      {
        on: 429,
        kind: "modelNotReadyException",
        decode: { kind: "json", schema: modelNotReadyExceptionSchema },
      },
      {
        on: 408,
        kind: "modelTimeoutException",
        decode: { kind: "json", schema: modelTimeoutExceptionSchema },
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
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
    ];
  }
}
