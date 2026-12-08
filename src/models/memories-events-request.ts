import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { branchSchema, type Branch } from "./branch.js";
import { extractionConfigSchema, type ExtractionConfig } from "./extraction-config.js";
import { extractionModeSchema, type ExtractionMode } from "./extraction-mode.js";
import { metadataValueSchema, type MetadataValue } from "./metadata-value.js";
import { payloadTypeSchema, type PayloadType } from "./payload-type.js";

export type MemoriesEventsRequest = {
  /**
   * The identifier of the actor associated with this event. An actor represents an entity that
   * participates in sessions and generates events.
   */
  actorId: string;
  /**
   * The identifier of the session in which this event occurs. A session represents a sequence of
   * related events.
   */
  sessionId?: string;
  /** The timestamp when the event occurred. If not specified, the current time is used. */
  eventTimestamp: string;
  /**
   * The content payload of the event. This can include conversational data, JSON data, or binary
   * content.
   */
  payload: PayloadType[];
  branch?: Branch;
  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one
   * time. If this token matches a previous request, AgentCore ignores the request, but does not
   * return an error.
   */
  clientToken?: string;
  /** The key-value metadata to attach to the event. */
  metadata?: Record<string, MetadataValue>;
  /**
   * Controls long-term memory extraction for this event. When set to SKIP, the event is stored in
   * short-term memory but is excluded from long-term memory extraction. If not specified, the event
   * is processed for extraction as usual.
   */
  extractionMode?: ExtractionMode;
  extractionConfig?: ExtractionConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoriesEventsRequestSchema: Schema<MemoriesEventsRequest> = s.object<MemoriesEventsRequest>(
  {
    actorId: s.string(),
    sessionId: s.optional(s.string()),
    eventTimestamp: s.string(),
    payload: s.array(s.lazy(() => payloadTypeSchema)),
    branch: s.optional(s.lazy(() => branchSchema)),
    clientToken: s.optional(s.string()),
    metadata: s.optional(
      s.record(
        s.string(),
        s.lazy(() => metadataValueSchema),
      ),
    ),
    extractionMode: s.optional(s.lazy(() => extractionModeSchema)),
    extractionConfig: s.optional(s.lazy(() => extractionConfigSchema)),
  },
  { additionalProperties: s.json() },
);
