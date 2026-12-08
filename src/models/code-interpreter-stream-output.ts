import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessDeniedExceptionSchema, type AccessDeniedException } from "./access-denied-exception.js";
import {
  bedrockAgentcoreValidationExceptionSchema,
  type BedrockAgentcoreValidationException,
} from "./bedrock-agentcore-validation-exception.js";
import { codeInterpreterResultSchema, type CodeInterpreterResult } from "./code-interpreter-result.js";
import { conflictExceptionSchema, type ConflictException } from "./conflict-exception.js";
import { internalServerExceptionSchema, type InternalServerException } from "./internal-server-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "./resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "./service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "./throttling-exception.js";

/** Exactly one member is set. */
export type CodeInterpreterStreamOutput = {
  result?: CodeInterpreterResult;
  accessDeniedException?: AccessDeniedException;
  conflictException?: ConflictException;
  internalServerException?: InternalServerException;
  resourceNotFoundException?: ResourceNotFoundException;
  serviceQuotaExceededException?: ServiceQuotaExceededException;
  throttlingException?: ThrottlingException;
  validationException?: BedrockAgentcoreValidationException;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeInterpreterStreamOutputSchema: Schema<CodeInterpreterStreamOutput> =
  s.object<CodeInterpreterStreamOutput>(
    {
      result: s.optional(s.lazy(() => codeInterpreterResultSchema)),
      accessDeniedException: s.optional(s.lazy(() => accessDeniedExceptionSchema)),
      conflictException: s.optional(s.lazy(() => conflictExceptionSchema)),
      internalServerException: s.optional(s.lazy(() => internalServerExceptionSchema)),
      resourceNotFoundException: s.optional(s.lazy(() => resourceNotFoundExceptionSchema)),
      serviceQuotaExceededException: s.optional(s.lazy(() => serviceQuotaExceededExceptionSchema)),
      throttlingException: s.optional(s.lazy(() => throttlingExceptionSchema)),
      validationException: s.optional(s.lazy(() => bedrockAgentcoreValidationExceptionSchema)),
    },
    { additionalProperties: s.json() },
  );
