import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { spanSchema, type Span } from "./span.js";

export type TextResponsePart = {
  /** The part of the generated text that contains a citation. */
  text?: string;
  span?: Span;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const textResponsePartSchema: Schema<TextResponsePart> = s.object<TextResponsePart>(
  {
    text: s.optional(s.string()),
    span: s.optional(s.lazy(() => spanSchema)),
  },
  { additionalProperties: s.json() },
);
