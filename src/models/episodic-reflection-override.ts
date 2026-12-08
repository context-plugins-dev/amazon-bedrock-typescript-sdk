import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memoryRecordSchemaSchema, type MemoryRecordSchema } from "./memory-record-schema.js";

export type EpisodicReflectionOverride = {
  /** The text appended to the prompt for the reflection step of the episodic memory strategy. */
  appendToPrompt: string;
  /** The model ID used for the reflection step of the episodic memory strategy. */
  modelId: string;
  /**
   * This is a legacy parameter. The namespaces over which reflections were created. Can be less
   * nested than the episodic namespaces.
   */
  namespaces?: string[];
  /**
   * The namespaceTemplates over which reflections were created. Can be less nested than the
   * episodic namespaces.
   */
  namespaceTemplates?: string[];
  memoryRecordSchema?: MemoryRecordSchema;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const episodicReflectionOverrideSchema: Schema<EpisodicReflectionOverride> =
  s.object<EpisodicReflectionOverride>(
    {
      appendToPrompt: s.string(),
      modelId: s.string(),
      namespaces: s.optional(s.array(s.string())),
      namespaceTemplates: s.optional(s.array(s.string())),
      memoryRecordSchema: s.optional(s.lazy(() => memoryRecordSchemaSchema)),
    },
    { additionalProperties: s.json() },
  );
