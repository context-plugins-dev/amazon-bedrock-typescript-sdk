import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { harnessSkillGitAuthSchema, type HarnessSkillGitAuth } from "./harness-skill-git-auth.js";

export type HarnessSkillGitSource = {
  /** The HTTPS URL of the git repository. */
  url: string;
  /** Subdirectory within the repository containing the skill. */
  path?: string;
  auth?: HarnessSkillGitAuth;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessSkillGitSourceSchema: Schema<HarnessSkillGitSource> = s.object<HarnessSkillGitSource>(
  {
    url: s.string(),
    path: s.optional(s.string()),
    auth: s.optional(s.lazy(() => harnessSkillGitAuthSchema)),
  },
  { additionalProperties: s.json() },
);
