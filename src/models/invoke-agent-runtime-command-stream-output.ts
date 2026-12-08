import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessDeniedExceptionSchema, type AccessDeniedException } from "./access-denied-exception.js";
import {
  bedrockAgentcoreValidationExceptionSchema,
  type BedrockAgentcoreValidationException,
} from "./bedrock-agentcore-validation-exception.js";
import { internalServerExceptionSchema, type InternalServerException } from "./internal-server-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "./resource-not-found-exception.js";
import { responseChunkSchema, type ResponseChunk } from "./response-chunk.js";
import { runtimeClientErrorSchema, type RuntimeClientError } from "./runtime-client-error.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "./service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "./throttling-exception.js";

/** Exactly one member is set. */
export type InvokeAgentRuntimeCommandStreamOutput = {
  chunk?: ResponseChunk;
  accessDeniedException?: AccessDeniedException;
  internalServerException?: InternalServerException;
  resourceNotFoundException?: ResourceNotFoundException;
  serviceQuotaExceededException?: ServiceQuotaExceededException;
  throttlingException?: ThrottlingException;
  validationException?: BedrockAgentcoreValidationException;
  runtimeClientError?: RuntimeClientError;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invokeAgentRuntimeCommandStreamOutputSchema: Schema<InvokeAgentRuntimeCommandStreamOutput> =
  s.object<InvokeAgentRuntimeCommandStreamOutput>(
    {
      chunk: s.optional(s.lazy(() => responseChunkSchema)),
      accessDeniedException: s.optional(s.lazy(() => accessDeniedExceptionSchema)),
      internalServerException: s.optional(s.lazy(() => internalServerExceptionSchema)),
      resourceNotFoundException: s.optional(s.lazy(() => resourceNotFoundExceptionSchema)),
      serviceQuotaExceededException: s.optional(s.lazy(() => serviceQuotaExceededExceptionSchema)),
      throttlingException: s.optional(s.lazy(() => throttlingExceptionSchema)),
      validationException: s.optional(s.lazy(() => bedrockAgentcoreValidationExceptionSchema)),
      runtimeClientError: s.optional(s.lazy(() => runtimeClientErrorSchema)),
    },
    { additionalProperties: s.json() },
  );
