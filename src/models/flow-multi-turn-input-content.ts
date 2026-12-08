import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type FlowMultiTurnInputContent = {
  /** The requested additional input to send back to the multi-turn flow node. */
  document?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowMultiTurnInputContentSchema: Schema<FlowMultiTurnInputContent> =
  s.object<FlowMultiTurnInputContent>(
    {
      document: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
