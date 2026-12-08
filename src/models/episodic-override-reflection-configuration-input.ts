import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memoryRecordSchemaSchema, type MemoryRecordSchema } from "./memory-record-schema.js";

export type EpisodicOverrideReflectionConfigurationInput = {
  /** The text to append to the prompt for reflection step of the episodic memory strategy. */
  appendToPrompt: string;
  /** The model ID to use for the reflection step of the episodic memory strategy. */
  modelId: string;
  /**
   * This is a legacy parameter, use namespaceTemplates. The namespaces to use for episodic
   * reflection. Can be less nested than the episodic namespaces.
   */
  namespaces?: string[];
  /**
   * The namespaceTemplates to use for episodic reflection. Can be less nested than the episodic
   * namespaces.
   */
  namespaceTemplates?: string[];
  memoryRecordSchema?: MemoryRecordSchema;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const episodicOverrideReflectionConfigurationInputSchema: Schema<EpisodicOverrideReflectionConfigurationInput> =
  s.object<EpisodicOverrideReflectionConfigurationInput>(
    {
      appendToPrompt: s.string(),
      modelId: s.string(),
      namespaces: s.optional(s.array(s.string())),
      namespaceTemplates: s.optional(s.array(s.string())),
      memoryRecordSchema: s.optional(s.lazy(() => memoryRecordSchemaSchema)),
    },
    { additionalProperties: s.json() },
  );
