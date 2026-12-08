import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateGuardrailResponse = {
  /** The unique identifier of the guardrail that was created. */
  guardrailId: string;
  /** The ARN of the guardrail. */
  guardrailArn: string;
  /** The version of the guardrail that was created. This value will always be DRAFT. */
  version: string;
  /** The time at which the guardrail was created. */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGuardrailResponseSchema: Schema<CreateGuardrailResponse> =
  s.object<CreateGuardrailResponse>(
    {
      guardrailId: s.string(),
      guardrailArn: s.string(),
      version: s.string(),
      createdAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
