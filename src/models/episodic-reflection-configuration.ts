import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memoryRecordSchemaSchema, type MemoryRecordSchema } from "./memory-record-schema.js";

export type EpisodicReflectionConfiguration = {
  /**
   * This is a legacy parameter, use namespaceTemplates. The namespaces for which to create
   * reflections. Can be less nested than the episodic namespaces.
   */
  namespaces?: string[];
  /**
   * The namespaceTemplates for which to create reflections. Can be less nested than the episodic
   * namespaces.
   */
  namespaceTemplates?: string[];
  memoryRecordSchema?: MemoryRecordSchema;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const episodicReflectionConfigurationSchema: Schema<EpisodicReflectionConfiguration> =
  s.object<EpisodicReflectionConfiguration>(
    {
      namespaces: s.optional(s.array(s.string())),
      namespaceTemplates: s.optional(s.array(s.string())),
      memoryRecordSchema: s.optional(s.lazy(() => memoryRecordSchemaSchema)),
    },
    { additionalProperties: s.json() },
  );
