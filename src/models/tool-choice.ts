import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { specificToolChoiceSchema, type SpecificToolChoice } from "./specific-tool-choice.js";

/** Exactly one member is set. */
export type ToolChoice = {
  auto?: Record<string, unknown>;
  any?: Record<string, unknown>;
  tool?: SpecificToolChoice;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const toolChoiceSchema: Schema<ToolChoice> = s.object<ToolChoice>(
  {
    auto: s.optional(s.record(s.string(), s.unknown())),
    any: s.optional(s.record(s.string(), s.unknown())),
    tool: s.optional(s.lazy(() => specificToolChoiceSchema)),
  },
  { additionalProperties: s.json() },
);
