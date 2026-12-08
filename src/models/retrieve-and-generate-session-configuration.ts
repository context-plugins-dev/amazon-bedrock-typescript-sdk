import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetrieveAndGenerateSessionConfiguration = {
  /** The ARN of the KMS key encrypting the session. */
  kmsKeyArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrieveAndGenerateSessionConfigurationSchema: Schema<RetrieveAndGenerateSessionConfiguration> =
  s.object<RetrieveAndGenerateSessionConfiguration>(
    {
      kmsKeyArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
