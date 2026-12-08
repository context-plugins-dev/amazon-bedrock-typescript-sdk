import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonSchema, type Reason } from "./reason.js";
import {
  validationExceptionFieldSchema,
  type ValidationExceptionField,
} from "./validation-exception-field.js";

export type BedrockAgentcoreValidationExceptionError = {
  message: string;
  reason: Reason;
  fieldList?: ValidationExceptionField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreValidationExceptionErrorSchema: Schema<BedrockAgentcoreValidationExceptionError> =
  s.object<BedrockAgentcoreValidationExceptionError>(
    {
      message: s.string(),
      reason: reasonSchema,
      fieldList: s.optional(s.array(s.lazy(() => validationExceptionFieldSchema))),
    },
    { additionalProperties: s.json() },
  );
