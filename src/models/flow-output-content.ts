import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type FlowOutputContent = {
  /** The content in the output. */
  document?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowOutputContentSchema: Schema<FlowOutputContent> = s.object<FlowOutputContent>(
  {
    document: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
