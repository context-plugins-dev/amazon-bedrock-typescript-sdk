import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kmsKeySourceTypeSchema, type KmsKeySourceType } from "./kms-key-source-type.js";

/** Exactly one member is set. */
export type PrivateKeySource = {
  kmsKeySource?: KmsKeySourceType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privateKeySourceSchema: Schema<PrivateKeySource> = s.object<PrivateKeySource>(
  {
    kmsKeySource: s.optional(s.lazy(() => kmsKeySourceTypeSchema)),
  },
  { additionalProperties: s.json() },
);
