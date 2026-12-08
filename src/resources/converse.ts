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
import { converseResponseSchema, type ConverseResponse } from "../models/converse-response.js";
import {
  converseStreamResponseSchema,
  type ConverseStreamResponse,
} from "../models/converse-stream-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { modelConverseRequestSchema, type ModelConverseRequest } from "../models/model-converse-request.js";
import {
  modelConverseStreamRequestSchema,
  type ModelConverseStreamRequest,
} from "../models/model-converse-stream-request.js";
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
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Converse {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Converse
   *
   * @remarks
   * Sends messages to the specified Amazon Bedrock model. Converse provides a consistent interface
   * that works with all models that support messages. This allows you to write code once and use it
   * with different models. If a model has unique inference parameters, you can also pass those
   * unique parameters to the model. Amazon Bedrock doesn't store any text, images, or documents
   * that you provide as content. The data is only used to generate the response. You can submit a
   * prompt by including it in the messages field, specifying the modelId of a foundation model or
   * inference profile to run inference on it, and including any other fields that are relevant to
   * your use case. You can also submit a prompt from Prompt management by specifying the ARN of the
   * prompt version and including a map of variables to values in the promptVariables field. You can
   * append more messages to the prompt by using the messages field. If you use a prompt from Prompt
   * management, you can't include the following fields in the request:
   * additionalModelRequestFields, inferenceConfig, system, or toolConfig. Instead, these fields
   * must be defined through Prompt management. For more information, see Use a prompt from Prompt
   * man
   *
   * @returns Success
   *
   * @throws {@link Converse.ConverseError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  converse(
    request: Converse.ConverseRequest,
    options?: RequestOptions,
  ): ApiPromise<ConverseResponse, Converse.ConverseError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAsyncInvokeApi("/model/{modelId}/converse"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "modelId", value: request.modelId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => modelConverseRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: converseResponseSchema },
        errorFactory: Converse.ConverseError,
      },
      options,
    );
  }

  /**
   * Converse Stream
   *
   * @remarks
   * Sends messages to the specified Amazon Bedrock model and returns the response in a stream.
   * ConverseStream provides a consistent API that works with all Amazon Bedrock models that support
   * messages. This allows you to write code once and use it with different models. Should a model
   * have unique inference parameters, you can also pass those unique parameters to the model. To
   * find out if a model supports streaming, call GetFoundationModel and check the
   * responseStreamingSupported field in the response. The CLI doesn't support streaming operations
   * in Amazon Bedrock, including ConverseStream. Amazon Bedrock doesn't store any text, images, or
   * documents that you provide as content. The data is only used to generate the response. You can
   * submit a prompt by including it in the messages field, specifying the modelId of a foundation
   * model or inference profile to run inference on it, and including any other fields that are
   * relevant to your use case. You can also submit a prompt from Prompt management by specifying
   * the ARN of the prompt version and including a map of variables to values in the promptVariables
   * field. You can append more messages to the prompt by using the messages field. If you use
   *
   * @returns Success
   *
   * @throws {@link Converse.ConverseStreamError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  converseStream(
    request: Converse.ConverseStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<ConverseStreamResponse, Converse.ConverseStreamError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAsyncInvokeApi("/model/{modelId}/converse-stream"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "modelId", value: request.modelId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => modelConverseStreamRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: converseStreamResponseSchema },
        errorFactory: Converse.ConverseStreamError,
      },
      options,
    );
  }
}

export namespace Converse {
  export type ConverseRequest = {
    /**
     * Specifies the model or throughput with which to run inference, or the prompt resource to use
     * in inference. The value depends on the resource that you use: If you use a base model,
     * specify the model ID or its ARN. For a list of model IDs for base models, see Amazon Bedrock
     * base model IDs (on-demand throughput) in the Amazon Bedrock User Guide. If you use an
     * inference profile, specify the inference profile ID or its ARN. For a list of inference
     * profile IDs, see Supported Regions and models for cross-region inference in the Amazon
     * Bedrock User Guide. If you use a provisioned model, specify the AR
     */
    modelId: string;
    body?: ModelConverseRequest;
  };

  export class ConverseError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"modelErrorException", ModelErrorException>
      | Declared<"modelNotReadyException", ModelNotReadyException>
      | Declared<"modelTimeoutException", ModelTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ConverseError> = [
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
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ConverseStreamRequest = {
    /**
     * Specifies the model or throughput with which to run inference, or the prompt resource to use
     * in inference. The value depends on the resource that you use: If you use a base model,
     * specify the model ID or its ARN. For a list of model IDs for base models, see Amazon Bedrock
     * base model IDs (on-demand throughput) in the Amazon Bedrock User Guide. If you use an
     * inference profile, specify the inference profile ID or its ARN. For a list of inference
     * profile IDs, see Supported Regions and models for cross-region inference in the Amazon
     * Bedrock User Guide. If you use a provisioned model, specify the AR
     */
    modelId: string;
    body?: ModelConverseStreamRequest;
  };

  export class ConverseStreamError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"modelErrorException", ModelErrorException>
      | Declared<"modelNotReadyException", ModelNotReadyException>
      | Declared<"modelTimeoutException", ModelTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ConverseStreamError> = [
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
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
