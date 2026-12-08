import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  harnessSkillAwsSkillsSourceSchema,
  type HarnessSkillAwsSkillsSource,
} from "./harness-skill-aws-skills-source.js";
import { harnessSkillGitSourceSchema, type HarnessSkillGitSource } from "./harness-skill-git-source.js";
import { harnessSkillS3SourceSchema, type HarnessSkillS3Source } from "./harness-skill-s3-source.js";

/** Exactly one member is set. */
export type HarnessSkill = {
  /** The filesystem path to the skill definition. */
  path?: string;
  s3?: HarnessSkillS3Source;
  git?: HarnessSkillGitSource;
  awsSkills?: HarnessSkillAwsSkillsSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessSkillSchema: Schema<HarnessSkill> = s.object<HarnessSkill>(
  {
    path: s.optional(s.string()),
    s3: s.optional(s.lazy(() => harnessSkillS3SourceSchema)),
    git: s.optional(s.lazy(() => harnessSkillGitSourceSchema)),
    awsSkills: s.optional(s.lazy(() => harnessSkillAwsSkillsSourceSchema)),
  },
  { additionalProperties: s.json() },
);
