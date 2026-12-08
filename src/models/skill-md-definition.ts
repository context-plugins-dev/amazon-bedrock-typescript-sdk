import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SkillMdDefinition = {
  /** The inline markdown content of the skill definition. */
  inlineContent?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const skillMdDefinitionSchema: Schema<SkillMdDefinition> = s.object<SkillMdDefinition>(
  {
    inlineContent: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
