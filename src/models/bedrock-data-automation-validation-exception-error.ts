import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockDataAutomationValidationExceptionFieldSchema,
  type BedrockDataAutomationValidationExceptionField,
} from "./bedrock-data-automation-validation-exception-field.js";

export type BedrockDataAutomationValidationExceptionError = {
  message?: string;
  fieldList?: BedrockDataAutomationValidationExceptionField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockDataAutomationValidationExceptionErrorSchema: Schema<BedrockDataAutomationValidationExceptionError> =
  s.object<BedrockDataAutomationValidationExceptionError>(
    {
      message: s.optional(s.string()),
      fieldList: s.optional(s.array(s.lazy(() => bedrockDataAutomationValidationExceptionFieldSchema))),
    },
    { additionalProperties: s.json() },
  );
