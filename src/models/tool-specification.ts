import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { toolInputSchemaSchema, type ToolInputSchema } from "./tool-input-schema.js";

export type ToolSpecification = {
  /** The name for the tool. */
  name: string;
  /** The description for the tool. */
  description?: string;
  /** Exactly one member is set. */
  inputSchema: ToolInputSchema;
  /** Flag to enable structured output enforcement on a tool usage response. */
  strict?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const toolSpecificationSchema: Schema<ToolSpecification> = s.object<ToolSpecification>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    inputSchema: toolInputSchemaSchema,
    strict: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
