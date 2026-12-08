import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeServerToolUseSchema, type TypeServerToolUse } from "./type-server-tool-use.js";

export type ToolUseBlock = {
  /** The ID for the tool request. */
  toolUseId: string;
  /** The name of the tool that the model wants to use. */
  name: string;
  /** The input to pass to the tool. */
  input: Record<string, unknown>;
  /** The type for the tool request. */
  type?: TypeServerToolUse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const toolUseBlockSchema: Schema<ToolUseBlock> = s.object<ToolUseBlock>(
  {
    toolUseId: s.string(),
    name: s.string(),
    input: s.record(s.string(), s.unknown()),
    type: s.optional(s.lazy(() => typeServerToolUseSchema)),
  },
  { additionalProperties: s.json() },
);
