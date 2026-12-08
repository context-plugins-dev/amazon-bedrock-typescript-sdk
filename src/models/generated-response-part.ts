import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { textResponsePartSchema, type TextResponsePart } from "./text-response-part.js";

export type GeneratedResponsePart = {
  textResponsePart?: TextResponsePart;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const generatedResponsePartSchema: Schema<GeneratedResponsePart> = s.object<GeneratedResponsePart>(
  {
    textResponsePart: s.optional(s.lazy(() => textResponsePartSchema)),
  },
  { additionalProperties: s.json() },
);
