import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeToolUseSchema, type TypeToolUse } from "./type-tool-use.js";

export type HarnessToolUseBlockStart = {
  /** The unique ID of this tool use. */
  toolUseId: string;
  /** The name of the tool being called. */
  name: string;
  /** The type of tool use. */
  type?: TypeToolUse;
  /** The name of the MCP server providing this tool. */
  serverName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessToolUseBlockStartSchema: Schema<HarnessToolUseBlockStart> =
  s.object<HarnessToolUseBlockStart>(
    {
      toolUseId: s.string(),
      name: s.string(),
      type: s.optional(s.lazy(() => typeToolUseSchema)),
      serverName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
