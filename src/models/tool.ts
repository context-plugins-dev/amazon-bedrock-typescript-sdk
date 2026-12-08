import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cachePointBlockSchema, type CachePointBlock } from "./cache-point-block.js";
import { systemToolSchema, type SystemTool } from "./system-tool.js";
import { toolSpecificationSchema, type ToolSpecification } from "./tool-specification.js";

/** Exactly one member is set. */
export type Tool = {
  toolSpec?: ToolSpecification;
  systemTool?: SystemTool;
  cachePoint?: CachePointBlock;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const toolSchema: Schema<Tool> = s.object<Tool>(
  {
    toolSpec: s.optional(s.lazy(() => toolSpecificationSchema)),
    systemTool: s.optional(s.lazy(() => systemToolSchema)),
    cachePoint: s.optional(s.lazy(() => cachePointBlockSchema)),
  },
  { additionalProperties: s.json() },
);
