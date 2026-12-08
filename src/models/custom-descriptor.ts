import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomDescriptor = {
  /** The inline content of the custom descriptor. */
  inlineContent?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customDescriptorSchema: Schema<CustomDescriptor> = s.object<CustomDescriptor>(
  {
    inlineContent: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
