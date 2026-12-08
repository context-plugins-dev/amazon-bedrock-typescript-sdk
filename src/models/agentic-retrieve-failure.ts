import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AgenticRetrieveFailure = {
  /** A message describing the failure. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveFailureSchema: Schema<AgenticRetrieveFailure> = s.object<AgenticRetrieveFailure>(
  {
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
