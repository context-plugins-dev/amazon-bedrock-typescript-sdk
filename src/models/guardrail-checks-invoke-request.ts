import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { guardrailChecksConfigSchema, type GuardrailChecksConfig } from "./guardrail-checks-config.js";
import { guardrailChecksMessageSchema, type GuardrailChecksMessage } from "./guardrail-checks-message.js";

export type GuardrailChecksInvokeRequest = {
  /**
   * The messages to evaluate against the specified guardrail checks. Each message includes a role
   * and one or more content blocks.
   */
  messages: GuardrailChecksMessage[];
  checks: GuardrailChecksConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailChecksInvokeRequestSchema: Schema<GuardrailChecksInvokeRequest> =
  s.object<GuardrailChecksInvokeRequest>(
    {
      messages: s.array(s.lazy(() => guardrailChecksMessageSchema)),
      checks: guardrailChecksConfigSchema,
    },
    { additionalProperties: s.json() },
  );
