import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MemoryJsonData = {
  /**
   * The JSON content of the payload. Accepts any JSON value, including objects, arrays, strings,
   * numbers, booleans, and null. The maximum size is 100 KB.
   */
  content: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoryJsonDataSchema: Schema<MemoryJsonData> = s.object<MemoryJsonData>(
  {
    content: s.record(s.string(), s.unknown()),
  },
  { additionalProperties: s.json() },
);
