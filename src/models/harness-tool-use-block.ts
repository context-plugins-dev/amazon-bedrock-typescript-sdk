import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeToolUseSchema, type TypeToolUse } from "./type-tool-use.js";

export type HarnessToolUseBlock = {
  /** The name of the tool to call. */
  name: string;
  /** The unique ID of this tool use. */
  toolUseId: string;
  /** The JSON input to pass to the tool. */
  input: Record<string, unknown>;
  /** The type of tool use. */
  type?: TypeToolUse;
  /** The name of the MCP server providing this tool. */
  serverName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessToolUseBlockSchema: Schema<HarnessToolUseBlock> = s.object<HarnessToolUseBlock>(
  {
    name: s.string(),
    toolUseId: s.string(),
    input: s.record(s.string(), s.unknown()),
    type: s.optional(s.lazy(() => typeToolUseSchema)),
    serverName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
