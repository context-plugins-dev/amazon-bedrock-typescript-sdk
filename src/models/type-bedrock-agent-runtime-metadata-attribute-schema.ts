import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The attribute's type. */
export const TypeBedrockAgentRuntimeMetadataAttributeSchema = {
  String: "STRING",
  Number: "NUMBER",
  Boolean: "BOOLEAN",
  StringList: "STRING_LIST",
} as const;
export type TypeBedrockAgentRuntimeMetadataAttributeSchema =
  | (typeof TypeBedrockAgentRuntimeMetadataAttributeSchema)[keyof typeof TypeBedrockAgentRuntimeMetadataAttributeSchema]
  | (string & {});

export const typeBedrockAgentRuntimeMetadataAttributeSchemaSchema: EnumSchema<TypeBedrockAgentRuntimeMetadataAttributeSchema> =
  s.enumOf<TypeBedrockAgentRuntimeMetadataAttributeSchema>(TypeBedrockAgentRuntimeMetadataAttributeSchema);
