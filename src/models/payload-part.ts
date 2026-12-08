import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PayloadPart = {
  /** Base64-encoded bytes of payload data. */
  bytes?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const payloadPartSchema: Schema<PayloadPart> = s.object<PayloadPart>(
  {
    bytes: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
