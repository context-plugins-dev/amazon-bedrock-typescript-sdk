import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeBedrockAgentRuntimeMetadataAttributeSchemaSchema,
  type TypeBedrockAgentRuntimeMetadataAttributeSchema,
} from "./type-bedrock-agent-runtime-metadata-attribute-schema.js";

export type BedrockAgentRuntimeMetadataAttributeSchema = {
  /** The attribute's key. */
  key: string;
  /** The attribute's type. */
  type: TypeBedrockAgentRuntimeMetadataAttributeSchema;
  /** The attribute's description. */
  description: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeMetadataAttributeSchemaSchema: Schema<BedrockAgentRuntimeMetadataAttributeSchema> =
  s.object<BedrockAgentRuntimeMetadataAttributeSchema>(
    {
      key: s.string(),
      type: typeBedrockAgentRuntimeMetadataAttributeSchemaSchema,
      description: s.string(),
    },
    { additionalProperties: s.json() },
  );
