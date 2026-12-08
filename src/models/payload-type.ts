import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conversationalSchema, type Conversational } from "./conversational.js";
import { memoryJsonDataSchema, type MemoryJsonData } from "./memory-json-data.js";

/** Exactly one member is set. */
export type PayloadType = {
  conversational?: Conversational;
  /** The binary content of the payload. */
  blob?: Record<string, unknown>;
  json?: MemoryJsonData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const payloadTypeSchema: Schema<PayloadType> = s.object<PayloadType>(
  {
    conversational: s.optional(s.lazy(() => conversationalSchema)),
    blob: s.optional(s.record(s.string(), s.unknown())),
    json: s.optional(s.lazy(() => memoryJsonDataSchema)),
  },
  { additionalProperties: s.json() },
);
