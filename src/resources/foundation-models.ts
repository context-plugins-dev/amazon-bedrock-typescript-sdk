import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { byCustomizationTypeSchema, type ByCustomizationType } from "../models/by-customization-type.js";
import { byInferenceTypeSchema, type ByInferenceType } from "../models/by-inference-type.js";
import { byOutputModalitySchema, type ByOutputModality } from "../models/by-output-modality.js";
import {
  getFoundationModelResponseSchema,
  type GetFoundationModelResponse,
} from "../models/get-foundation-model-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listFoundationModelsResponseSchema,
  type ListFoundationModelsResponse,
} from "../models/list-foundation-models-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class FoundationModels {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Foundation Model
   *
   * @remarks
   * Get details about a Amazon Bedrock foundation model.
   *
   * @returns Success
   *
   * @throws {@link FoundationModels.GetFoundationModelError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getFoundationModel(
    request: FoundationModels.GetFoundationModelRequest,
    options?: RequestOptions,
  ): ApiPromise<GetFoundationModelResponse, FoundationModels.GetFoundationModelError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/foundation-models/{modelIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "modelIdentifier", value: request.modelIdentifier, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getFoundationModelResponseSchema },
        errorFactory: FoundationModels.GetFoundationModelError,
      },
      options,
    );
  }

  /**
   * List Foundation Models
   *
   * @remarks
   * Lists Amazon Bedrock foundation models that you can use. You can filter the results with the
   * request parameters. For more information, see Foundation models in the Amazon Bedrock User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link FoundationModels.ListFoundationModelsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listFoundationModels(
    request: FoundationModels.ListFoundationModelsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListFoundationModelsResponse, FoundationModels.ListFoundationModelsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/foundation-models"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "byProvider", value: request.byProvider, schema: s.optional(s.string()) },
          {
            name: "byCustomizationType",
            value: request.byCustomizationType,
            schema: s.optional(s.lazy(() => byCustomizationTypeSchema)),
          },
          {
            name: "byOutputModality",
            value: request.byOutputModality,
            schema: s.optional(s.lazy(() => byOutputModalitySchema)),
          },
          {
            name: "byInferenceType",
            value: request.byInferenceType,
            schema: s.optional(s.lazy(() => byInferenceTypeSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listFoundationModelsResponseSchema },
        errorFactory: FoundationModels.ListFoundationModelsError,
      },
      options,
    );
  }
}

export namespace FoundationModels {
  export type GetFoundationModelRequest = {
    /** The model identifier. */
    modelIdentifier: string;
  };

  export class GetFoundationModelError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFoundationModelError> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListFoundationModelsRequest = {
    /** Return models belonging to the model provider that you specify. */
    byProvider?: string;
    /**
     * Return models that support the customization type that you specify. For more information, see
     * Custom models in the Amazon Bedrock User Guide.
     */
    byCustomizationType?: ByCustomizationType;
    /** Return models that support the output modality that you specify. */
    byOutputModality?: ByOutputModality;
    /**
     * Return models that support the inference type that you specify. For more information, see
     * Provisioned Throughput in the Amazon Bedrock User Guide.
     */
    byInferenceType?: ByInferenceType;
  };

  export class ListFoundationModelsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFoundationModelsError> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
