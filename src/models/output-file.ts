import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OutputFile = {
  /** The name of the file containing response from code interpreter. */
  name?: string;
  /** The type of file that contains response from the code interpreter. */
  type?: string;
  /** The byte count of files that contains response from code interpreter. */
  bytes?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputFileSchema: Schema<OutputFile> = s.object<OutputFile>(
  {
    name: s.optional(s.string()),
    type: s.optional(s.string()),
    bytes: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
