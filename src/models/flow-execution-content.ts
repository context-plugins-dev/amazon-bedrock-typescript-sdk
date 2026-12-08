import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type FlowExecutionContent = {
  /** The document content of the field, which can contain text or structured data. */
  document?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowExecutionContentSchema: Schema<FlowExecutionContent> = s.object<FlowExecutionContent>(
  {
    document: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
