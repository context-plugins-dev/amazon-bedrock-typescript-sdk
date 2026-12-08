import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessDeniedExceptionSchema, type AccessDeniedException } from "./access-denied-exception.js";
import { badGatewayExceptionSchema, type BadGatewayException } from "./bad-gateway-exception.js";
import {
  bedrockAgentRuntimeInternalServerExceptionSchema,
  type BedrockAgentRuntimeInternalServerException,
} from "./bedrock-agent-runtime-internal-server-exception.js";
import { conflictExceptionSchema, type ConflictException } from "./conflict-exception.js";
import {
  dependencyFailedExceptionSchema,
  type DependencyFailedException,
} from "./dependency-failed-exception.js";
import { inlineAgentFilePartSchema, type InlineAgentFilePart } from "./inline-agent-file-part.js";
import { inlineAgentPayloadPartSchema, type InlineAgentPayloadPart } from "./inline-agent-payload-part.js";
import {
  inlineAgentReturnControlPayloadSchema,
  type InlineAgentReturnControlPayload,
} from "./inline-agent-return-control-payload.js";
import { inlineAgentTracePartSchema, type InlineAgentTracePart } from "./inline-agent-trace-part.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "./resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "./service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "./throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "./validation-exception.js";

/** Exactly one member is set. */
export type InlineAgentResponseStream = {
  chunk?: InlineAgentPayloadPart;
  trace?: InlineAgentTracePart;
  returnControl?: InlineAgentReturnControlPayload;
  internalServerException?: BedrockAgentRuntimeInternalServerException;
  validationException?: ValidationException;
  resourceNotFoundException?: ResourceNotFoundException;
  serviceQuotaExceededException?: ServiceQuotaExceededException;
  throttlingException?: ThrottlingException;
  accessDeniedException?: AccessDeniedException;
  conflictException?: ConflictException;
  dependencyFailedException?: DependencyFailedException;
  badGatewayException?: BadGatewayException;
  files?: InlineAgentFilePart;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inlineAgentResponseStreamSchema: Schema<InlineAgentResponseStream> =
  s.object<InlineAgentResponseStream>(
    {
      chunk: s.optional(s.lazy(() => inlineAgentPayloadPartSchema)),
      trace: s.optional(s.lazy(() => inlineAgentTracePartSchema)),
      returnControl: s.optional(s.lazy(() => inlineAgentReturnControlPayloadSchema)),
      internalServerException: s.optional(s.lazy(() => bedrockAgentRuntimeInternalServerExceptionSchema)),
      validationException: s.optional(s.lazy(() => validationExceptionSchema)),
      resourceNotFoundException: s.optional(s.lazy(() => resourceNotFoundExceptionSchema)),
      serviceQuotaExceededException: s.optional(s.lazy(() => serviceQuotaExceededExceptionSchema)),
      throttlingException: s.optional(s.lazy(() => throttlingExceptionSchema)),
      accessDeniedException: s.optional(s.lazy(() => accessDeniedExceptionSchema)),
      conflictException: s.optional(s.lazy(() => conflictExceptionSchema)),
      dependencyFailedException: s.optional(s.lazy(() => dependencyFailedExceptionSchema)),
      badGatewayException: s.optional(s.lazy(() => badGatewayExceptionSchema)),
      files: s.optional(s.lazy(() => inlineAgentFilePartSchema)),
    },
    { additionalProperties: s.json() },
  );
