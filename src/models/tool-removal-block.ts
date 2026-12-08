import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { toolReferenceSchema, type ToolReference } from "./tool-reference.js";

export type ToolRemovalBlock = {
  tool: ToolReference;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const toolRemovalBlockSchema: Schema<ToolRemovalBlock> = s.object<ToolRemovalBlock>(
  {
    tool: toolReferenceSchema,
  },
  { additionalProperties: s.json() },
);
