import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionAmazonBedrockOperationsApiSchema,
  type ActionAmazonBedrockOperationsApi,
} from "./action-amazon-bedrock-operations-api.js";

export type AgenticRetrieveGuardrailWarning = {
  /** The unique identifier of the guardrail. */
  id: string;
  /** The version of the guardrail. */
  version: string;
  /** The action taken by the guardrail. */
  action: ActionAmazonBedrockOperationsApi;
  /** A message describing the guardrail evaluation result. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveGuardrailWarningSchema: Schema<AgenticRetrieveGuardrailWarning> =
  s.object<AgenticRetrieveGuardrailWarning>(
    {
      id: s.string(),
      version: s.string(),
      action: actionAmazonBedrockOperationsApiSchema,
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
