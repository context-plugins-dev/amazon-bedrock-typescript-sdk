import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memoryRecordSchemaSchema, type MemoryRecordSchema } from "./memory-record-schema.js";

export type EpisodicReflectionConfigurationInput = {
  /**
   * This is a legacy parameter, use namespaceTemplates. The namespaces over which to create
   * reflections. Can be less nested than episode namespaces.
   */
  namespaces?: string[];
  /**
   * The namespaceTemplates over which to create reflections. Can be less nested than episode
   * namespaces.
   */
  namespaceTemplates?: string[];
  memoryRecordSchema?: MemoryRecordSchema;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const episodicReflectionConfigurationInputSchema: Schema<EpisodicReflectionConfigurationInput> =
  s.object<EpisodicReflectionConfigurationInput>(
    {
      namespaces: s.optional(s.array(s.string())),
      namespaceTemplates: s.optional(s.array(s.string())),
      memoryRecordSchema: s.optional(s.lazy(() => memoryRecordSchemaSchema)),
    },
    { additionalProperties: s.json() },
  );
