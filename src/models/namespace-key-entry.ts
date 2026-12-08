import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { namespaceKeyValidationSchema, type NamespaceKeyValidation } from "./namespace-key-validation.js";

export type NamespaceKeyEntry = {
  /** The namespace variable key name. */
  key: string;
  validation?: NamespaceKeyValidation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const namespaceKeyEntrySchema: Schema<NamespaceKeyEntry> = s.object<NamespaceKeyEntry>(
  {
    key: s.string(),
    validation: s.optional(s.lazy(() => namespaceKeyValidationSchema)),
  },
  { additionalProperties: s.json() },
);
