import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeMetadataAttributeSchemaSchema,
  type BedrockAgentRuntimeMetadataAttributeSchema,
} from "./bedrock-agent-runtime-metadata-attribute-schema.js";

export type BedrockAgentRuntimeImplicitFilterConfiguration = {
  /** Metadata that can be used in a filter. */
  metadataAttributes: BedrockAgentRuntimeMetadataAttributeSchema[];
  /** The model that generates the filter. */
  modelArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeImplicitFilterConfigurationSchema: Schema<BedrockAgentRuntimeImplicitFilterConfiguration> =
  s.object<BedrockAgentRuntimeImplicitFilterConfiguration>(
    {
      metadataAttributes: s.array(s.lazy(() => bedrockAgentRuntimeMetadataAttributeSchemaSchema)),
      modelArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
