import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlExtractionConfigSchema,
  type BedrockAgentcoreControlExtractionConfig,
} from "./bedrock-agentcore-control-extraction-config.js";
import { extractionTypeSchema, type ExtractionType } from "./extraction-type.js";
import { typeMetadataSchemaEntrySchema, type TypeMetadataSchemaEntry } from "./type-metadata-schema-entry.js";

export type MetadataSchemaEntry = {
  /** The metadata field name. Must match an indexed key to be queryable via metadata filters. */
  key: string;
  /** The MetadataValueType. */
  type?: TypeMetadataSchemaEntry;
  /**
   * Specifies whether the metadata value is extracted by the LLM or passed through
   * deterministically from the event.
   */
  extractionType?: ExtractionType;
  /** Exactly one member is set. */
  extractionConfig?: BedrockAgentcoreControlExtractionConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataSchemaEntrySchema: Schema<MetadataSchemaEntry> = s.object<MetadataSchemaEntry>(
  {
    key: s.string(),
    type: s.optional(s.lazy(() => typeMetadataSchemaEntrySchema)),
    extractionType: s.optional(s.lazy(() => extractionTypeSchema)),
    extractionConfig: s.optional(s.lazy(() => bedrockAgentcoreControlExtractionConfigSchema)),
  },
  { additionalProperties: s.json() },
);
