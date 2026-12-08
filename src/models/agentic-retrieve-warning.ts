import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agenticRetrieveGuardrailWarningSchema,
  type AgenticRetrieveGuardrailWarning,
} from "./agentic-retrieve-guardrail-warning.js";
import {
  agenticRetrieveWarningMessageSchema,
  type AgenticRetrieveWarningMessage,
} from "./agentic-retrieve-warning-message.js";

/** Exactly one member is set. */
export type AgenticRetrieveWarning = {
  message?: AgenticRetrieveWarningMessage;
  guardrail?: AgenticRetrieveGuardrailWarning;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveWarningSchema: Schema<AgenticRetrieveWarning> = s.object<AgenticRetrieveWarning>(
  {
    message: s.optional(s.lazy(() => agenticRetrieveWarningMessageSchema)),
    guardrail: s.optional(s.lazy(() => agenticRetrieveGuardrailWarningSchema)),
  },
  { additionalProperties: s.json() },
);
