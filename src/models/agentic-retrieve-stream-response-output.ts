import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessDeniedExceptionSchema, type AccessDeniedException } from "./access-denied-exception.js";
import {
  agenticRetrieveResponseEventSchema,
  type AgenticRetrieveResponseEvent,
} from "./agentic-retrieve-response-event.js";
import {
  agenticRetrieveResultEventSchema,
  type AgenticRetrieveResultEvent,
} from "./agentic-retrieve-result-event.js";
import {
  agenticRetrieveTraceEventSchema,
  type AgenticRetrieveTraceEvent,
} from "./agentic-retrieve-trace-event.js";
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
export type AgenticRetrieveStreamResponseOutput = {
  result?: AgenticRetrieveResultEvent;
  traceEvent?: AgenticRetrieveTraceEvent;
  responseEvent?: AgenticRetrieveResponseEvent;
  internalServerException?: BedrockAgentRuntimeInternalServerException;
  validationException?: ValidationException;
  resourceNotFoundException?: ResourceNotFoundException;
  serviceQuotaExceededException?: ServiceQuotaExceededException;
  throttlingException?: ThrottlingException;
  accessDeniedException?: AccessDeniedException;
  conflictException?: ConflictException;
  dependencyFailedException?: DependencyFailedException;
  badGatewayException?: BadGatewayException;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveStreamResponseOutputSchema: Schema<AgenticRetrieveStreamResponseOutput> =
  s.object<AgenticRetrieveStreamResponseOutput>(
    {
      result: s.optional(s.lazy(() => agenticRetrieveResultEventSchema)),
      traceEvent: s.optional(s.lazy(() => agenticRetrieveTraceEventSchema)),
      responseEvent: s.optional(s.lazy(() => agenticRetrieveResponseEventSchema)),
      internalServerException: s.optional(s.lazy(() => bedrockAgentRuntimeInternalServerExceptionSchema)),
      validationException: s.optional(s.lazy(() => validationExceptionSchema)),
      resourceNotFoundException: s.optional(s.lazy(() => resourceNotFoundExceptionSchema)),
      serviceQuotaExceededException: s.optional(s.lazy(() => serviceQuotaExceededExceptionSchema)),
      throttlingException: s.optional(s.lazy(() => throttlingExceptionSchema)),
      accessDeniedException: s.optional(s.lazy(() => accessDeniedExceptionSchema)),
      conflictException: s.optional(s.lazy(() => conflictExceptionSchema)),
      dependencyFailedException: s.optional(s.lazy(() => dependencyFailedExceptionSchema)),
      badGatewayException: s.optional(s.lazy(() => badGatewayExceptionSchema)),
    },
    { additionalProperties: s.json() },
  );
