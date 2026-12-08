import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessDeniedExceptionSchema, type AccessDeniedException } from "./access-denied-exception.js";
import { badGatewayExceptionSchema, type BadGatewayException } from "./bad-gateway-exception.js";
import {
  bedrockAgentRuntimeInternalServerExceptionSchema,
  type BedrockAgentRuntimeInternalServerException,
} from "./bedrock-agent-runtime-internal-server-exception.js";
import {
  bedrockAgentRuntimePayloadPartSchema,
  type BedrockAgentRuntimePayloadPart,
} from "./bedrock-agent-runtime-payload-part.js";
import { conflictExceptionSchema, type ConflictException } from "./conflict-exception.js";
import {
  dependencyFailedExceptionSchema,
  type DependencyFailedException,
} from "./dependency-failed-exception.js";
import { filePartSchema, type FilePart } from "./file-part.js";
import { modelNotReadyExceptionSchema, type ModelNotReadyException } from "./model-not-ready-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "./resource-not-found-exception.js";
import { returnControlPayloadSchema, type ReturnControlPayload } from "./return-control-payload.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "./service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "./throttling-exception.js";
import { tracePartSchema, type TracePart } from "./trace-part.js";
import { validationExceptionSchema, type ValidationException } from "./validation-exception.js";

/** Exactly one member is set. */
export type BedrockAgentRuntimeResponseStream = {
  chunk?: BedrockAgentRuntimePayloadPart;
  trace?: TracePart;
  returnControl?: ReturnControlPayload;
  internalServerException?: BedrockAgentRuntimeInternalServerException;
  validationException?: ValidationException;
  resourceNotFoundException?: ResourceNotFoundException;
  serviceQuotaExceededException?: ServiceQuotaExceededException;
  throttlingException?: ThrottlingException;
  accessDeniedException?: AccessDeniedException;
  conflictException?: ConflictException;
  dependencyFailedException?: DependencyFailedException;
  badGatewayException?: BadGatewayException;
  modelNotReadyException?: ModelNotReadyException;
  files?: FilePart;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeResponseStreamSchema: Schema<BedrockAgentRuntimeResponseStream> =
  s.object<BedrockAgentRuntimeResponseStream>(
    {
      chunk: s.optional(s.lazy(() => bedrockAgentRuntimePayloadPartSchema)),
      trace: s.optional(s.lazy(() => tracePartSchema)),
      returnControl: s.optional(s.lazy(() => returnControlPayloadSchema)),
      internalServerException: s.optional(s.lazy(() => bedrockAgentRuntimeInternalServerExceptionSchema)),
      validationException: s.optional(s.lazy(() => validationExceptionSchema)),
      resourceNotFoundException: s.optional(s.lazy(() => resourceNotFoundExceptionSchema)),
      serviceQuotaExceededException: s.optional(s.lazy(() => serviceQuotaExceededExceptionSchema)),
      throttlingException: s.optional(s.lazy(() => throttlingExceptionSchema)),
      accessDeniedException: s.optional(s.lazy(() => accessDeniedExceptionSchema)),
      conflictException: s.optional(s.lazy(() => conflictExceptionSchema)),
      dependencyFailedException: s.optional(s.lazy(() => dependencyFailedExceptionSchema)),
      badGatewayException: s.optional(s.lazy(() => badGatewayExceptionSchema)),
      modelNotReadyException: s.optional(s.lazy(() => modelNotReadyExceptionSchema)),
      files: s.optional(s.lazy(() => filePartSchema)),
    },
    { additionalProperties: s.json() },
  );
