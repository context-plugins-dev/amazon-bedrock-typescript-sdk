import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Span = {
  /** Where the text with a citation starts in the generated output. */
  start?: number;
  /** Where the text with a citation ends in the generated output. */
  end?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spanSchema: Schema<Span> = s.object<Span>(
  {
    start: s.optional(s.int()),
    end: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
