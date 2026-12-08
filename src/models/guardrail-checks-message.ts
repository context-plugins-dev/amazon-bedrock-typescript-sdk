import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailChecksContentBlockSchema,
  type GuardrailChecksContentBlock,
} from "./guardrail-checks-content-block.js";
import {
  roleGuardrailChecksMessageSchema,
  type RoleGuardrailChecksMessage,
} from "./role-guardrail-checks-message.js";

export type GuardrailChecksMessage = {
  /** The role of the message sender. */
  role: RoleGuardrailChecksMessage;
  /** The content blocks for the message. */
  content: GuardrailChecksContentBlock[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailChecksMessageSchema: Schema<GuardrailChecksMessage> = s.object<GuardrailChecksMessage>(
  {
    role: roleGuardrailChecksMessageSchema,
    content: s.array(s.lazy(() => guardrailChecksContentBlockSchema)),
  },
  { additionalProperties: s.json() },
);
