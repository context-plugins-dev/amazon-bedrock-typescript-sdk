import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SkillDefinition = {
  /**
   * The schema version of the skill definition. If you don't specify a version, the service detects
   * it automatically.
   */
  schemaVersion?: string;
  /** The inline content of the skill definition. */
  inlineContent?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const skillDefinitionSchema: Schema<SkillDefinition> = s.object<SkillDefinition>(
  {
    schemaVersion: s.optional(s.string()),
    inlineContent: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
