import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeServerToolUseSchema, type TypeServerToolUse } from "./type-server-tool-use.js";

export type ToolUseBlockStart = {
  /** The ID for the tool request. */
  toolUseId: string;
  /** The name of the tool that the model is requesting to use. */
  name: string;
  /** The type for the tool request. */
  type?: TypeServerToolUse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const toolUseBlockStartSchema: Schema<ToolUseBlockStart> = s.object<ToolUseBlockStart>(
  {
    toolUseId: s.string(),
    name: s.string(),
    type: s.optional(s.lazy(() => typeServerToolUseSchema)),
  },
  { additionalProperties: s.json() },
);
