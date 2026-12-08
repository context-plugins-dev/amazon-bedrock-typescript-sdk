import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HarnessSkillGitAuth = {
  /**
   * The ARN of the credential in AgentCore Identity containing the password or personal access
   * token.
   */
  credentialArn: string;
  /** Username for authentication. Defaults to 'oauth2' if not specified. */
  username?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessSkillGitAuthSchema: Schema<HarnessSkillGitAuth> = s.object<HarnessSkillGitAuth>(
  {
    credentialArn: s.string(),
    username: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
