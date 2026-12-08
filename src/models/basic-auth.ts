import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BasicAuth = {
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services Secrets Manager secret containing
   * proxy credentials. The secret must be a JSON object with username and password string fields
   * that meet validation requirements. The caller must have secretsmanager:GetSecretValue
   * permission for this ARN. Example secret format: {"username": "proxy_user", "password":
   * "secure_password"}
   */
  secretArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const basicAuthSchema: Schema<BasicAuth> = s.object<BasicAuth>(
  {
    secretArn: s.string(),
  },
  { additionalProperties: s.json() },
);
