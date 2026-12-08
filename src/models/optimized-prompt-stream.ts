import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessDeniedExceptionSchema, type AccessDeniedException } from "./access-denied-exception.js";
import { analyzePromptEventSchema, type AnalyzePromptEvent } from "./analyze-prompt-event.js";
import { badGatewayExceptionSchema, type BadGatewayException } from "./bad-gateway-exception.js";
import {
  bedrockAgentRuntimeInternalServerExceptionSchema,
  type BedrockAgentRuntimeInternalServerException,
} from "./bedrock-agent-runtime-internal-server-exception.js";
import {
  dependencyFailedExceptionSchema,
  type DependencyFailedException,
} from "./dependency-failed-exception.js";
import { optimizedPromptEventSchema, type OptimizedPromptEvent } from "./optimized-prompt-event.js";
import { throttlingExceptionSchema, type ThrottlingException } from "./throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "./validation-exception.js";

/** Exactly one member is set. */
export type OptimizedPromptStream = {
  optimizedPromptEvent?: OptimizedPromptEvent;
  analyzePromptEvent?: AnalyzePromptEvent;
  internalServerException?: BedrockAgentRuntimeInternalServerException;
  throttlingException?: ThrottlingException;
  validationException?: ValidationException;
  dependencyFailedException?: DependencyFailedException;
  accessDeniedException?: AccessDeniedException;
  badGatewayException?: BadGatewayException;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const optimizedPromptStreamSchema: Schema<OptimizedPromptStream> = s.object<OptimizedPromptStream>(
  {
    optimizedPromptEvent: s.optional(s.lazy(() => optimizedPromptEventSchema)),
    analyzePromptEvent: s.optional(s.lazy(() => analyzePromptEventSchema)),
    internalServerException: s.optional(s.lazy(() => bedrockAgentRuntimeInternalServerExceptionSchema)),
    throttlingException: s.optional(s.lazy(() => throttlingExceptionSchema)),
    validationException: s.optional(s.lazy(() => validationExceptionSchema)),
    dependencyFailedException: s.optional(s.lazy(() => dependencyFailedExceptionSchema)),
    accessDeniedException: s.optional(s.lazy(() => accessDeniedExceptionSchema)),
    badGatewayException: s.optional(s.lazy(() => badGatewayExceptionSchema)),
  },
  { additionalProperties: s.json() },
);
