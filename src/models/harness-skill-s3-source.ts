import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HarnessSkillS3Source = {
  /** The S3 URI pointing to the skill directory (e.g., s3://bucket/skills/my-skill/). */
  uri: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessSkillS3SourceSchema: Schema<HarnessSkillS3Source> = s.object<HarnessSkillS3Source>(
  {
    uri: s.string(),
  },
  { additionalProperties: s.json() },
);
