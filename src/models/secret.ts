import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Secret = {
  /** The Amazon Resource Name (ARN) of the secret in Amazon Web Services Secrets Manager. */
  secretArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const secretSchema: Schema<Secret> = s.object<Secret>(
  {
    secretArn: s.string(),
  },
  { additionalProperties: s.json() },
);
