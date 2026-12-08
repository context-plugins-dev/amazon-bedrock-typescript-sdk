import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contentSourceSchema, type ContentSource } from "./content-source.js";
import { extractionConfigSchema, type ExtractionConfig } from "./extraction-config.js";
import { metadataValueSchema, type MetadataValue } from "./metadata-value.js";

export type MemoriesIngestRequest = {
  /** Exactly one member is set. */
  source: ContentSource;
  /** The timestamp of when the content occurred. */
  contentTimestamp: string;
  /**
   * The identifier of the actor associated with this content. An actor represents an entity that
   * participates in sessions and generates content.
   */
  actorId: string;
  /**
   * The identifier of the session that the content belongs to. If not provided, a session
   * identifier is generated and returned in the response.
   */
  sessionId?: string;
  extractionConfig?: ExtractionConfig;
  /** The key-value metadata to attach to the content. */
  metadata?: Record<string, MetadataValue>;
  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one
   * time. If this token matches a previous request, AgentCore ignores the request, but does not
   * return an error.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoriesIngestRequestSchema: Schema<MemoriesIngestRequest> = s.object<MemoriesIngestRequest>(
  {
    source: contentSourceSchema,
    contentTimestamp: s.string(),
    actorId: s.string(),
    sessionId: s.optional(s.string()),
    extractionConfig: s.optional(s.lazy(() => extractionConfigSchema)),
    metadata: s.optional(
      s.record(
        s.string(),
        s.lazy(() => metadataValueSchema),
      ),
    ),
    clientToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
