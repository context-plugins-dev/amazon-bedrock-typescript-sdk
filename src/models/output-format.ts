import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outputFormatStructureSchema, type OutputFormatStructure } from "./output-format-structure.js";

export type OutputFormat = {
  /** The type of structured output format. @default "json_schema" */
  type?: "json_schema";
  /** Exactly one member is set. */
  structure: OutputFormatStructure;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputFormatSchema: Schema<OutputFormat> = s.object<OutputFormat>(
  {
    type: s.defaulted(s.literal("json_schema"), "json_schema"),
    structure: outputFormatStructureSchema,
  },
  { additionalProperties: s.json() },
);
