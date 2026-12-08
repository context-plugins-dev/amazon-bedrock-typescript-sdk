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
import { flowCompletionEventSchema, type FlowCompletionEvent } from "./flow-completion-event.js";
import {
  flowMultiTurnInputRequestEventSchema,
  type FlowMultiTurnInputRequestEvent,
} from "./flow-multi-turn-input-request-event.js";
import { flowOutputEventSchema, type FlowOutputEvent } from "./flow-output-event.js";
import { flowTraceEventSchema, type FlowTraceEvent } from "./flow-trace-event.js";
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
export type FlowResponseStream = {
  flowOutputEvent?: FlowOutputEvent;
  flowCompletionEvent?: FlowCompletionEvent;
  flowTraceEvent?: FlowTraceEvent;
  internalServerException?: BedrockAgentRuntimeInternalServerException;
  validationException?: ValidationException;
  resourceNotFoundException?: ResourceNotFoundException;
  serviceQuotaExceededException?: ServiceQuotaExceededException;
  throttlingException?: ThrottlingException;
  accessDeniedException?: AccessDeniedException;
  conflictException?: ConflictException;
  dependencyFailedException?: DependencyFailedException;
  badGatewayException?: BadGatewayException;
  flowMultiTurnInputRequestEvent?: FlowMultiTurnInputRequestEvent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowResponseStreamSchema: Schema<FlowResponseStream> = s.object<FlowResponseStream>(
  {
    flowOutputEvent: s.optional(s.lazy(() => flowOutputEventSchema)),
    flowCompletionEvent: s.optional(s.lazy(() => flowCompletionEventSchema)),
    flowTraceEvent: s.optional(s.lazy(() => flowTraceEventSchema)),
    internalServerException: s.optional(s.lazy(() => bedrockAgentRuntimeInternalServerExceptionSchema)),
    validationException: s.optional(s.lazy(() => validationExceptionSchema)),
    resourceNotFoundException: s.optional(s.lazy(() => resourceNotFoundExceptionSchema)),
    serviceQuotaExceededException: s.optional(s.lazy(() => serviceQuotaExceededExceptionSchema)),
    throttlingException: s.optional(s.lazy(() => throttlingExceptionSchema)),
    accessDeniedException: s.optional(s.lazy(() => accessDeniedExceptionSchema)),
    conflictException: s.optional(s.lazy(() => conflictExceptionSchema)),
    dependencyFailedException: s.optional(s.lazy(() => dependencyFailedExceptionSchema)),
    badGatewayException: s.optional(s.lazy(() => badGatewayExceptionSchema)),
    flowMultiTurnInputRequestEvent: s.optional(s.lazy(() => flowMultiTurnInputRequestEventSchema)),
  },
  { additionalProperties: s.json() },
);
