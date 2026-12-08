import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateGuardrailVersionResponse = {
  /** The unique identifier of the guardrail. */
  guardrailId: string;
  /** The number of the version of the guardrail. */
  version: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGuardrailVersionResponseSchema: Schema<CreateGuardrailVersionResponse> =
  s.object<CreateGuardrailVersionResponse>(
    {
      guardrailId: s.string(),
      version: s.string(),
    },
    { additionalProperties: s.json() },
  );
