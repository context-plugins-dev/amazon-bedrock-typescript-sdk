import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { internalServerExceptionSchema, type InternalServerException } from "./internal-server-exception.js";
import {
  modelStreamErrorExceptionSchema,
  type ModelStreamErrorException,
} from "./model-stream-error-exception.js";
import { modelTimeoutExceptionSchema, type ModelTimeoutException } from "./model-timeout-exception.js";
import { payloadPartSchema, type PayloadPart } from "./payload-part.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "./service-unavailable-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "./throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "./validation-exception.js";

/** Exactly one member is set. */
export type ResponseStream = {
  chunk?: PayloadPart;
  internalServerException?: InternalServerException;
  modelStreamErrorException?: ModelStreamErrorException;
  validationException?: ValidationException;
  throttlingException?: ThrottlingException;
  modelTimeoutException?: ModelTimeoutException;
  serviceUnavailableException?: ServiceUnavailableException;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const responseStreamSchema: Schema<ResponseStream> = s.object<ResponseStream>(
  {
    chunk: s.optional(s.lazy(() => payloadPartSchema)),
    internalServerException: s.optional(s.lazy(() => internalServerExceptionSchema)),
    modelStreamErrorException: s.optional(s.lazy(() => modelStreamErrorExceptionSchema)),
    validationException: s.optional(s.lazy(() => validationExceptionSchema)),
    throttlingException: s.optional(s.lazy(() => throttlingExceptionSchema)),
    modelTimeoutException: s.optional(s.lazy(() => modelTimeoutExceptionSchema)),
    serviceUnavailableException: s.optional(s.lazy(() => serviceUnavailableExceptionSchema)),
  },
  { additionalProperties: s.json() },
);
