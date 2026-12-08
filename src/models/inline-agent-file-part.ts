import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outputFileSchema, type OutputFile } from "./output-file.js";

export type InlineAgentFilePart = {
  /** Files containing intermediate response for the user. */
  files?: OutputFile[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inlineAgentFilePartSchema: Schema<InlineAgentFilePart> = s.object<InlineAgentFilePart>(
  {
    files: s.optional(s.array(s.lazy(() => outputFileSchema))),
  },
  { additionalProperties: s.json() },
);
