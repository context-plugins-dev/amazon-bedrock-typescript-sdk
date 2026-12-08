import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HarnessSkillAwsSkillsSource = {
  /** Optionally filter allowed skills with glob syntax, e.g., ['core-skills/*']. */
  paths?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessSkillAwsSkillsSourceSchema: Schema<HarnessSkillAwsSkillsSource> =
  s.object<HarnessSkillAwsSkillsSource>(
    {
      paths: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
