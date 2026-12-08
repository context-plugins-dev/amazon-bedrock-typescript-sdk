import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  validationExceptionFieldSchema,
  type ValidationExceptionField,
} from "./validation-exception-field.js";

export type BedrockAgentValidationExceptionError = {
  message?: string;
  /**
   * A list of objects containing fields that caused validation errors and their corresponding
   * validation error messages.
   */
  fieldList?: ValidationExceptionField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentValidationExceptionErrorSchema: Schema<BedrockAgentValidationExceptionError> =
  s.object<BedrockAgentValidationExceptionError>(
    {
      message: s.optional(s.string()),
      fieldList: s.optional(s.array(s.lazy(() => validationExceptionFieldSchema))),
    },
    { additionalProperties: s.json() },
  );
