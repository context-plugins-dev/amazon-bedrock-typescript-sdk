import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusToolResultBlockStartSchema,
  type StatusToolResultBlockStart,
} from "./status-tool-result-block-start.js";

export type ToolResultBlockStart = {
  /** The ID of the tool that was used to generate this tool result block. */
  toolUseId: string;
  /** The type for the tool that was used to generate this tool result block. */
  type?: string;
  /** The status of the tool result block. */
  status?: StatusToolResultBlockStart;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const toolResultBlockStartSchema: Schema<ToolResultBlockStart> = s.object<ToolResultBlockStart>(
  {
    toolUseId: s.string(),
    type: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusToolResultBlockStartSchema)),
  },
  { additionalProperties: s.json() },
);
