import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateGuardrailResponse = {
  /** The unique identifier of the guardrail */
  guardrailId: string;
  /** The ARN of the guardrail. */
  guardrailArn: string;
  /** The version of the guardrail. */
  version: string;
  /** The date and time at which the guardrail was updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGuardrailResponseSchema: Schema<UpdateGuardrailResponse> =
  s.object<UpdateGuardrailResponse>(
    {
      guardrailId: s.string(),
      guardrailArn: s.string(),
      version: s.string(),
      updatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
