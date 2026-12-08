import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CodeInterpreterInvocationInput = {
  /** The code for the code interpreter to use. */
  code?: string;
  /** Files that are uploaded for code interpreter to use. */
  files?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeInterpreterInvocationInputSchema: Schema<CodeInterpreterInvocationInput> =
  s.object<CodeInterpreterInvocationInput>(
    {
      code: s.optional(s.string()),
      files: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
