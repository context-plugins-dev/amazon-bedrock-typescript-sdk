import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type FlowInputContent = {
  /** The input to send to the prompt flow input node. */
  document?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowInputContentSchema: Schema<FlowInputContent> = s.object<FlowInputContent>(
  {
    document: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
